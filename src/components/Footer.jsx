import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="text-sm font-semibold text-text tracking-tight">
          Yadunandan<span className="text-primary">.</span>
        </Link>
        <p className="text-xs text-muted">
          Built with React, Vite & Tailwind CSS
        </p>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Yadunandan Inala
        </p>
      </div>
    </footer>
  )
}
