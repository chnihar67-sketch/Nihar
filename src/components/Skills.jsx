import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const categories = [
  { id: 'lang',    label: 'Programming Languages', icon: '{ }',  accent: '#818CF8', items: ['C', 'Python', 'Java (Basic)'] },
  { id: 'web',     label: 'Web Development',        icon: '</>',  accent: '#38BDF8', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { id: 'backend', label: 'Backend & Database',     icon: '⬡',    accent: '#34D399', items: ['Node.js', 'Firebase'] },
  { id: 'ai',      label: 'AI & Generative AI',     icon: '✦',    accent: '#F472B6', items: ['Google Gemini API', 'Google AI Studio'] },
  { id: 'cs',      label: 'Computer Science',       icon: '∑',    accent: '#FCD34D', items: ['Data Structures & Algorithms (Basic)'], wide: true },
  { id: 'tools',   label: 'Developer Tools',        icon: '⌘',    accent: '#A78BFA', items: ['GitHub', 'Antigravity'] },
];

export default function Skills() {
  const [ref, inView] = useInView(0.08);

  return (
    <section id="skills" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: '3.5rem' }}
        >
          <div>
            <span className="section-label">03 · Skills</span>
            <h2 style={{
              fontFamily: 'Space Grotesk', fontWeight: 600, margin: '0.75rem 0 0',
              fontSize: 'clamp(2rem,4vw,2.8rem)', color: '#fff', letterSpacing: '-0.03em',
            }}>
              Technologies I work with
            </h2>
          </div>
          <p style={{ fontSize: 13, color: 'var(--color-muted)', maxWidth: 280, textAlign: 'right' }} className="hidden sm:block">
            Tools and languages I've been learning and building with throughout my CSE journey.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 12 }}>
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 + i * 0.06 }}
              className={`bento-cell p-5 flex flex-col gap-4${cat.wide ? ' sm:col-span-2 lg:col-span-2' : ''}`}
              style={{ borderLeft: `2px solid ${cat.accent}30` }}
              onMouseEnter={e => { e.currentTarget.style.borderLeftColor = cat.accent + '70'; }}
              onMouseLeave={e => { e.currentTarget.style.borderLeftColor = cat.accent + '30'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ margin: 0, fontSize: 11, fontWeight: 500, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{cat.label}</p>
                <span style={{ fontFamily: 'monospace', fontSize: 15, fontWeight: 700, color: cat.accent + '70' }}>{cat.icon}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {cat.items.map(item => (
                  <span
                    key={item}
                    style={{
                      display: 'inline-flex', alignItems: 'center',
                      padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 500,
                      background: cat.accent + '12', border: `1px solid ${cat.accent}25`, color: cat.accent + 'cc',
                      cursor: 'default',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 4, marginTop: 'auto', paddingTop: 4 }}>
                {cat.items.map((_, j) => (
                  <span key={j} style={{ width: 5, height: 5, borderRadius: '50%', background: cat.accent + '50', display: 'inline-block' }} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: '5rem', height: 1, background: '#1e2828' }} />
      </div>
    </section>
  );
}
