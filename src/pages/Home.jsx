import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Download, ArrowRight, Github, Linkedin, Mail, Phone,
  MapPin, ExternalLink, CheckCircle, ChevronRight,
} from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ProfileCard from '../components/ProfileCard'
import { projects, skills, codingProfiles, metrics, resume } from '../data/index'

// ─── Divider ────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="w-full h-px bg-border" />
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-36 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* IEEE badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 bg-primary/10 border border-primary/20 rounded-full"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-xs font-medium text-primary-light">IEEE Published Researcher</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-text tracking-tight leading-[1.08] mb-5"
        >
          Yadunandan Inala
        </motion.h1>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-7"
        >
          {['AI Engineer', 'Full Stack Developer', 'IEEE Published Researcher'].map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              <span className="text-base font-medium text-muted">{role}</span>
              {i < 2 && <span className="w-1 h-1 rounded-full bg-border2" />}
            </span>
          ))}
        </motion.div>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-text font-medium max-w-2xl leading-relaxed mb-3"
        >
          Building AI-powered systems that solve real-world security, compliance, and healthcare challenges.
        </motion.p>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="text-sm text-muted max-w-xl leading-relaxed mb-10"
        >
          Computer Science undergraduate focused on Artificial Intelligence, Machine Learning, and Full Stack Development.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="flex flex-wrap gap-3"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary hover:bg-primary-light text-white rounded-lg transition-colors duration-200"
          >
            View Projects
            <ArrowRight size={15} />
          </button>
          <a
            href={resume.path}
            download={resume.filename}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-text bg-surface border border-border hover:border-border2 rounded-lg transition-colors duration-200"
          >
            <Download size={15} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ─── METRICS ─────────────────────────────────────────────────────────────────
