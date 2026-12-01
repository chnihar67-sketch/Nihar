import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, ArrowRight, GitBranch, Link2, Mail } from 'lucide-react';

/* ── Typewriter ─────────────────────────────────────────────── */
const roles = ['Software Developer', 'AI Enthusiast', 'Web Developer'];

function useTypewriter(words) {
  const [text, setText]         = useState('');
  const [deleting, setDeleting] = useState(false);
  const [idx, setIdx]           = useState(0);

  useEffect(() => {
    const word = words[idx];
    let t;
    if (!deleting) {
      if (text.length < word.length) {
        t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70);
      } else {
        t = setTimeout(() => setDeleting(true), 2200);
      }
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), 38);
      } else {
        setDeleting(false);
        setIdx(i => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx, words]);

  return text;
}

/* ── Minimal code sculpture ─────────────────────────────────── */
function CodeSculpture() {
  const lines = [
    { indent: 0, parts: [{ t: 'const ', c: 'code-keyword' }, { t: 'developer', c: 'code-property' }, { t: ' = {', c: 'text-muted' }] },
    { indent: 1, parts: [{ t: 'name: ', c: 'code-property' }, { t: '"Nihar Chowdary CH"', c: 'code-string' }, { t: ',', c: 'text-muted' }] },
    { indent: 1, parts: [{ t: 'focus: ', c: 'code-property' }, { t: '["Web Dev", "AI"]', c: 'code-string' }, { t: ',', c: 'text-muted' }] },
    { indent: 1, parts: [{ t: 'cgpa: ', c: 'code-property' }, { t: '8.3', c: 'code-number' }, { t: ',', c: 'text-muted' }] },
    { indent: 1, parts: [{ t: 'status: ', c: 'code-property' }, { t: '"Building"', c: 'code-string' }, { t: ',', c: 'text-muted' }] },
    { indent: 0, parts: [{ t: '}', c: 'text-muted' }] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="animate-float"
      style={{ fontFamily: "'Space Grotesk', monospace" }}
    >
      {/* Window chrome */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: '#151922', border: '1px solid #292E38', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}
      >
        {/* Titlebar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderBottom: '1px solid #292E38', background: '#11151D' }}
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3A3D45' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3A3D45' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3A3D45' }} />
          <span className="ml-3 text-xs" style={{ color: '#4B5563' }}>developer.js</span>
        </div>

        {/* Code */}
        <div className="px-5 py-5 text-sm leading-7 font-mono">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
              className="flex"
            >
              {/* Line number */}
              <span className="select-none w-6 mr-4 text-right text-xs" style={{ color: '#3A3D45' }}>
                {i + 1}
              </span>
              {/* Content */}
              <span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                {line.parts.map((p, j) => (
                  <span key={j} className={p.c}>{p.t}</span>
                ))}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Footer bar */}
        <div
          className="flex items-center justify-between px-5 py-2.5"
          style={{ borderTop: '1px solid #292E38', background: '#11151D' }}
        >
          <span className="text-xs" style={{ color: '#4B5563' }}>JavaScript</span>
          <span className="flex items-center gap-1.5 text-xs" style={{ color: '#4B5563' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-70" />
            Active
          </span>
        </div>
      </div>

      {/* Floating stat cards */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="absolute -right-6 top-8 rounded-lg px-4 py-3"
        style={{ background: '#151922', border: '1px solid #292E38', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
      >
        <p className="text-xs" style={{ color: '#6B7280' }}>CGPA</p>
        <p className="font-display font-bold text-lg" style={{ color: '#818CF8' }}>8.3 / 10</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="absolute -left-6 bottom-10 rounded-lg px-4 py-3"
        style={{ background: '#151922', border: '1px solid #292E38', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
      >
        <p className="text-xs" style={{ color: '#6B7280' }}>Projects</p>
        <p className="font-display font-bold text-lg" style={{ color: '#F5F5F5' }}>2 Built</p>
      </motion.div>
    </motion.div>
  );
}

/* ── Hero ───────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ── Photo card shown on right side ── */
function PhotoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
      className="relative flex items-center justify-center"
    >
      {/* Soft glow behind photo */}
      <div
        className="absolute w-72 h-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)' }}
      />

      {/* Photo frame */}
      <div className="relative">
        {/* Outer ring */}
        <div
          className="w-72 h-72 rounded-2xl p-0.5"
          style={{
            background: 'linear-gradient(135deg, rgba(108,99,255,0.5) 0%, rgba(79,142,247,0.3) 50%, rgba(56,189,248,0.2) 100%)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          }}
        >
          <div
            className="w-full h-full rounded-2xl overflow-hidden"
            style={{ background: '#151922' }}
          >
            <img
              src="/nihar.jpg"
              alt="Nihar Chowdary CH"
              className="w-full h-full object-cover object-top"
              style={{ filter: 'contrast(1.02) brightness(1.02)' }}
            />
          </div>
        </div>

        {/* CGPA badge — top right */}
        <motion.div
          initial={{ opacity: 0, x: 16, y: -8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="absolute -top-4 -right-5 rounded-xl px-4 py-2.5"
          style={{
            background: '#151922',
            border: '1px solid rgba(108,99,255,0.3)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          <p className="text-xs" style={{ color: '#6B7280' }}>CGPA</p>
          <p className="font-display font-bold text-base" style={{ color: '#818CF8' }}>8.3 / 10</p>
        </motion.div>

        {/* Projects badge — bottom left */}
        <motion.div
          initial={{ opacity: 0, x: -16, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="absolute -bottom-4 -left-5 rounded-xl px-4 py-2.5"
          style={{
            background: '#151922',
            border: '1px solid rgba(56,189,248,0.25)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          <p className="text-xs" style={{ color: '#6B7280' }}>Projects</p>
          <p className="font-display font-bold text-base" style={{ color: '#38BDF8' }}>2 Built</p>
        </motion.div>

        {/* Status dot — bottom right corner of photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full px-2.5 py-1"
          style={{ background: 'rgba(11,13,18,0.85)', border: '1px solid rgba(74,222,128,0.3)', backdropFilter: 'blur(8px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px #4ade80' }} />
          <span className="text-xs font-medium" style={{ color: '#86efac' }}>Available</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const typedText = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#0B0D12' }}
    >
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />

      {/* Ambient glows */}
      <div className="hero-glow-left" />
      <div className="hero-glow-right" />

      <div className="container-custom w-full section-padding pt-28 lg:pt-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center min-h-screen">

          {/* ── Left: text ── */}
          <div className="flex flex-col gap-7">

            {/* Status badge */}
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px #4ade80' }} />
              <span className="text-xs font-medium" style={{ color: '#a5b4fc' }}>
                Open to collaborations
              </span>
            </motion.div>

            {/* Name */}
            <div>
              <motion.h1
                {...fadeUp(0.08)}
                className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(2.6rem, 6vw, 4.2rem)', color: '#F5F5F5', letterSpacing: '-0.03em' }}
              >
                NIHAR
              </motion.h1>
              <motion.h1
                {...fadeUp(0.14)}
                className="font-display font-bold leading-none name-gradient"
                style={{
                  fontSize: 'clamp(2.6rem, 6vw, 4.2rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                CHOWDARY CH
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.div {...fadeUp(0.22)} className="flex flex-col gap-1.5">
              <p
                className="font-display font-semibold"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: '#F5F5F5' }}
              >
                Building Ideas Into Digital Experiences.
              </p>
              <p className="text-sm" style={{ color: '#6B7280' }}>
                CSE Student&nbsp;&nbsp;·&nbsp;&nbsp;
                <span className="cursor-blink" style={{ color: '#818CF8' }}>
                  {typedText}
                </span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p {...fadeUp(0.3)} className="text-sm leading-relaxed max-w-md" style={{ color: '#A1A1AA' }}>
              I'm a second-year CSE student passionate about software development, web
              technologies, and AI-powered applications — turning ideas into working
              digital solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.38)} className="flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Explore Projects
                <ArrowRight size={14} />
              </button>
              <a
                href="/Nihar-Chowdary-CH-Resume-Replica.pdf"
                download="Nihar-Chowdary-CH-Resume.pdf"
                className="btn-secondary"
              >
                <Download size={14} />
                Download Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div {...fadeUp(0.44)} className="flex items-center gap-3 pt-1">
              <span className="text-xs uppercase tracking-widest" style={{ color: '#3A3D45' }}>
                Links
              </span>
              <span className="flex-1 max-w-8 h-px" style={{ background: '#292E38' }} />
              {[
                { icon: GitBranch, href: 'https://github.com/chnihar67-sketch',           label: 'GitHub' },
                { icon: Link2,     href: 'https://www.linkedin.com/in/nihar-ch-819322389', label: 'LinkedIn' },
                { icon: Mail,      href: 'mailto:chnihar67@gmail.com',                     label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ background: '#151922', border: '1px solid #292E38', color: '#6B7280' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#3a4455';
                    e.currentTarget.style.color = '#F5F5F5';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#292E38';
                    e.currentTarget.style.color = '#6B7280';
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Right: photo ── */}
          <div className="hidden lg:flex items-center justify-center h-[420px]">
            <PhotoCard />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll to about"
        >
          <span className="section-label">Scroll</span>
          <div className="scroll-indicator" style={{ color: '#3A3D45' }}>
            <ArrowDown size={15} />
          </div>
        </motion.button>
      </div>
    </section>
  );
}
