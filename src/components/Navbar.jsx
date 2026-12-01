import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Contact',   href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [active, setActive]         = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navLinks.map(l => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setMenuOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(11,13,18,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid #292E38' : '1px solid transparent',
      }}
    >
      <div className="container-custom flex items-center justify-between py-4">

        {/* Logo */}
        <button
          onClick={() => go('#home')}
          className="flex items-center gap-2.5 group"
          aria-label="Home"
        >
          {/* Monogram mark */}
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold font-display"
            style={{ background: '#151922', border: '1px solid #292E38', color: '#8B9DC3' }}
          >
            N
          </div>
          <span className="font-display font-semibold text-sm text-primary tracking-tight">
            Nihar Chowdary
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <button
                key={label}
                onClick={() => go(href)}
                className="relative px-3.5 py-1.5 text-sm rounded-md transition-colors duration-200"
                style={{ color: isActive ? '#F5F5F5' : '#A1A1AA' }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#F5F5F5'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#A1A1AA'; }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-md"
                    style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Resume CTA */}
        <div className="hidden md:block">
          <a
            href="/Nihar-Chowdary-CH-Resume-Replica.pdf"
            download="Nihar-Chowdary-CH-Resume.pdf"
            className="btn-secondary text-xs px-4 py-2 flex items-center gap-1.5"
          >
            <Download size={13} />
            Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-secondary transition-colors"
          style={{ border: '1px solid #292E38', background: '#151922' }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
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
            className="md:hidden overflow-hidden"
            style={{ borderTop: '1px solid #292E38', background: 'rgba(11,13,18,0.97)' }}
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navLinks.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => go(href)}
                  className="text-left px-3 py-2.5 rounded-md text-sm transition-colors duration-150"
                  style={{
                    color: active === href.slice(1) ? '#F5F5F5' : '#A1A1AA',
                    background: active === href.slice(1) ? '#1C2130' : 'transparent',
                  }}
                >
                  {label}
                </button>
              ))}
              <a
                href="/Nihar-Chowdary-CH-Resume-Replica.pdf"
                download="Nihar-Chowdary-CH-Resume.pdf"
                className="btn-secondary justify-center mt-3"
                onClick={() => setMenuOpen(false)}
              >
                <Download size={13} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
