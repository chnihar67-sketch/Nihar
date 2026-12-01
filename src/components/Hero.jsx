import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, ArrowRight, GitBranch, Link2, Mail, ExternalLink } from 'lucide-react';
import { viewResume, downloadResume } from '../hooks/useResume';

const roles = ['Software Developer', 'AI Enthusiast', 'Web Developer'];

function useTypewriter(words) {
  const [text, setText]         = useState('');
  const [deleting, setDeleting] = useState(false);
  const [idx, setIdx]           = useState(0);
  useEffect(() => {
    const word = words[idx]; let t;
    if (!deleting) {
      if (text.length < word.length) t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70);
      else t = setTimeout(() => setDeleting(true), 2200);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 38);
      else { setDeleting(false); setIdx(i => (i + 1) % words.length); }
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx, words]);
  return text;
}

const socials = [
  { icon: GitBranch, href: 'https://github.com/chnihar67-sketch',           label: 'GitHub' },
  { icon: Link2,     href: 'https://www.linkedin.com/in/nihar-ch-819322389', label: 'LinkedIn' },
  { icon: Mail,      href: 'mailto:chnihar67@gmail.com',                     label: 'Email' },
];

function PhotoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.22,1,0.36,1] }}
      className="relative flex items-center justify-center"
    >
      {/* Soft ambient glow */}
      <div style={{
        position: 'absolute', width: 320, height: 320, borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(108,99,255,0.1) 0%, transparent 70%)',
      }} />

      <div className="relative hero-photo">
        {/* Photo frame with gradient border */}
        <div style={{
          padding: 2, borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(108,99,255,0.6) 0%, rgba(79,142,247,0.4) 50%, rgba(200,240,96,0.3) 100%)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
        }}>
          <div style={{ borderRadius: 22, overflow: 'hidden', width: 280, height: 320, background: '#141b1b' }}>
            <img
              src="/nihar.jpg"
              alt="Nihar Chowdary CH"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        </div>

        {/* CGPA badge */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          style={{
            position: 'absolute', top: -16, right: -20,
            background: '#141b1b', border: '1px solid rgba(108,99,255,0.35)',
            borderRadius: 14, padding: '10px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          }}
        >
          <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)' }}>CGPA</p>
          <p style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 20, color: 'var(--color-accent-violet)', letterSpacing: '-0.02em' }}>8.3<span style={{ fontSize: 12 }}>/10</span></p>
        </motion.div>

        {/* Projects badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          style={{
            position: 'absolute', bottom: -16, left: -20,
            background: '#141b1b', border: '1px solid rgba(200,240,96,0.3)',
            borderRadius: 14, padding: '10px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          }}
        >
          <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)' }}>Projects</p>
          <p style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 20, color: 'var(--color-accent-lime)', letterSpacing: '-0.02em' }}>2 Built</p>
        </motion.div>

        {/* Available pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          style={{
            position: 'absolute', bottom: 12, right: 12,
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(12,18,18,0.88)', border: '1px solid rgba(74,222,128,0.3)',
            borderRadius: 999, padding: '5px 10px', backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block' }} />
          <span style={{ fontSize: 11, fontWeight: 500, color: '#86efac' }}>Available</span>
        </motion.div>

        {/* Spinning star (from template) */}
        <motion.img
          src="/star.png"
          alt=""
          className="star-spin"
          style={{ position: 'absolute', bottom: -30, right: -30, width: 64, height: 64, pointerEvents: 'none' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        />
      </div>
    </motion.div>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22,1,0.36,1] },
});

export default function Hero() {
  const typedText = useTypewriter(roles);

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--color-bg)' }}>
      {/* Template grid background */}
      <div className="page-bg" />

      {/* Ambient glow — clamped so it never causes horizontal overflow */}
      <div style={{
        position: 'absolute', top: '15%', left: '-5%',
        width: 'clamp(280px, 40vw, 500px)', height: 'clamp(280px, 40vw, 500px)',
        borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(108,99,255,0.07) 0%, transparent 70%)',
      }} />

      <div className="container-custom" style={{ position: 'relative', zIndex: 1, width: '100%', paddingTop: 100, paddingBottom: 60 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 'clamp(2.5rem,5vw,3rem)', alignItems: 'center' }}>

          {/* ── Left ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.1rem,3vw,1.6rem)' }}>

            {/* Location-style badge */}
            <motion.div {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, width: 'fit-content' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '6px 14px', borderRadius: 999,
                background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)',
                fontSize: 12, fontWeight: 500, color: '#a5acff',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block' }} />
                Based in Shivamogga, Karnataka
              </span>
            </motion.div>

            {/* Name */}
            <div>
              <motion.h1 {...fadeUp(0.08)} style={{
                fontFamily: 'Space Grotesk', fontWeight: 700, lineHeight: 1,
                fontSize: 'clamp(2.25rem, 8vw, 4.5rem)', color: '#fff', letterSpacing: '-0.03em', margin: 0,
                overflowWrap: 'break-word',
              }}>
                NIHAR
              </motion.h1>
              <motion.h1 {...fadeUp(0.14)} className="name-gradient" style={{
                fontFamily: 'Space Grotesk', fontWeight: 700, lineHeight: 1,
                fontSize: 'clamp(2.25rem, 8vw, 4.5rem)', letterSpacing: '-0.03em', margin: 0,
                overflowWrap: 'break-word',
              }}>
                CHOWDARY CH
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.div {...fadeUp(0.2)}>
              <p style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: '#fff', margin: 0 }}>
                Building Ideas Into Digital Experiences.
              </p>
              <p style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 6 }}>
                CSE Student · <span className="cursor-blink" style={{ color: 'var(--color-accent-violet)' }}>{typedText}</span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p {...fadeUp(0.28)} style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 420, margin: 0 }}>
              Second-year CSE student passionate about software development, web technologies, and AI-powered applications — turning ideas into working digital solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.35)} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
                Explore Projects <ArrowRight size={13} />
              </button>
              <button onClick={viewResume} className="btn-secondary" aria-label="View resume in new tab">
                <ExternalLink size={13} /> View Resume
              </button>
              <button onClick={downloadResume} className="btn-secondary" aria-label="Download resume PDF">
                <Download size={13} /> Download CV
              </button>
            </motion.div>

            {/* Socials — template style circular icons */}
            <motion.div {...fadeUp(0.42)} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 4 }}>
              <span style={{ fontSize: 11, color: '#2a3535', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Connect</span>
              <span style={{ flex: '0 0 32px', height: 1, background: '#1e2828' }} />
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label} href={href} aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="social-btn"
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 36, height: 36, borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.15)', color: '#fff', overflow: 'hidden',
                    transition: 'border-color 0.25s, transform 0.25s', textDecoration: 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(108,99,255,0.6)'; e.currentTarget.style.transform = 'scale(1.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Photo (below text on mobile, right side on desktop) ── */}
          <div className="flex justify-center lg:justify-end order-2 lg:order-1 pt-2">
            <PhotoCard />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll down"
          style={{
            position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: 'none', border: 'none', cursor: 'pointer',
          }}
        >
          <span className="section-label">Scroll</span>
          <div className="scroll-cue" style={{ color: '#2a3535' }}><ArrowDown size={15} /></div>
        </motion.button>
      </div>
    </section>
  );
}
