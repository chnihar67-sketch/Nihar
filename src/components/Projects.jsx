import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight, GitBranch, CheckCircle2, Clock } from 'lucide-react';

const projects = [
  {
    index: '01',
    title: 'Smart Local Tourism Business Portal',
    status: 'Completed',
    statusDone: true,
    accent: '#6C63FF',
    image: '/project-01.jpg',
    description: 'A web platform that promotes local tourism, homestays, guides, and cultural businesses with integrated booking facilities. Built to help travellers discover authentic local experiences.',
    features: ['Local tourism promotion', 'Homestay & guide discovery', 'Cultural business listings', 'Booking facilities'],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Firebase', 'Google AI Studio'],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    index: '02',
    title: 'AI-Based Infrastructure Damage Detection & Maintenance System',
    status: 'In Progress',
    statusDone: false,
    accent: '#38BDF8',
    image: '/project-02.jpg',
    description: 'An AI-powered system that identifies infrastructure damage from uploaded images and provides actionable maintenance insights using Google Gemini API.',
    features: ['Image-based infrastructure analysis', 'AI-powered damage identification', 'Maintenance insight generation'],
    tech: ['Node.js', 'Google Gemini API', 'GitHub', 'Antigravity'],
    liveUrl: null,
    sourceUrl: null,
  },
];

function BrowserCard({ project, inView, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {/* Browser mockup — from template design */}
      <div
        className="browser-card"
        style={{
          position: 'relative', borderRadius: 16, overflow: 'hidden',
          border: `1px solid ${project.accent}20`,
          transition: 'border-color 0.25s, box-shadow 0.25s',
          aspectRatio: '16/10', background: '#141b1b',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = project.accent + '50'; e.currentTarget.style.boxShadow = `0 20px 60px ${project.accent}15`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = project.accent + '20'; e.currentTarget.style.boxShadow = 'none'; }}
      >
        {/* Browser chrome */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px', borderBottom: '1px solid #1e2828', background: '#11181800' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3a3d45' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3a3d45' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#3a3d45' }} />
          <span style={{ flex: 1, height: 20, borderRadius: 6, background: '#1e2828', maxWidth: 200, margin: '0 auto' }} />
        </div>

        {/* Screenshot */}
        <div style={{ overflow: 'hidden', height: 'calc(100% - 36px)' }}>
          <img
            className="browser-image"
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Title pill — template style */}
        <div style={{
          position: 'absolute', top: 46, left: 14,
          background: 'var(--color-accent-lime)', color: '#0c1212',
          borderRadius: 999, padding: '5px 12px', fontSize: 11, fontWeight: 700,
          letterSpacing: '0.02em',
        }}>
          {project.title.split(' ')[0]}
        </div>

        {/* Arrow button — template style, 44px touch target */}
        <div style={{
          position: 'absolute', bottom: 14, right: 14,
          width: 44, height: 44, borderRadius: '50%',
          background: 'var(--color-accent-violet)', border: '1.5px solid #fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'transform 0.3s',
        }}>
          <ArrowUpRight size={16} color="#fff" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView(0.06);

  return (
    <section id="projects" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        {/* Header — template Works style */}
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ alignItems: 'start', gap: 'clamp(1.5rem,6vw,6rem)', marginBottom: 'clamp(2.5rem,7vw,7rem)' }}>
          <div>
            <span className="section-label">04 · Projects</span>
            <h2 style={{
              fontFamily: 'Space Grotesk', fontWeight: 700, margin: '0.75rem 0 0',
              fontSize: 'clamp(3rem,6vw,5rem)', color: '#fff', letterSpacing: '-0.045em', lineHeight: 0.98,
            }}>
              <span style={{ display: 'block' }}>Selected</span>
              <span style={{ display: 'block', color: 'var(--color-accent-violet)' }}>Works</span>
            </h2>
            <p style={{ marginTop: '1.5rem', fontSize: 13, color: 'var(--color-muted)' }}>
              <span style={{ color: 'var(--color-accent-lime)' }}>(</span>2024/26
              <span style={{ color: 'var(--color-accent-lime)' }}>©)</span>
            </p>
          </div>
          <p style={{ margin: '2rem 0 0', fontSize: 14, lineHeight: 1.75, color: 'var(--color-muted)' }}>
            Projects I've built and am currently working on, combining web development and AI to solve real problems.
          </p>
        </div>

        {/* Project cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3rem,8vw,5rem)' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.index}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className={`grid grid-cols-1 lg:grid-cols-2${i % 2 !== 0 ? ' direction-rtl' : ''}`}
              style={{ gap: 'clamp(1.75rem,5vw,4rem)', alignItems: 'center' }}
            >
              {/* Browser image — alternates sides on desktop, first on mobile */}
              <div className={`order-1 ${i % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <BrowserCard project={project} inView={inView} delay={0.1 + i * 0.1} />
              </div>

              {/* Info */}
              <div className={`order-2 ${i % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Index + status */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: project.accent + '90' }}>{project.index}</span>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                    ...(project.statusDone
                      ? { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#6EE7B7' }
                      : { background: 'rgba(234,179,8,0.1)',  border: '1px solid rgba(234,179,8,0.25)',  color: '#FCD34D' }),
                  }}>
                    {project.statusDone ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                    {project.status}
                  </div>
                </div>

                <h3 style={{ margin: 0, fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 'clamp(1.1rem,2vw,1.4rem)', color: '#fff', letterSpacing: '-0.015em', lineHeight: 1.3 }}>
                  {project.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: 'var(--color-muted)' }}>{project.description}</p>

                {/* Features */}
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {project.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--color-muted)' }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: project.accent + '70', flexShrink: 0, display: 'inline-block' }} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Tech chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {project.tech.map(t => (
                    <span key={t} style={{
                      display: 'inline-flex', alignItems: 'center', padding: '3px 10px',
                      borderRadius: 6, fontSize: 11, fontWeight: 500,
                      background: project.accent + '0d', border: `1px solid ${project.accent}28`, color: project.accent + 'bb',
                    }}>{t}</span>
                  ))}
                </div>

                {/* CTA row */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {project.liveUrl
                    ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: '0.75rem', padding: '8px 18px' }}>Live Demo <ArrowUpRight size={12} /></a>
                    : <span style={{ fontSize: 11, color: '#2a3535' }}>Live demo coming soon</span>
                  }
                  {project.sourceUrl
                    ? <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ fontSize: '0.75rem', padding: '8px 18px' }}><GitBranch size={12} /> Source</a>
                    : null
                  }
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: '5rem', height: 1, background: '#1e2828' }} />
      </div>
    </section>
  );
}