function Metrics() {
  return (
    <section className="px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden mt-px">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-bg px-6 py-6 text-center md:text-left"
            >
              <div className="text-2xl font-bold text-text mb-1">{m.value}</div>
              <div className="text-xs text-muted">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
const aboutCards = [
  {
    label: 'Education',
    value: 'B.Tech Computer Science',
    sub: 'BVRIT Hyderabad',
    accent: true,
    icon: '🎓',
  },
  {
    label: 'Publication',
    value: 'IEEE — Deepfake Detection',
    sub: '99% validation accuracy',
    accent: true,
    icon: '📄',
  },
  {
    label: 'Focus Areas',
    value: 'AI / ML · Full Stack',
    sub: 'Deep Learning · Computer Vision · NLP',
    accent: false,
    icon: '⚡',
  },
  {
    label: 'Location & Status',
    value: 'Hyderabad, India',
    sub: 'open',
    accent: false,
    icon: '📍',
  },
]

const aboutTags = [
  { label: 'IEEE Published', hi: true },
  { label: 'Research-Driven', hi: true },
  { label: 'AI / ML', hi: false },
  { label: 'Computer Vision', hi: false },
  { label: 'Full Stack', hi: false },
  { label: 'NLP', hi: false },
  { label: 'Compliance Tech', hi: false },
  { label: 'Medical AI', hi: false },
  { label: 'Deep Learning', hi: false },
]

const aboutStats = [
  { value: '1',   label: 'IEEE Publication' },
  { value: '3+',  label: 'AI Projects' },
  { value: '99%', label: 'Best Accuracy' },
  { value: '15+', label: 'Technologies' },
]

function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16">
          {/* Header */}
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-5 h-0.5 bg-primary rounded-full" />
              <p className="text-[11px] font-semibold text-primary uppercase tracking-widest">About</p>
            </div>
            <h2 className="text-2xl font-semibold text-text tracking-tight mb-3 leading-snug">
              Engineering intelligent systems<br className="hidden md:block" /> from research to production
            </h2>
            <p className="text-sm text-muted leading-relaxed mb-10 max-w-2xl">
              CS student at BVRIT Hyderabad building AI systems that ship — from IEEE-published deepfake detection to compliance platforms and medical AI.
            </p>
          </FadeIn>

          {/* Stat strip */}
          <FadeIn delay={0.05}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {aboutStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative bg-surface border border-border rounded-xl px-4 py-4 text-center cursor-default overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <div className="relative">
                    <div className="text-2xl font-bold text-text mb-1 group-hover:text-primary transition-colors duration-200">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-muted font-medium">{s.label}</div>
                  </div>
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />
                </motion.div>
              ))}
            </div>
          </FadeIn>

          {/* Prose block */}
          <FadeIn delay={0.1}>
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="group relative bg-surface border border-border border-l-2 border-l-primary rounded-xl px-5 py-4 mb-8 hover:border-primary/40 transition-colors duration-200"
            >
              <p className="text-sm text-muted leading-relaxed">
                I don't just build models — I ship products around them. My projects span{' '}
                <span className="text-text font-medium">security</span> (deepfake detection at 99% accuracy, published IEEE),{' '}
                <span className="text-text font-medium">fintech compliance</span> (MNPI Guard), and{' '}
                <span className="text-text font-medium">healthcare AI</span> (skin lesion classifier). Each one went from research question to deployed interface.
              </p>
            </motion.div>
          </FadeIn>

          {/* Info cards */}
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {aboutCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="group relative bg-bg border border-border rounded-xl p-4 cursor-default overflow-hidden"
                >
                  {/* top accent line slides in */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-primary-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                  {/* subtle bg glow */}
                  <div className="absolute inset-0 bg-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  {/* glow shadow */}
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: '0 8px 24px rgba(99,102,241,0.10)' }}
                  />
                  <div className="relative">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm mb-3 transition-transform duration-200 group-hover:scale-110 ${
                        card.accent
                          ? 'bg-primary/10 group-hover:bg-primary/18'
                          : 'bg-surface group-hover:bg-border'
                      }`}
                    >
                      {card.icon}
                    </div>
                    <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-1">{card.label}</p>
                    <p className="text-sm font-semibold text-text mb-0.5">{card.value}</p>
                    {card.sub === 'open' ? (
                      <p className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Open to opportunities
                      </p>
                    ) : (
                      <p className="text-xs text-muted">{card.sub}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeIn>

          {/* Tags */}
          <FadeIn delay={0.2}>
            <div className="w-full h-px bg-border mb-5" />
            <div className="flex flex-wrap gap-2">
              {aboutTags.map((tag, i) => (
                <motion.span
                  key={tag.label}
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full border cursor-default transition-colors duration-200 ${
                    tag.hi
                      ? 'bg-primary/8 border-primary/25 text-primary hover:bg-primary/16 hover:border-primary/50'
                      : 'bg-surface border-border text-muted hover:border-primary/35 hover:text-primary hover:bg-primary/6'
                  }`}
                >
                  {tag.label}
                </motion.span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="Three AI systems built end-to-end — from research and architecture through to deployed interfaces. Hover each card to see results."
          />
          <div className="grid md:grid-cols-3 gap-4">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CODING PROFILES ─────────────────────────────────────────────────────────
