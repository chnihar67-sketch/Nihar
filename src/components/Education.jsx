import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { MapPin, Calendar, BookOpen, Award } from 'lucide-react';

export default function Education() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="education" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-label">02 · Education</span>
          <h2 style={{
            fontFamily: 'Space Grotesk', fontWeight: 600, margin: '0.75rem 0 0',
            fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#fff', letterSpacing: '-0.03em',
          }}>
            Academic Background
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr]" style={{ gap: 'clamp(2rem,5vw,5rem)', alignItems: 'start' }}>

          {/* Left label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ paddingTop: 8 }}
          >
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: 'var(--color-muted)' }}>
              Pursuing my undergraduate degree in Computer Science and Engineering, building a strong foundation
              in algorithms, software systems, and emerging technologies.
            </p>
          </motion.div>

          {/* Right card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-2"
          >
            <div style={{ background: 'var(--color-card)', border: '1px solid #1e2828', borderRadius: 20, overflow: 'hidden' }}>
              <div className="card-accent-top" />

              <div style={{ padding: 'clamp(1.5rem,3vw,2.5rem)' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block' }} />
                      <span style={{ fontSize: 11, color: '#86efac', fontWeight: 500 }}>Currently enrolled</span>
                    </div>
                    <h3 style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 18, color: '#fff', letterSpacing: '-0.01em' }}>
                      PES Institute of Technology and Management
                    </h3>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--color-accent-violet)', fontWeight: 500 }}>
                      Bachelor of Engineering — Computer Science & Engineering
                    </p>
                  </div>

                  {/* CGPA badge */}
                  <div style={{
                    background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)',
                    borderRadius: 14, padding: '12px 20px', textAlign: 'center', flexShrink: 0,
                  }}>
                    <p style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 28, color: 'var(--color-accent-violet)', letterSpacing: '-0.03em', lineHeight: 1 }}>8.3</p>
                    <p style={{ margin: '4px 0 0', fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>CGPA</p>
                  </div>
                </div>

                <div style={{ height: 1, background: '#1e2828', margin: '0 0 1.5rem' }} />

                {/* Meta */}
                <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 'clamp(1rem,2vw,1rem)', marginBottom: '1.5rem' }}>
                  {[
                    { icon: MapPin,   label: 'Location',   value: 'Shivamogga, KA' },
                    { icon: Calendar, label: 'Graduating', value: '2029 (Expected)' },
                    { icon: BookOpen, label: 'Year',       value: '2nd Year' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Icon size={14} style={{ color: 'var(--color-muted)', marginTop: 2, flexShrink: 0 }} />
                      <div>
                        <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</p>
                        <p style={{ margin: '2px 0 0', fontSize: 13, fontWeight: 500, color: '#fff' }}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ height: 1, background: '#1e2828', margin: '0 0 1.5rem' }} />

                {/* Focus areas */}
                <div>
                  <p style={{ margin: '0 0 10px', fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Focus areas</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['Data Structures & Algorithms', 'Software Engineering', 'Web Development', 'Artificial Intelligence', 'Computer Networks'].map(a => (
                      <span key={a} className="tech-chip">{a}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div style={{ padding: '12px 24px', borderTop: '1px solid #1e2828', background: 'rgba(255,255,255,0.01)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award size={14} style={{ color: 'var(--color-accent-violet)', flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: 12, color: 'var(--color-muted)' }}>
                  Certified in <span style={{ color: '#fff', fontWeight: 500 }}>Introduction to Artificial Intelligence</span> — December 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div style={{ marginTop: '5rem', height: 1, background: '#1e2828' }} />
      </div>
    </section>
  );
}
