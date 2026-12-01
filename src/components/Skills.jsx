import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

/* ── Skill data ─────────────────────────────────────────────── */
const categories = [
  {
    id: 'lang',
    label: 'Programming Languages',
    span: 'col-span-1',
    items: ['C', 'Python', 'Java (Basic)'],
    icon: '{ }',
    accent: '#818CF8',
  },
  {
    id: 'web',
    label: 'Web Development',
    span: 'col-span-1 sm:col-span-2 lg:col-span-1',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: '</>',
    accent: '#38BDF8',
  },
  {
    id: 'backend',
    label: 'Backend & Database',
    span: 'col-span-1',
    items: ['Node.js', 'Firebase'],
    icon: '⬡',
    accent: '#34D399',
  },
  {
    id: 'ai',
    label: 'AI & Generative AI',
    span: 'col-span-1 sm:col-span-2 lg:col-span-1',
    items: ['Google Gemini API', 'Google AI Studio'],
    icon: '✦',
    accent: '#F472B6',
  },
  {
    id: 'cs',
    label: 'Computer Science',
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    items: ['Data Structures & Algorithms (Basic)'],
    icon: '∑',
    accent: '#FCD34D',
    wide: true,
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    span: 'col-span-1',
    items: ['GitHub', 'Antigravity'],
    icon: '⌘',
    accent: '#A78BFA',
  },
];

function BentoCell({ cat, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.06 + index * 0.06 }}
      className={`bento-cell p-5 flex flex-col gap-4 ${cat.span}`}
      style={{ borderLeft: `2px solid ${cat.accent}30` }}
      onMouseEnter={e => { e.currentTarget.style.borderLeftColor = cat.accent + '70'; }}
      onMouseLeave={e => { e.currentTarget.style.borderLeftColor = cat.accent + '30'; }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium" style={{ color: '#6B7280' }}>{cat.label}</p>
        <span
          className="text-sm font-mono font-bold"
          style={{ color: cat.accent + '80' }}
        >
          {cat.icon}
        </span>
      </div>

      {/* Skill chips */}
      <div className="flex flex-wrap gap-1.5">
        {cat.items.map(item => (
          <span
            key={item}
            className="tech-chip cursor-default"
            style={{
              background: cat.accent + '0f',
              borderColor: cat.accent + '25',
              color: cat.accent + 'cc',
            }}
          >
            {item}
          </span>
        ))}
      </div>

      {/* Accent dot row */}
      <div className="flex gap-1 mt-auto pt-2">
        {cat.items.map((_, i) => (
          <span
            key={i}
            className="w-1 h-1 rounded-full"
            style={{ background: cat.accent + '50' }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView(0.08);

  return (
    <section id="skills" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label mb-4"
        >
          03 · Skills
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="flex items-end justify-between gap-4 mb-10 flex-wrap"
        >
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: '#F5F5F5', letterSpacing: '-0.025em' }}
          >
            Technologies I work with
          </h2>
          <p className="text-sm max-w-xs text-right hidden sm:block" style={{ color: '#6B7280' }}>
            Tools and languages I've been learning and building with throughout my CSE journey.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((cat, i) => (
            <BentoCell key={cat.id} cat={cat} index={i} inView={inView} />
          ))}
        </div>

        <div className="mt-20 h-px" style={{ background: '#292E38' }} />
      </div>
    </section>
  );
}
