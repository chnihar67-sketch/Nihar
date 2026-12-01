import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const stats = [
  { value: '2nd',  mark: 'Year',  label: 'CSE Student',       color: 'var(--color-accent-violet)' },
  { value: '8.3',  mark: '/10',   label: 'CGPA',               color: 'var(--color-accent-lime)' },
  { value: '2',    mark: '+',     label: 'Featured Projects',  color: 'var(--color-accent-pink)' },
  { value: '4',    mark: '',      label: 'Languages Spoken',   color: 'var(--color-accent-violet)' },
];

export default function About() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="about" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        {/* ── Label row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '3rem' }}
        >
          {/* Template-style smiley SVG icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="var(--color-accent-violet)" strokeWidth="1.5"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="var(--color-accent-violet)" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="9" cy="10" r="1" fill="var(--color-accent-violet)"/>
            <circle cx="15" cy="10" r="1" fill="var(--color-accent-violet)"/>
          </svg>
          <span className="section-label" style={{ color: 'var(--color-muted)' }}>About Me</span>
        </motion.div>

        {/* ── Two column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-x-[clamp(2.5rem,6vw,6rem)]" style={{ gap: 'clamp(2.5rem,6vw,6rem)', alignItems: 'start' }}>

          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 style={{
              fontFamily: 'Space Grotesk', fontWeight: 600, margin: 0,
              fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#fff',
              letterSpacing: '-0.03em', lineHeight: 1.25,
            }}>
              A CSE student who{' '}
              <span style={{ color: 'var(--color-accent-violet)' }}>builds things</span>{' '}
              that actually work.
            </h2>

            {/* Stats row — template style large numbers */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(2rem,5vw,4rem)', marginTop: 'clamp(2.5rem,4vw,3.5rem)' }}>
              {stats.map(({ value, mark, label, color }) => (
                <div key={label}>
                  <p style={{ display: 'flex', alignItems: 'flex-start', gap: 2, margin: '0 0 0.5rem', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(2.8rem,5vw,4rem)', letterSpacing: '-0.04em', lineHeight: 1, color: '#fff' }}>
                    <span>{value}</span>
                    <span style={{ fontSize: '0.5em', marginTop: '0.2em', color }}>{mark}</span>
                  </p>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--color-muted)' }}>{label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ marginTop: 'clamp(2.5rem,4vw,3rem)' }}>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                See My Work
              </button>
            </div>
          </motion.div>

          {/* Right: text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingTop: '0.5rem' }}
          >
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: 'var(--color-muted)' }}>
              I'm currently pursuing a Bachelor of Engineering in Computer Science and Engineering at{' '}
              <span style={{ color: '#fff', fontWeight: 500 }}>PES Institute of Technology and Management</span>,
              Shivamogga. I have a strong interest in software development and artificial intelligence.
            </p>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: 'var(--color-muted)' }}>
              I work with programming languages, web technologies, backend tools, and AI APIs to develop
              practical applications — always exploring new technologies and turning ideas into working software.
            </p>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 8 }}>
              {['Software Development', 'Web Technologies', 'AI Applications', 'Open to Collaborations'].map(t => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>

            {/* Currently building card */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 18px', borderRadius: 14, marginTop: 8,
              background: 'var(--color-card)', border: '1px solid #1e2828',
              borderLeft: '2px solid var(--color-accent-violet)',
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', flexShrink: 0, boxShadow: '0 0 6px #4ade80', display: 'inline-block' }} />
              <div>
                <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Currently building</p>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#fff' }}>AI-Based Infrastructure Damage Detection System</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div style={{ marginTop: '5rem', height: 1, background: '#1e2828' }} />
      </div>
    </section>
  );
}
