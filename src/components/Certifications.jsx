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
    <section id="certifications" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label mb-10"
        >
          05 · Credentials &amp; Languages
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* ── Certification ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="text-xs mb-5" style={{ color: '#6B7280' }}>Certifications</p>

            <div
              className="rounded-xl overflow-hidden"
              style={{ background: '#151922', border: '1px solid #292E38' }}
            >
              <div className="card-accent-line" />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#1C2130', border: '1px solid #292E38' }}
                  >
                    <Award size={17} style={{ color: '#818CF8' }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <h3
                        className="font-display font-semibold"
                        style={{ color: '#F5F5F5', fontSize: '0.95rem', letterSpacing: '-0.01em' }}
                      >
                        Introduction to Artificial Intelligence
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full"
                        style={{ color: '#6EE7B7', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', width: 'fit-content' }}>
                        <CheckCircle2 size={11} />
                        Completed
                      </div>
                    </div>

                    <p className="text-xs mt-2" style={{ color: '#6B7280' }}>5 December 2025</p>

                    <div
                      className="mt-4 rounded-lg p-3 text-xs leading-relaxed"
                      style={{ background: '#11151D', border: '1px solid #292E38', color: '#A1A1AA' }}
                    >
                      Covers AI fundamentals including machine learning concepts, neural
                      networks, and practical AI application development.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Languages ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            <p className="text-xs mb-5" style={{ color: '#6B7280' }}>Languages spoken</p>

            <div className="grid grid-cols-2 gap-3">
              {languages.map(({ name, level, flag, accent }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.14 + i * 0.06 }}
                  className="rounded-xl p-5 flex flex-col gap-3"
                  style={{ background: '#151922', border: `1px solid ${accent}22`, transition: 'border-color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent + '50'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = accent + '22'; }}
                >
                  {/* Flag monogram */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-xs"
                    style={{ background: accent + '15', border: `1px solid ${accent}30`, color: accent }}
                  >
                    {flag}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm" style={{ color: '#F5F5F5' }}>{name}</p>
                    <p className="text-xs mt-0.5" style={{ color: accent + '99' }}>{level}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-20 h-px" style={{ background: '#292E38' }} />
      </div>
    </section>
  );
}
