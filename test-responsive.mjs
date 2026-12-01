import { chromium } from 'playwright';
import fs from 'fs';

const BASE = 'http://localhost:4173';
const widths = [320, 375, 390, 430, 768, 1024, 1440];
const shotsDir = 'test-shots';
fs.mkdirSync(shotsDir, { recursive: true });

const browser = await chromium.launch();

for (const width of widths) {
  const height = width < 768 ? 844 : width < 1024 ? 1024 : 900;
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // let framer-motion entrance animations finish
  await page.waitForTimeout(1200);

  // Scroll through the whole page to trigger all in-view entrance animations
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 300) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);

  const report = await page.evaluate(() => {
    const vw = window.innerWidth;
    const doc = document.documentElement;
    const out = {
      viewport: vw,
      scrollWidth: doc.scrollWidth,
      overflowX: doc.scrollWidth > vw + 1,
      offenders: [],
    };
    const els = document.querySelectorAll('body *');
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed') continue;
      if (parseFloat(cs.opacity) < 0.1) continue;
      if (r.right > vw + 2 || r.left < -2) {
        out.offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className && typeof el.className === 'string') ? el.className.slice(0, 60) : '',
          left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
          text: (el.textContent || '').trim().slice(0, 40),
        });
      }
    }
    out.offenders = out.offenders.slice(0, 12);
    return out;
  });

  // full-page screenshot
  await page.screenshot({ path: `${shotsDir}/full-${width}.png`, fullPage: true });

  // section-level horizontal overflow check
  const sections = await page.evaluate(() =>
    [...document.querySelectorAll('section')].map(s => {
      const r = s.getBoundingClientRect();
      return { id: s.id, w: Math.round(r.width), right: Math.round(s.scrollWidth) };
    })
  );

  console.log(`\n=== ${width}px ===`);
  console.log(`scrollWidth: ${report.scrollWidth} (viewport ${width}) ${report.overflowX ? '!! HORIZONTAL OVERFLOW' : 'OK'}`);
  for (const s of sections) {
    const bad = s.right > width + 2;
    console.log(`  section #${s.id || '(none)'}: width=${s.w} scrollWidth=${s.right}${bad ? ' !! OVERFLOW' : ''}`);
  }
  if (report.offenders.length) {
    console.log('  offenders:');
    for (const o of report.offenders) console.log('   ', JSON.stringify(o));
  }
  await page.close();
}

await browser.close();
console.log('\nDone.');
