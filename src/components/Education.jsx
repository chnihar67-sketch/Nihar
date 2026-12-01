import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { MapPin, Calendar, BookOpen, Award } from 'lucide-react';

export default function Education() {
  const [ref, inView] = useInView(0.12);

  return (
    <section id="education" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label mb-10"
        >
          02 · Education
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* ── Heading ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="lg:col-span-2"
          >
            <h2
              className="font-display font-bold"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: '#F5F5F5', letterSpacing: '-0.025em', lineHeight: 1.2 }}
            >
              Academic background
            </h2>
            <p className="text-sm mt-4" style={{ color: '#A1A1AA', lineHeight: 1.75 }}>
              Pursuing my undergraduate degree in Computer Science and Engineering, building a strong
              foundation in algorithms, software systems, and emerging technologies.
            </p>
          </motion.div>

          {/* ── Timeline card ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-xl overflow-hidden"
              style={{ background: '#151922', border: '1px solid #292E38' }}
            >
              {/* Top accent */}
              <div className="card-accent-line" />

              <div className="p-7">
                {/* Header row */}
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    {/* Status pill */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px #4ade80' }} />
                      <span className="text-xs" style={{ color: '#6EE7B7' }}>Currently enrolled</span>
                    </div>
                    <h3
                      className="font-display font-semibold"
                      style={{ fontSize: '1.1rem', color: '#F5F5F5', letterSpacing: '-0.01em' }}
                    >
                      PES Institute of Technology and Management
                    </h3>
                    <p className="text-sm mt-1" style={{ color: '#818CF8' }}>
                      Bachelor of Engineering — Computer Science & Engineering
                    </p>
                  </div>

                  {/* CGPA badge */}
                  <div
                    className="rounded-lg px-5 py-3 text-center flex-shrink-0"
                    style={{ background: '#1C2130', border: '1px solid #292E38' }}
                  >
                    <p
                      className="font-display font-bold text-xl"
                      style={{ color: '#818CF8', letterSpacing: '-0.02em' }}
                    >
                      8.3
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>CGPA</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px" style={{ background: '#292E38' }} />

                {/* Meta row */}
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { icon: MapPin,    label: 'Location',  value: 'Shivamogga, Karnataka' },
                    { icon: Calendar,  label: 'Graduating', value: '2029 (Expected)' },
                    { icon: BookOpen,  label: 'Year',       value: '2nd Year' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-2.5">
                      <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#6B7280' }} />
                      <div>
                        <p className="text-xs" style={{ color: '#6B7280' }}>{label}</p>
                        <p className="text-sm font-medium" style={{ color: '#F5F5F5' }}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="my-5 h-px" style={{ background: '#292E38' }} />

                {/* Focus areas */}
                <div>
                  <p className="text-xs mb-3" style={{ color: '#6B7280' }}>Focus areas</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Data Structures & Algorithms',
                      'Software Engineering',
                      'Web Development',
                      'Artificial Intelligence',
                      'Computer Networks',
                    ].map(area => (
                      <span key={area} className="tech-chip">{area}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certification footer */}
              <div
                className="px-7 py-4 flex items-center gap-2.5"
                style={{ borderTop: '1px solid #292E38', background: '#11151D' }}
              >
                <Award size={14} style={{ color: '#818CF8', flexShrink: 0 }} />
                <p className="text-xs" style={{ color: '#A1A1AA' }}>
                  Certified in{' '}
                  <span style={{ color: '#F5F5F5' }}>Introduction to Artificial Intelligence</span>
                  {' '}— December 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 h-px" style={{ background: '#292E38' }} />
      </div>
    </section>
  );
}
