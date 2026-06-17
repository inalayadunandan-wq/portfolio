import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink, ChevronRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { projects } from '../data/index'

function CaseSection({ title, children }) {
  return (
    <FadeIn>
      <div className="mb-14">
        <h2 className="text-base font-semibold text-text mb-5 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded-full" />
          {title}
        </h2>
        {children}
      </div>
    </FadeIn>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted text-sm mb-4">Project not found.</p>
          <button onClick={() => navigate('/')} className="text-sm text-primary hover:text-primary-light transition-colors">
            ← Back to home
          </button>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen"
    >
      {/* Top bar */}
      <div className="border-b border-border sticky top-16 bg-bg/90 backdrop-blur-md z-30">
        <div className="max-w-4xl mx-auto px-6 h-12 flex items-center gap-2 text-xs text-muted">
          <button onClick={() => navigate('/')} className="hover:text-text transition-colors">Home</button>
          <ChevronRight size={12} />
          <span className="hover:text-text transition-colors cursor-pointer" onClick={() => { navigate('/'); setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 100) }}>Projects</span>
          <ChevronRight size={12} />
          <span className="text-text">{project.title}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors mb-10 group"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
          Back
        </motion.button>

        {/* Header */}
        <FadeIn>
          <div className="mb-12 pb-12 border-b border-border">
            {project.badge && (
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-primary/10 text-primary-light border border-primary/20 rounded-md mb-4">
                {project.badge}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-text tracking-tight mb-3">{project.title}</h1>
            <p className="text-base text-muted mb-6">{project.subtitle}</p>

            {/* Tech */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map(t => (
                <span key={t} className="px-2.5 py-1 text-xs font-medium text-muted bg-surface border border-border rounded-md">
                  {t}
                </span>
              ))}
            </div>

            {/* Metrics row */}
            <div className="flex flex-wrap gap-4">
              {project.metrics.map(m => (
                <div key={m.label} className="flex flex-col gap-0.5">
                  <span className="text-lg font-bold text-text">{m.value}</span>
                  <span className="text-[11px] text-muted">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Overview */}
        <CaseSection title="Overview">
          <p className="text-sm text-muted leading-relaxed">{project.overview}</p>
        </CaseSection>

        {/* Problem & Solution */}
        <CaseSection title="Problem">
          <p className="text-sm text-muted leading-relaxed">{project.problem}</p>
        </CaseSection>

        <CaseSection title="Solution">
          <p className="text-sm text-muted leading-relaxed">{project.solution}</p>
        </CaseSection>

        {/* Architecture */}
        <CaseSection title="System Architecture">
          <div className="space-y-2">
            {project.architecture.map((a, i) => (
              <div key={i} className="flex gap-4 p-4 bg-surface border border-border rounded-lg">
                <div className="shrink-0 w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {i + 1}
                </div>
                <div>
                  <p className="text-xs font-semibold text-text mb-0.5">{a.layer}</p>
                  <p className="text-xs text-muted leading-relaxed">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </CaseSection>

        {/* Technologies */}
        <CaseSection title="Technologies Used">
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="px-3 py-1.5 text-xs font-medium text-text bg-surface border border-border rounded-md">
                {t}
              </span>
            ))}
          </div>
        </CaseSection>

        {/* Challenges */}
        <CaseSection title="Challenges Faced">
          <ul className="space-y-3">
            {project.challenges.map((c, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted">
                <span className="shrink-0 mt-0.5 w-4 h-4 rounded-full bg-border text-[10px] text-muted flex items-center justify-center font-medium">
                  {i + 1}
                </span>
                {c}
              </li>
            ))}
          </ul>
        </CaseSection>

        {/* Key Learnings */}
        <CaseSection title="Key Learnings">
          <ul className="space-y-3">
            {project.learnings.map((l, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted">
                <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-primary" />
                {l}
              </li>
            ))}
          </ul>
        </CaseSection>

        {/* Results */}
        <CaseSection title="Results">
          <div className="p-5 bg-primary/5 border border-primary/15 rounded-lg">
            <p className="text-sm text-text leading-relaxed">{project.results}</p>
          </div>
        </CaseSection>

        {/* Footer links */}
        <FadeIn>
          <div className="pt-8 border-t border-border flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-text bg-surface border border-border hover:border-border2 rounded-lg transition-colors duration-200"
            >
              <Github size={15} /> View on GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors duration-200"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
            {project.paper && (
              <a
                href={project.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors duration-200"
              >
                <ExternalLink size={15} /> IEEE Paper
              </a>
            )}
          </div>
        </FadeIn>
      </div>
    </motion.div>
  )
}
