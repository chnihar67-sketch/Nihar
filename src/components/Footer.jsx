import { motion } from 'framer-motion';
import { ArrowUp, GitBranch, Link2, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' }, { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' }, { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' }, { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const go = href => document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: '#080e0e', borderTop: '1px solid #1e2828' }}>
      <div className="container-custom" style={{ paddingTop: 'clamp(2.5rem,6vw,4rem)', paddingBottom: 'clamp(2rem,4vw,3rem)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr]" style={{ gap: 'clamp(2rem,5vw,3rem)' }}>

          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Logo — template style */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-accent-violet)', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13, color: '#fff' }}>N</div>
              <span style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, color: 'var(--color-fg)', letterSpacing: '-0.01em' }}>Nihar Chowdary</span>
            </div>
            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 240 }}>
              Second-year CSE student passionate about software development and AI applications.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { icon: GitBranch, href: 'https://github.com/chnihar67-sketch',           label: 'GitHub' },
                { icon: Link2,     href: 'https://www.linkedin.com/in/nihar-ch-819322389', label: 'LinkedIn' },
                { icon: Mail,      href: 'mailto:chnihar67@gmail.com',                     label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#141b1b', border: '1px solid #1e2828', color: 'var(--color-muted)', transition: 'border-color 0.2s, color 0.2s', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(108,99,255,0.4)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2828'; e.currentTarget.style.color = 'var(--color-muted)'; }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p style={{ margin: '0 0 1rem', fontSize: 10, color: '#2a3535', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Navigation</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <button onClick={() => go(href)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'var(--color-muted)', padding: 0, transition: 'color 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-muted)'; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ margin: '0 0 1rem', fontSize: 10, color: '#2a3535', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Contact</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'chnihar67@gmail.com', href: 'mailto:chnihar67@gmail.com' },
                { label: '+91 8296143862',      href: 'tel:+918296143862' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a href={href} style={{ fontSize: 12, color: 'var(--color-muted)', textDecoration: 'none', transition: 'color 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-muted)'; }}
                  >{label}</a>
                </li>
              ))}
              <li><span style={{ fontSize: 12, color: '#2a3535' }}>Shivamogga, KA</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-3" style={{ marginTop: 'clamp(2rem,4vw,3rem)', paddingTop: '1.5rem', borderTop: '1px solid #1e2828', textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 11, color: '#2a3535' }}>© 2026 Nihar Chowdary CH · PESITM · B.E. CSE 2029</p>
          <p style={{ margin: 0, fontSize: 11, fontFamily: 'monospace', color: '#2a3535' }}>Built with React & Tailwind</p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        whileHover={{ y: -2 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        style={{
          position: 'fixed', bottom: 24, right: 24,
          width: 40, height: 40, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--color-accent-violet)', color: '#fff',
          border: 'none', cursor: 'pointer', zIndex: 40,
          boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
          transition: 'transform 0.2s',
        }}
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
}
