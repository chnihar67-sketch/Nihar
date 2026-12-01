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
    description:
      'A web platform that promotes local tourism, homestays, guides, and cultural businesses with integrated booking facilities. Built to help travellers discover authentic local experiences and connect with local service providers.',
    features: [
      'Local tourism promotion',
      'Homestay & guide discovery',
      'Cultural business listings',
      'Booking facilities',
    ],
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
    description:
      'An AI-powered system that identifies infrastructure damage from uploaded images and provides actionable maintenance insights. Uses Google Gemini API to analyse visual inputs and generate structured recommendations.',
    features: [
      'Image-based infrastructure analysis',
      'AI-powered damage identification',
      'Maintenance insight generation',
    ],
    tech: ['Node.js', 'Google Gemini API', 'GitHub', 'Antigravity'],
    liveUrl: null,
    sourceUrl: null,
  },
];

function ProjectCard({ project, index, inView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.08 + index * 0.12 }}
      className="rounded-xl overflow-hidden"
      style={{ background: '#151922', border: `1px solid ${project.accent}22` }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = project.accent + '44'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = project.accent + '22'; }}
    >
      {/* Accent line */}
      <div style={{ height: '2px', background: `linear-gradient(90deg, ${project.accent} 0%, transparent 70%)`, opacity: 0.7 }} />

      <div className="p-7 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs font-semibold"
              style={{ color: project.accent + '90' }}
            >
              {project.index}
            </span>
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
              style={
                project.statusDone
                  ? { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#6EE7B7' }
                  : { background: 'rgba(234,179,8,0.1)',  border: '1px solid rgba(234,179,8,0.25)',  color: '#FCD34D' }
              }
            >
              {project.statusDone
                ? <CheckCircle2 size={11} />
                : <Clock size={11} />
              }
              {project.status}
            </div>
          </div>

          {/* Link buttons — only shown if URLs exist */}
          <div className="flex gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs px-3 py-1.5"
              >
                Live Demo <ArrowUpRight size={12} />
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs px-3 py-1.5"
              >
                <GitBranch size={12} />
                Source
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3
          className="font-display font-semibold mb-3"
          style={{ fontSize: '1.1rem', color: '#F5F5F5', letterSpacing: '-0.01em', lineHeight: 1.35 }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm mb-6" style={{ color: '#A1A1AA', lineHeight: 1.75 }}>
          {project.description}
        </p>

        {/* Two-column: features + tech */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Features */}
          <div>
            <p className="text-xs mb-2.5" style={{ color: '#6B7280' }}>Key features</p>
            <ul className="flex flex-col gap-1.5">
              {project.features.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm" style={{ color: '#A1A1AA' }}>
                  <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.accent + '70' }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <p className="text-xs mb-2.5" style={{ color: '#6B7280' }}>Tech stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map(t => (
                <span key={t} className="tech-chip"
                  style={{
                    background: project.accent + '0d',
                    borderColor: project.accent + '28',
                    color: project.accent + 'bb',
                  }}
                >{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [ref, inView] = useInView(0.06);

  return (
    <section id="projects" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label mb-4"
        >
          04 · Projects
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
            Featured work
          </h2>
          <p className="text-sm" style={{ color: '#6B7280' }}>
            {projects.length} projects
          </p>
        </motion.div>

        <div className="flex flex-col gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.index} project={p} index={i} inView={inView} />
          ))}
        </div>

        <div className="mt-20 h-px" style={{ background: '#292E38' }} />
      </div>
    </section>
  );
}
