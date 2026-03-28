import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const TABS = ['Global', 'This Week', 'Friends']

const MOCK_PLAYERS = [
  { rank: 1, username: 'GravityGod', elo: 2847, wins: 342, losses: 48, draws: 23, winRate: 83, flips: 891 },
  { rank: 2, username: 'AstroKnight', elo: 2731, wins: 289, losses: 62, draws: 31, winRate: 79, flips: 743 },
  { rank: 3, username: 'NebulaRook', elo: 2689, wins: 271, losses: 71, draws: 28, winRate: 77, flips: 634 },
  { rank: 4, username: 'StarChaser', elo: 2540, wins: 212, losses: 89, draws: 45, winRate: 69, flips: 521 },
  { rank: 5, username: 'VoidQueen', elo: 2498, wins: 198, losses: 95, draws: 37, winRate: 66, flips: 478 },
  { rank: 6, username: 'CelestiaX', elo: 2412, wins: 183, losses: 108, draws: 29, winRate: 63, flips: 389 },
  { rank: 7, username: 'DarkMatter', elo: 2387, wins: 176, losses: 112, draws: 22, winRate: 61, flips: 342 },
  { rank: 8, username: 'PulsarBishop', elo: 2341, wins: 159, losses: 121, draws: 31, winRate: 57, flips: 298 },
]

const PODIUM_COLORS = [
  { bg: 'rgba(255,183,0,0.1)', border: 'rgba(255,183,0,0.4)', label: '🥇', glow: 'rgba(255,183,0,0.25)' },
  { bg: 'rgba(192,192,192,0.1)', border: 'rgba(192,192,192,0.4)', label: '🥈', glow: 'rgba(192,192,192,0.15)' },
  { bg: 'rgba(205,127,50,0.1)', border: 'rgba(205,127,50,0.4)', label: '🥉', glow: 'rgba(205,127,50,0.15)' },
]

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState('Global')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = MOCK_PLAYERS.filter((p) =>
    p.username.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#07080F', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h1 style={{
            fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 40,
            color: '#F0F4FF', marginBottom: 10,
          }}>
            LEADERBOARD
          </h1>
          <div style={{ height: 3, width: 180, margin: '0 auto', borderRadius: 4, background: 'linear-gradient(90deg,#00BFFF,#8A2BE2)' }} />
        </div>

        {/* Podium Top 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 48 }}>
          {MOCK_PLAYERS.slice(0, 3).map((p, i) => (
            <PodiumCard key={p.rank} player={p} colors={PODIUM_COLORS[i]} />
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: '#0F1120', borderRadius: 10, padding: 4, width: 'fit-content' }}>
          {TABS.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: '8px 24px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontFamily: 'Orbitron, sans-serif', fontSize: 12, fontWeight: 700, letterSpacing: 1,
              background: activeTab === t ? '#00BFFF' : 'transparent',
              color: activeTab === t ? '#07080F' : '#7B8DB0',
              transition: 'all 0.2s',
            }}>
              {t}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 20, maxWidth: 340 }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B' }}>🔍</span>
          <input className="input" placeholder="Search player..." value={search}
            onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>

        {/* Table */}
        <div style={{
          background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
          border: '1px solid #1E2240', borderRadius: 20, overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(30,34,64,0.6)' }}>
                {['Rank', 'Player', 'Elo', 'W/L/D', 'Win Rate', 'Gravity Flips'].map((h) => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', color: '#7B8DB0', fontSize: 11, fontWeight: 700, letterSpacing: 1, fontFamily: 'Orbitron, sans-serif' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <RankRow key={p.rank} player={p} />
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
          {[1, 2, 3].map((n) => (
            <button key={n} onClick={() => setPage(n)} style={{
              width: 36, height: 36, borderRadius: 8, border: '1px solid',
              borderColor: page === n ? '#00BFFF' : '#1E2240',
              background: page === n ? 'rgba(0,191,255,0.12)' : 'transparent',
              color: page === n ? '#00BFFF' : '#7B8DB0',
              cursor: 'pointer', fontWeight: 700, fontSize: 13,
            }}>
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function PodiumCard({ player, colors }) {
  return (
    <div style={{
      background: colors.bg, backdropFilter: 'blur(16px)',
      border: `1px solid ${colors.border}`, borderRadius: 16, padding: '28px 20px',
      textAlign: 'center', boxShadow: `0 0 24px ${colors.glow}`,
    }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>{colors.label}</div>
      <div style={{
        width: 60, height: 60, borderRadius: '50%', margin: '0 auto 12px',
        background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, fontWeight: 700, color: '#07080F',
        border: `2px solid ${colors.border}`,
      }}>
        {player.username[0]}
      </div>
      <Link to={`/profile/${player.username}`} style={{ textDecoration: 'none' }}>
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 14, fontWeight: 700, color: '#F0F4FF', marginBottom: 4 }}>
          {player.username}
        </h3>
      </Link>
      <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: '#00BFFF', marginBottom: 4 }}>
        {player.elo}
      </p>
      <p style={{ color: '#7B8DB0', fontSize: 12 }}>{player.winRate}% win rate</p>
    </div>
  )
}

function RankRow({ player }) {
  const accentColors = { 1: '#FFB800', 2: '#C0C0C0', 3: '#CD7F32' }
  const accent = accentColors[player.rank]
  return (
    <tr style={{ borderTop: '1px solid rgba(30,34,64,0.5)', transition: 'background 0.15s' }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(30,34,64,0.4)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <td style={{ padding: '14px 20px' }}>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
          color: accent || '#7B8DB0', fontSize: 14,
          ...(accent && { borderLeft: `3px solid ${accent}`, paddingLeft: 8 }),
        }}>
          #{player.rank}
        </span>
      </td>
      <td style={{ padding: '14px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#07080F',
          }}>
            {player.username[0]}
          </div>
          <Link to={`/profile/${player.username}`} style={{ textDecoration: 'none', color: '#F0F4FF', fontWeight: 600, fontSize: 14 }}>
            {player.username}
          </Link>
        </div>
      </td>
      <td style={{ padding: '14px 20px', fontFamily: 'JetBrains Mono, monospace', color: '#00BFFF', fontWeight: 700 }}>
        {player.elo}
      </td>
      <td style={{ padding: '14px 20px', color: '#7B8DB0', fontSize: 13, fontFamily: 'JetBrains Mono, monospace' }}>
        <span style={{ color: '#00FF9C' }}>{player.wins}</span>
        <span style={{ color: '#3D4A6B' }}>/</span>
        <span style={{ color: '#FF4560' }}>{player.losses}</span>
        <span style={{ color: '#3D4A6B' }}>/</span>
        <span>{player.draws}</span>
      </td>
      <td style={{ padding: '14px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#1E2240', maxWidth: 80 }}>
            <div style={{ height: '100%', borderRadius: 2, background: '#00FF9C', width: `${player.winRate}%` }} />
          </div>
          <span style={{ color: '#7B8DB0', fontSize: 12 }}>{player.winRate}%</span>
        </div>
      </td>
      <td style={{ padding: '14px 20px', color: '#8A2BE2', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
        ⚡ {player.flips}
      </td>
    </tr>
  )
}
