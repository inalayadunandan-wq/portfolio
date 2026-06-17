import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[320px] rounded-xl overflow-hidden cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/project/${project.id}`)}
      style={{ background: 'var(--surface)', border: '1px solid #1F2937' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Badge */}
      {project.badge && (
        <div className="absolute top-4 right-4 z-20 px-2.5 py-1 text-xs font-semibold bg-primary/20 text-primary-light border border-primary/30 rounded-md">
          {project.badge}
        </div>
      )}

      {/* FRONT */}
      <AnimatePresence>
        {!hovered && (
          <motion.div
            key="front"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-base font-semibold text-text mb-1.5">{project.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{project.subtitle}</p>
              <p className="text-xs text-muted leading-relaxed mt-3 line-clamp-3">{project.description}</p>
            </div>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map(t => (
                  <span key={t} className="px-2 py-0.5 text-[11px] font-medium text-muted bg-bg border border-border rounded-md">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted group-hover:text-primary-light transition-colors duration-200">
                <span>View case study</span>
                <ArrowUpRight size={13} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACK */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, delay: 0.05 }}
            className="absolute inset-0 p-6 flex flex-col justify-between"
            onClick={e => e.stopPropagation()}
          >
            <div>
              <p className="text-[11px] font-semibold text-primary uppercase tracking-widest mb-3">
                {project.backHeadline}
              </p>
              <div className="space-y-2 mb-4">
                {project.metrics.map(m => (
                  <div key={m.label} className="flex items-center justify-between">
                    <span className="text-xs text-muted">{m.label}</span>
                    <span className="text-xs font-semibold text-text">{m.value}</span>
                  </div>
                ))}
              </div>
              <div className="w-full h-px bg-border my-3" />
              <div className="flex flex-wrap gap-1.5">
                {project.highlights.map(h => (
                  <span key={h} className="px-2 py-0.5 text-[11px] font-medium text-primary-light bg-primary/10 border border-primary/20 rounded-md">
                    {h}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-text bg-bg border border-border hover:border-border2 rounded-lg transition-colors duration-200"
                onClick={e => e.stopPropagation()}
              >
                <Github size={13} /> GitHub
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors duration-200"
                onClick={e => e.stopPropagation()}
              >
                <ExternalLink size={13} /> Demo
              </a>
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors duration-200"
                  onClick={e => e.stopPropagation()}
                >
                  <ExternalLink size={13} /> Paper
                </a>
              )}
              <button
                onClick={e => { e.stopPropagation(); navigate(`/project/${project.id}`) }}
                className="ml-auto flex items-center gap-1 text-xs text-muted hover:text-text transition-colors"
              >
                Case study <ArrowUpRight size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
