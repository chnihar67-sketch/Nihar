import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ExternalLink } from 'lucide-react';
import { viewResume, downloadResume } from '../hooks/useResume';

const navLinks = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Contact',   href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState('home');

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close the drawer on Escape or when resizing up to desktop
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navLinks.map(l => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = href => {
    setMenuOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.3s, border-color 0.3s',
        background: scrolled ? 'rgba(12,18,18,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid #1e2828' : '1px solid transparent',
      }}
    >
      <div className="container-custom flex items-center justify-between py-4">

        {/* Logo */}
        <button onClick={() => go('#home')} className="flex items-center gap-2.5 flex-shrink-0" aria-label="Home">
          <div style={{
            width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center',
            justifyContent: 'center', background: 'var(--color-accent-violet)',
            fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13, color: '#fff',
          }}>N</div>
          <span className="hidden min-[380px]:inline" style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, color: 'var(--color-fg)', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
            Nihar Chowdary
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => {
            const isActive = active === href.slice(1);
            return (
              <button
                key={label}
                onClick={() => go(href)}
                style={{
                  position: 'relative', padding: '6px 14px', borderRadius: 8, fontSize: 13,
                  fontWeight: 500, color: isActive ? '#fff' : 'var(--color-muted)',
                  transition: 'color 0.2s', background: 'transparent', border: 'none', cursor: 'pointer',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--color-muted)'; }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    style={{
                      position: 'absolute', inset: 0, borderRadius: 8,
                      background: 'rgba(108,99,255,0.12)',
                      border: '1px solid rgba(108,99,255,0.25)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Resume CTA — desktop: two actions (View + Download) */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={viewResume}
            className="btn-secondary text-xs"
            style={{ padding: '8px 14px', fontSize: '0.75rem' }}
            aria-label="View resume in new tab"
          >
            <ExternalLink size={12} />
            View Resume
          </button>
          <button
            onClick={downloadResume}
            className="btn-secondary text-xs"
            style={{ padding: '8px 14px', fontSize: '0.75rem' }}
            aria-label="Download resume PDF"
          >
            <Download size={12} />
            Download
          </button>
        </div>

        {/* Mobile hamburger — 44px touch target */}
        <button
          className="md:hidden rounded-lg"
          style={{ border: '1px solid #1e2828', background: '#141b1b', color: 'var(--color-fg)', width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ borderTop: '1px solid #1e2828', background: 'rgba(12,18,18,0.97)', overflow: 'hidden' }}
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navLinks.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => go(href)}
                  className="nav-drawer-link"
                  style={{
                    textAlign: 'left', padding: '12px 14px', borderRadius: 8, fontSize: 14,
                    fontWeight: 500, background: active === href.slice(1) ? 'rgba(108,99,255,0.1)' : 'transparent',
                    color: active === href.slice(1) ? '#a5acff' : 'var(--color-fg)',
                    border: 'none', cursor: 'pointer', transition: 'background 0.15s',
                  }}
                >
                  {label}
                </button>
              ))}
              {/* Mobile drawer resume buttons */}
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button
                  onClick={() => { setMenuOpen(false); viewResume(); }}
                  className="btn-secondary justify-center flex-1"
                  style={{ fontSize: '0.8rem', padding: '12px 12px' }}
                  aria-label="View resume in new tab"
                >
                  <ExternalLink size={13} /> View Resume
                </button>
                <button
                  onClick={() => { setMenuOpen(false); downloadResume(); }}
                  className="btn-secondary justify-center flex-1"
                  style={{ fontSize: '0.8rem', padding: '12px 12px' }}
                  aria-label="Download resume PDF"
                >
                  <Download size={13} /> Download
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
