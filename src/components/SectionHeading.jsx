import FadeIn from './FadeIn'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <FadeIn className="mb-12">
      {eyebrow && (
        <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold text-text tracking-tight mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-muted text-sm leading-relaxed max-w-xl">
          {description}
        </p>
      )}
    </FadeIn>
  )
}
