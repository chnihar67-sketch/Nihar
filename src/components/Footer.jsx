import { motion } from 'framer-motion';
import { ArrowUp, GitBranch, Link2, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Education',    href: '#education' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Contact',      href: '#contact' },
];

export default function Footer() {
  const go = href => document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{ background: '#0B0D12', borderTop: '1px solid #292E38' }}>
      <div className="container-custom px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid sm:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold font-display"
                style={{ background: '#151922', border: '1px solid #292E38', color: '#8B9DC3' }}
              >
                N
              </div>
              <span className="font-display font-semibold text-sm" style={{ color: '#F5F5F5' }}>
                Nihar Chowdary
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: '#6B7280' }}>
              Second-year CSE student passionate about software development and AI applications.
            </p>
            <div className="flex gap-2">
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
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ background: '#151922', border: '1px solid #292E38', color: '#6B7280' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#3a4455'; e.currentTarget.style.color = '#F5F5F5'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#292E38'; e.currentTarget.style.color = '#6B7280'; }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#3A3D45' }}>Navigation</p>
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => go(href)}
                    className="text-xs transition-colors duration-150"
                    style={{ color: '#6B7280' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#F5F5F5'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#6B7280'; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact quick */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#3A3D45' }}>Contact</p>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="mailto:chnihar67@gmail.com" className="text-xs transition-colors" style={{ color: '#6B7280' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#F5F5F5'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#6B7280'; }}>
                  chnihar67@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+918296143862" className="text-xs transition-colors" style={{ color: '#6B7280' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#F5F5F5'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#6B7280'; }}>
                  +91 8296143862
                </a>
              </li>
              <li>
                <span className="text-xs" style={{ color: '#3A3D45' }}>Shivamogga, KA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 flex items-center justify-between gap-4" style={{ borderTop: '1px solid #292E38' }}>
          <p className="text-xs" style={{ color: '#3A3D45' }}>
            © 2026 Nihar Chowdary CH &nbsp;·&nbsp; PESITM Shivamogga
          </p>
          <p className="text-xs font-mono" style={{ color: '#3A3D45' }}>B.E. CSE · 2029</p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={toTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 z-40"
        style={{ background: '#151922', border: '1px solid #292E38', color: '#6B7280' }}
        whileHover={{ y: -2 }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#3a4455'; e.currentTarget.style.color = '#F5F5F5'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#292E38'; e.currentTarget.style.color = '#6B7280'; }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <ArrowUp size={15} />
      </motion.button>
    </footer>
  );
}
