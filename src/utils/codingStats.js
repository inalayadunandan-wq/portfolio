const CACHE = new Map()
const CACHE_TTL_MS = 60 * 1000

async function fetchWithCache(key, fetcher) {
  const cached = CACHE.get(key)
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.data

  const data = await fetcher()
  CACHE.set(key, { data, at: Date.now() })
  return data
}

export async function fetchLeetCodeStats(username) {
  return fetchWithCache(`leetcode:${username}`, async () => {
    const res = await fetch(`https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`)
    if (!res.ok) throw new Error('LeetCode stats unavailable')

    const data = await res.json()
    const total = data.solvedProblem ?? 0

    return {
      total,
      stat: `${total} problems solved`,
      segments: [
        { label: 'Easy', count: data.easySolved ?? 0, color: '#00B8A3' },
        { label: 'Medium', count: data.mediumSolved ?? 0, color: '#FFC01E' },
        { label: 'Hard', count: data.hardSolved ?? 0, color: '#FF375F' },
      ],
    }
  })
}

export async function fetchGfgStats(username) {
  return fetchWithCache(`gfg:${username}`, async () => {
    const res = await fetch(`https://gfg-stats.tashif.codes/${encodeURIComponent(username)}`)
    if (!res.ok) throw new Error('GeeksforGeeks stats unavailable')

    const data = await res.json()
    const total = data.totalProblemsSolved ?? 0

    return {
      total,
      stat: `${total} problems solved`,
      segments: [
        { label: 'Basic', count: data.Basic ?? 0, color: '#86EFAC' },
        { label: 'Easy', count: data.Easy ?? 0, color: '#4ADE80' },
        { label: 'Medium', count: data.Medium ?? 0, color: '#FCD34D' },
        { label: 'Hard', count: data.Hard ?? 0, color: '#F87171' },
      ],
    }
  })
}

export async function fetchLiveStats(provider, username) {
  if (provider === 'leetcode') return fetchLeetCodeStats(username)
  if (provider === 'gfg') return fetchGfgStats(username)
  return null
}