function CodingProfiles() {
  return (
    <section id="profiles" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16">
          <SectionHeading
            eyebrow="Coding Profiles"
            title="Online presence"
            description="Active across competitive programming and professional networking platforms. Hover any card to see stats."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {codingProfiles.map((p, i) => (
              <ProfileCard key={p.platform} profile={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── SKILLS ──────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16">
          <SectionHeading
            eyebrow="Skills"
            title="Technical expertise"
            description="Languages, frameworks, and tools I use to build production systems."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group, gi) => (
              <FadeIn key={group.category} delay={gi * 0.07}>
                <div className="bg-surface border border-border rounded-xl p-5">
                  <p className="text-[11px] font-semibold text-primary uppercase tracking-widest mb-4">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map(skill => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-medium text-muted bg-bg border border-border rounded-md hover:text-text hover:border-border2 transition-colors duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── RESUME ──────────────────────────────────────────────────────────────────
function Resume() {
  return (
    <section id="resume" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16">
          <SectionHeading
            eyebrow="Resume"
            title="Curriculum Vitae"
            description="Full professional background — education, projects, publications, and skills."
          />
          <FadeIn>
            <div className="bg-surface border border-border rounded-xl px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-text mb-0.5">{resume.title}</p>
                <p className="text-xs text-muted">{resume.subtitle}</p>
              </div>
              <div className="flex gap-3">
                <a
                  href={resume.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-text bg-bg border border-border hover:border-border2 rounded-lg transition-colors duration-200"
                >
                  <ExternalLink size={13} /> View
                </a>
                <a
                  href={resume.path}
                  download={resume.filename}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors duration-200"
                >
                  <Download size={13} /> Download
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
const CONTACT_EMAIL = 'yadunandan.2506@gmail.com'

function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio contact from ${form.name}`,
          _template: 'table',
        }),
      })
      const data = await response.json()
      if (!response.ok || data.success !== 'true') {
        throw new Error(data.message || 'Failed to send message')
      }
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message || 'Something went wrong. Please try emailing directly.')
    }
  }

  const contactDetails = [
    { icon: Mail,    label: 'Email',    value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: Phone,   label: 'Phone',    value: '+91 7981347104',            href: 'tel:+917981347104' },
    { icon: MapPin,  label: 'Location', value: 'Hyderabad, India',          href: null },
  ]

  const socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yadunandan-inala-969266293/', icon: Linkedin },
    { label: 'GitHub',   href: 'https://github.com/inalayadunandan-wq',      icon: Github },
  ]

  return (
    <section id="contact" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Divider />
        <div className="pt-16 grid md:grid-cols-2 gap-14">
          {/* Left */}
          <FadeIn>
            <p className="text-[11px] font-semibold text-primary uppercase tracking-widest mb-4">Contact</p>
            <h2 className="text-2xl font-semibold text-text tracking-tight mb-3">Let's work together</h2>
            <p className="text-sm text-muted leading-relaxed mb-8">
              I'm actively looking for internships, research collaborations, and full-time opportunities in AI/ML or full-stack engineering. Drop me a message and I'll reply promptly.
            </p>

            <div className="space-y-4 mb-8">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <Icon size={15} className="text-muted" />
                  </div>
                  <div>
                    <p className="text-[11px] text-muted mb-0.5">{label}</p>
                    {href
                      ? <a href={href} className="text-sm text-text hover:text-primary-light transition-colors">{value}</a>
                      : <p className="text-sm text-text">{value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-text bg-surface border border-border hover:border-border2 rounded-lg transition-colors duration-200"
                >
                  <Icon size={14} /> {label}
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Right — Form */}
          <FadeIn delay={0.1}>
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <CheckCircle size={22} className="text-primary" />
                </div>
                <h3 className="text-base font-semibold text-text">Message sent</h3>
                <p className="text-sm text-muted max-w-xs">
                  Thank you for reaching out. I will get back to you soon.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-xs text-primary hover:text-primary-light transition-colors mt-2"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { key: 'name',    label: 'Name',    type: 'text',  placeholder: 'Your full name' },
                  { key: 'email',   label: 'Email',   type: 'email', placeholder: 'your@email.com' },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
                    <input
                      type={type}
                      name={key}
                      required
                      value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-4 py-2.5 text-sm bg-surface border border-border focus:border-primary/50 focus:outline-none rounded-lg text-text placeholder-[#4B5563] transition-colors duration-200"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role or project..."
                    className="w-full px-4 py-2.5 text-sm bg-surface border border-border focus:border-primary/50 focus:outline-none rounded-lg text-text placeholder-[#4B5563] transition-colors duration-200 resize-none"
                  />
                </div>
                {status === 'error' && (
                  <div className="text-xs text-red-400 space-y-1">
                    <p>{errorMessage}</p>
                    {errorMessage.toLowerCase().includes('activation') && (
                      <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                        Please check your inbox (and spam folder) for <strong>{CONTACT_EMAIL}</strong> to find the activation email from FormSubmit and confirm it to activate the form.
                      </p>
                    )}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary hover:bg-primary-light disabled:opacity-60 text-white rounded-lg transition-colors duration-200"
                >
                  {status === 'sending' ? (
                    <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                  ) : (
                    <><Mail size={14} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ─── Home page assembly ───────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <About />
      <Projects />
      <CodingProfiles />
      <Skills />
      <Resume />
      <Contact />
    </>
  )
}
