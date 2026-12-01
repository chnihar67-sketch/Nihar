import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award, CheckCircle2 } from 'lucide-react';

const languages = [
  { name: 'Telugu',  level: 'Native',     flag: 'TE', accent: '#F472B6' },
  { name: 'Hindi',   level: 'Fluent',     flag: 'HI', accent: '#38BDF8' },
  { name: 'Kannada', level: 'Fluent',     flag: 'KN', accent: '#34D399' },
  { name: 'English', level: 'Proficient', flag: 'EN', accent: '#818CF8' },
];

export default function Certifications() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="certifications" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-label">05 · Credentials &amp; Languages</span>
          <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, margin: '0.75rem 0 0', fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#fff', letterSpacing: '-0.03em' }}>
            Credentials & Fluency
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 'clamp(2rem,4vw,4rem)', alignItems: 'start' }}>

          {/* Certification */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p style={{ margin: '0 0 1.25rem', fontSize: 11, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Certifications</p>

            <div style={{ background: 'var(--color-card)', border: '1px solid #1e2828', borderRadius: 20, overflow: 'hidden', transition: 'border-color 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(108,99,255,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2828'; }}
            >
              <div className="card-accent-top" />
              <div style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)', flexShrink: 0 }}>
                    <Award size={18} style={{ color: 'var(--color-accent-violet)' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                      <h3 style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, color: '#fff', letterSpacing: '-0.01em' }}>
                        Introduction to Artificial Intelligence
                      </h3>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px',
                        borderRadius: 999, fontSize: 11, fontWeight: 600,
                        background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#6EE7B7',
                      }}>
                        <CheckCircle2 size={11} /> Completed
                      </div>
                    </div>
                    <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--color-muted)' }}>5 December 2025</p>

                    <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.02)', border: '1px solid #1e2828', fontSize: 12, lineHeight: 1.65, color: 'var(--color-muted)' }}>
                      Covers AI fundamentals including machine learning, neural networks, and practical AI application development.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <p style={{ margin: '0 0 1.25rem', fontSize: 11, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Languages spoken</p>
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 10 }}>
              {languages.map(({ name, level, flag, accent }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.06 }}
                  style={{
                    background: 'var(--color-card)', border: `1px solid ${accent}20`,
                    borderRadius: 16, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 10,
                    cursor: 'default', transition: 'border-color 0.2s, transform 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent + '50'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = accent + '20'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 12, background: accent + '15', border: `1px solid ${accent}30`, color: accent }}>
                    {flag}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14, color: '#fff' }}>{name}</p>
                    <p style={{ margin: '3px 0 0', fontSize: 11, color: accent + '99' }}>{level}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div style={{ marginTop: '5rem', height: 1, background: '#1e2828' }} />
      </div>
    </section>
  );
}
