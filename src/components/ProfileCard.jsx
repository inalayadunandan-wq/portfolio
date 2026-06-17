import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { fetchLiveStats } from '../utils/codingStats'

function DonutChart({ data }) {
  const { total, segments } = data
  const size = 80
  const cx = size / 2
  const cy = size / 2
  const r = 28
  const sw = 9
  const circ = 2 * Math.PI * r
  let cum = 0
  const arcs = segments.map(seg => {
    const pct = total > 0 ? seg.count / total : 0
    const dash = pct * circ
    const gap = circ - dash
    const start = cum * circ
    cum += pct
    return { ...seg, dash, gap, start }
  })

  return (
    <div className="flex items-center gap-3 flex-1 min-h-0">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth={sw} />
          {arcs.map((arc, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={arc.color}
              strokeWidth={sw}
              strokeDasharray={`${arc.dash} ${arc.gap}`}
              strokeDashoffset={-arc.start + circ * 0.25}
              strokeLinecap="butt"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm font-bold leading-none" style={{ color: 'var(--text)' }}>{total}</span>
          <span className="text-[9px] mt-0.5" style={{ color: 'var(--text-muted)' }}>solved</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        {segments.map(seg => (
          <div key={seg.label} className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: seg.color }} />
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{seg.label}</span>
            </div>
            <span className="text-[11px] font-semibold" style={{ color: 'var(--text)' }}>{seg.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const ICON_MAP = {
  GitHub: 'GH',
  LinkedIn: 'in',
  LeetCode: 'LC',
  GeeksforGeeks: 'GG',
  CodeChef: 'CC',
  HackerRank: 'HR',
}

function ProfileLink({ href, className, children, style }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
    >
      {children}
    </a>
  )
}

export default function ProfileCard({ profile, index }) {
  const [hovered, setHovered] = useState(false)
  const [liveChart, setLiveChart] = useState(null)
  const [liveStat, setLiveStat] = useState(null)
  const [loadingStats, setLoadingStats] = useState(false)

  const hasChart = !!profile.statsProvider
  const chartData = liveChart || profile.chartData
  const statText = liveStat || profile.stat

  const handleMouseEnter = () => {
    setHovered(true)
    if (!profile.statsProvider || loadingStats) return

    setLoadingStats(true)
    fetchLiveStats(profile.statsProvider, profile.handle)
      .then(data => {
        if (!data) return
        setLiveChart({ total: data.total, segments: data.segments })
        setLiveStat(data.stat)
      })
      .catch(() => {})
      .finally(() => setLoadingStats(false))
  }

  const faceClass = (visible) =>
    `absolute inset-0 transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      visible
        ? 'opacity-100 translate-x-0 pointer-events-auto z-10'
        : 'opacity-0 pointer-events-none z-0'
    }`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="relative rounded-xl overflow-hidden"
      style={{
        height: hasChart ? '190px' : '168px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ borderColor: profile.color + '50' }}
    >
      {/* Front */}
      <div className={`${faceClass(!hovered)} ${!hovered ? '' : '-translate-x-5'} p-5 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{
              background: profile.color + '18',
              border: `1px solid ${profile.color}30`,
              color: profile.color,
            }}
          >
            {ICON_MAP[profile.platform]}
          </div>
          <ProfileLink
            href={profile.url}
            className="relative z-20 p-1 rounded-md hover:bg-bg/60 transition-colors"
          >
            <ExternalLink size={13} style={{ color: 'var(--text-muted)' }} className="hover:text-text transition-colors" />
          </ProfileLink>
        </div>
        <div>
          <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--text)' }}>{profile.platform}</p>
          <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{profile.description}</p>
          {statText && (
            profile.statIsLink ? (
              <ProfileLink
                href={profile.url}
                className="inline-block px-2.5 py-1 text-[11px] font-medium rounded-md transition-opacity hover:opacity-80"
                style={{
                  background: profile.color + '15',
                  color: profile.color,
                  border: `1px solid ${profile.color}28`,
                }}
              >
                {statText}
              </ProfileLink>
            ) : (
              <span
                className="inline-block px-2.5 py-1 text-[11px] font-medium rounded-md"
                style={{
                  background: profile.color + '15',
                  color: profile.color,
                  border: `1px solid ${profile.color}28`,
                }}
              >
                {statText}
              </span>
            )
          )}
        </div>
      </div>

      {/* Back */}
      <div className={`${faceClass(hovered)} ${hovered ? '' : 'translate-x-5'} p-4 flex flex-col`}>
        <div className="flex items-center justify-between mb-2 shrink-0">
          <p
            className="text-[10px] font-semibold uppercase tracking-widest"
            style={{ color: profile.color }}
          >
            {hasChart ? 'Problems Breakdown' : profile.platform}
          </p>
          <ProfileLink
            href={profile.url}
            className="relative z-20 flex items-center gap-1 text-[11px] font-medium transition-opacity hover:opacity-70"
            style={{ color: profile.color }}
          >
            Visit Profile <ExternalLink size={11} />
          </ProfileLink>
        </div>

        {hasChart ? (
          loadingStats && !chartData ? (
            <div className="flex flex-1 items-center justify-center">
              <span className="w-5 h-5 border-2 border-border border-t-current rounded-full animate-spin" style={{ color: profile.color }} />
            </div>
          ) : chartData ? (
            <DonutChart data={chartData} />
          ) : (
            <p className="text-xs text-center flex-1 flex items-center justify-center" style={{ color: 'var(--text-muted)' }}>
              Stats unavailable
            </p>
          )
        ) : (
          <div className="flex flex-col items-center justify-center flex-1 gap-2">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ background: profile.color + '18', color: profile.color }}
            >
              {ICON_MAP[profile.platform]}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>@{profile.handle}</p>
            <ProfileLink
              href={profile.url}
              className="text-[11px] font-medium transition-opacity hover:opacity-70"
              style={{ color: profile.color }}
            >
              Open profile
            </ProfileLink>
          </div>
        )}
      </div>
    </motion.div>
  )
}
