/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // All mapped to CSS variables — change once, updates everywhere
        bg:      'var(--bg)',
        surface: 'var(--surface)',
        surface2:'var(--surface-2)',
        border:  'var(--border)',
        border2: 'var(--border-2)',
        primary: 'var(--primary)',
        'primary-light': 'var(--primary-light)',
        text:    'var(--text)',
        muted:   'var(--text-muted)',
        subtle:  'var(--text-subtle)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: 0.4 },
        },
      },
    },
  },
  plugins: [],
}
