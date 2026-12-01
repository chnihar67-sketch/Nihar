import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { GraduationCap, MapPin, Cpu, Globe } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate:  { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const stats = [
  { label: '2nd Year', sub: 'CSE Student',       icon: GraduationCap },
  { label: '8.3 / 10', sub: 'CGPA',               icon: null },
  { label: '2',         sub: 'Featured Projects', icon: Cpu },
  { label: '4',         sub: 'Languages Spoken',  icon: Globe },
];

export default function About() {
  const [ref, inView] = useInView(0.12);

  return (
    <section id="about" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        {/* Label */}
        <motion.p
          {...fadeUp(0)}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-label mb-10"
        >
          01 · About
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* ── Left: intro text (3 cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            <h2
              className="font-display font-bold"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#F5F5F5', letterSpacing: '-0.025em', lineHeight: 1.2 }}
            >
              A CSE student who builds things that actually work.
            </h2>

            <div className="flex flex-col gap-4" style={{ color: '#A1A1AA', fontSize: '0.9rem', lineHeight: 1.75 }}>
              <p>
                I'm currently pursuing a Bachelor of Engineering in Computer Science and
                Engineering at{' '}
                <span style={{ color: '#F5F5F5' }}>
                  PES Institute of Technology and Management
                </span>
                , Shivamogga. I have a strong interest in software development and
                artificial intelligence.
              </p>
              <p>
                I work with programming languages, web technologies, backend tools, and AI
                APIs to develop practical applications — always exploring what's possible
                and turning ideas into working software.
              </p>
            </div>

            {/* Interest tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['Software Development', 'Web Technologies', 'AI Applications', 'Open to Collaborations'].map(tag => (
                <span key={tag} className="tech-chip">{tag}</span>
              ))}
            </div>

            {/* Currently building */}
            <div
              className="flex items-center gap-3 rounded-lg px-4 py-3 mt-2"
              style={{ background: '#11151D', border: '1px solid #292E38', borderLeft: '2px solid #6C63FF' }}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" style={{ animation: 'pulse 2s infinite' }} />
              <div>
                <p className="text-xs" style={{ color: '#6B7280' }}>Currently building</p>
                <p className="text-sm font-medium" style={{ color: '#F5F5F5' }}>
                  AI-Based Infrastructure Damage Detection System
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── Right: stat cards (2 cols) ── */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {stats.map(({ label, sub }, i) => (
              <motion.div
                key={sub}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                className="rounded-xl p-5 flex flex-col gap-1"
                style={{ background: '#151922', border: '1px solid #292E38' }}
              >
                <span
                  className="font-display font-bold"
                  style={{ fontSize: '1.6rem', color: '#818CF8', letterSpacing: '-0.025em' }}
                >
                  {label}
                </span>
                <span className="text-xs" style={{ color: '#6B7280' }}>{sub}</span>
              </motion.div>
            ))}

            {/* Full-width location card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="col-span-2 rounded-xl p-5 flex items-center gap-3"
              style={{ background: '#151922', border: '1px solid #292E38' }}
            >
              <MapPin size={15} style={{ color: '#6B7280', flexShrink: 0 }} />
              <div>
                <p className="text-xs" style={{ color: '#6B7280' }}>Location</p>
                <p className="text-sm font-medium" style={{ color: '#F5F5F5' }}>
                  Shivamogga, Karnataka, India
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Thin rule */}
        <div className="mt-20 h-px" style={{ background: '#292E38' }} />
      </div>
    </section>
  );
}
