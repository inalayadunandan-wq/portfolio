import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Sun, Moon, X, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false)
  const { mode, accent, toggleMode, setAccent, ACCENTS } = useTheme()
  const isDark = mode === 'dark'

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{   opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl p-5 shadow-2xl w-64"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-theme uppercase tracking-widest">
                Customize
              </span>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-muted hover:text-theme transition-colors"
                style={{ background: 'var(--border)' }}
              >
                <X size={12} />
              </button>
            </div>

            {/* Mode toggle */}
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-2">
              Appearance
            </p>
            <div
              className="flex rounded-xl p-1 mb-5 gap-1"
              style={{ background: 'var(--bg)' }}
            >
              {[
                { id: 'dark',  icon: Moon, label: 'Dark' },
                { id: 'light', icon: Sun,  label: 'Light' },
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => { if (mode !== id) toggleMode() }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all duration-200"
                  style={{
                    background: mode === id ? 'var(--primary)' : 'transparent',
                    color:      mode === id ? '#fff' : 'var(--text-muted)',
                  }}
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>

            {/* Accent colours */}
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-3">
              Accent Color
            </p>
            <div className="grid grid-cols-4 gap-2">
              {ACCENTS.map(a => (
                <button
                  key={a.id}
                  onClick={() => setAccent(a.id)}
                  title={a.label}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                    style={{
                      background: a.color,
                      boxShadow: accent === a.id ? `0 0 0 2px var(--surface), 0 0 0 4px ${a.color}` : 'none',
                      transform:  accent === a.id ? 'scale(1.08)' : undefined,
                    }}
                  >
                    {accent === a.id && <Check size={14} color="#fff" strokeWidth={3} />}
                  </div>
                  <span
                    className="text-[10px] font-medium transition-colors"
                    style={{ color: accent === a.id ? a.color : 'var(--text-muted)' }}
                  >
                    {a.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Preview strip */}
            <div
              className="mt-4 rounded-xl p-3 flex items-center gap-3"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
            >
              <div
                className="w-8 h-8 rounded-lg shrink-0"
                style={{ background: 'var(--primary)' }}
              />
              <div>
                <div
                  className="h-2 w-24 rounded-full mb-1.5"
                  style={{ background: 'var(--text)' }}
                />
                <div
                  className="h-1.5 w-16 rounded-full"
                  style={{ background: 'var(--text-muted)' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB trigger */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors duration-200"
        style={{
          background: open ? 'var(--primary)' : 'var(--surface)',
          border: '1px solid var(--border)',
          color: open ? '#fff' : 'var(--text-muted)',
          boxShadow: open ? '0 8px 24px var(--primary-glow)' : '0 4px 16px rgba(0,0,0,0.3)',
        }}
        title="Customize theme"
      >
        <Palette size={18} />
      </motion.button>
    </div>
  )
}
