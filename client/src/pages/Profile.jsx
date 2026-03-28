import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

const ELO_DATA = [
  { game: 1, elo: 1200 }, { game: 5, elo: 1234 }, { game: 10, elo: 1289 },
  { game: 15, elo: 1312 }, { game: 20, elo: 1298 }, { game: 25, elo: 1356 },
  { game: 30, elo: 1401 },
]

const GAME_HISTORY = [
  { date: '2026-03-27', opponent: 'GravityGod', result: 'loss', elo: -14, time: 'Blitz 5+0', gravity: true },
  { date: '2026-03-26', opponent: 'AstroKnight', result: 'win', elo: +18, time: 'Classical 10+5', gravity: false },
  { date: '2026-03-25', opponent: 'VoidQueen', result: 'draw', elo: +3, time: 'Blitz 3+0', gravity: true },
  { date: '2026-03-24', opponent: 'StarChaser', result: 'win', elo: +22, time: 'Bullet 1+0', gravity: true },
  { date: '2026-03-23', opponent: 'CelestiaX', result: 'loss', elo: -17, time: 'Blitz 5+0', gravity: false },
]

const RESULT_COLORS = {
  win: { bg: 'rgba(0,255,156,0.12)', border: 'rgba(0,255,156,0.3)', color: '#00FF9C', label: 'Win' },
  loss: { bg: 'rgba(255,69,96,0.12)', border: 'rgba(255,69,96,0.3)', color: '#FF4560', label: 'Loss' },
  draw: { bg: 'rgba(61,74,107,0.2)', border: 'rgba(61,74,107,0.4)', color: '#7B8DB0', label: 'Draw' },
}

const STAT_CARDS = [
  { label: 'Elo Rating', value: '1401', icon: '📊', color: '#00BFFF' },
  { label: 'Games Played', value: '47', icon: '🎮', color: '#8A2BE2' },
  { label: 'Win Rate', value: '62%', icon: '🏆', color: '#00FF9C' },
  { label: 'Gravity Flips', value: '89', icon: '⚡', color: '#FFB800' },
]

export default function Profile() {
  const { username } = useParams()
  const [page, setPage] = useState(1)

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#07080F', paddingBottom: 60 }}>
      {/* Hero Banner */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, #0F1120 0%, #161928 50%, #0F1120 100%)',
        borderBottom: '1px solid #1E2240', padding: '60px 24px',
        textAlign: 'center',
      }}>
        {/* bg grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'linear-gradient(#00BFFF 1px, transparent 1px), linear-gradient(90deg, #00BFFF 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            width: 90, height: 90, borderRadius: '50%', margin: '0 auto 16px',
            background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36, fontWeight: 700, color: '#07080F',
            boxShadow: '0 0 30px rgba(0,191,255,0.4)',
            border: '3px solid rgba(0,191,255,0.5)',
          }}>
            {(username || 'U')[0].toUpperCase()}
          </div>
          <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 32, color: '#F0F4FF', marginBottom: 8 }}>
            {username}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#7B8DB0', fontSize: 13 }}>
            <span>Joined March 2026</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00FF9C', display: 'inline-block' }} />
              Online
            </span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 20, marginBottom: 40 }}>
          {STAT_CARDS.map((s) => (
            <div key={s.label} style={{
              background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
              border: `1px solid ${s.color}33`, borderRadius: 16, padding: '24px 28px',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 0 20px ${s.color}22` }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 32, fontWeight: 700, color: s.color, marginBottom: 4 }}>
                {s.value}
              </div>
              <div style={{ color: '#7B8DB0', fontSize: 13 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Elo Chart */}
        <div style={{
          background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
          border: '1px solid #1E2240', borderRadius: 20, padding: '28px', marginBottom: 32,
        }}>
          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, fontWeight: 700, color: '#F0F4FF', marginBottom: 24 }}>
            📈 Elo History (Last 30 Games)
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={ELO_DATA}>
              <defs>
                <linearGradient id="elo_grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00BFFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1E2240" strokeDasharray="3 3" />
              <XAxis dataKey="game" stroke="#3D4A6B" tick={{ fill: '#7B8DB0', fontSize: 11 }} label={{ value: 'Game', position: 'insideBottom', fill: '#3D4A6B', fontSize: 11 }} />
              <YAxis stroke="#3D4A6B" tick={{ fill: '#7B8DB0', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: '#0F1120', border: '1px solid #1E2240', borderRadius: 8, color: '#F0F4FF' }}
                labelStyle={{ color: '#7B8DB0' }}
              />
              <Area type="monotone" dataKey="elo" stroke="#00BFFF" strokeWidth={2.5} fill="url(#elo_grad)" dot={{ fill: '#00BFFF', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Game History */}
        <div style={{
          background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
          border: '1px solid #1E2240', borderRadius: 20, overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 28px', borderBottom: '1px solid #1E2240' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, fontWeight: 700, color: '#F0F4FF' }}>
              🕹 Game History
            </h2>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(30,34,64,0.5)' }}>
                {['Date', 'Opponent', 'Result', 'Elo Δ', 'Time Control', 'Gravity'].map((h) => (
                  <th key={h} style={{ padding: '12px 20px', textAlign: 'left', color: '#7B8DB0', fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GAME_HISTORY.map((g, i) => {
                const rc = RESULT_COLORS[g.result]
                return (
                  <tr key={i} style={{ borderTop: '1px solid rgba(30,34,64,0.5)', transition: 'background 0.15s' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(30,34,64,0.35)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '13px 20px', color: '#7B8DB0', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>{g.date}</td>
                    <td style={{ padding: '13px 20px', color: '#F0F4FF', fontSize: 14, fontWeight: 500 }}>{g.opponent}</td>
                    <td style={{ padding: '13px 20px' }}>
                      <span style={{
                        fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 700,
                        background: rc.bg, border: `1px solid ${rc.border}`, color: rc.color,
                      }}>
                        {rc.label}
                      </span>
                    </td>
                    <td style={{ padding: '13px 20px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: g.elo > 0 ? '#00FF9C' : g.elo < 0 ? '#FF4560' : '#7B8DB0' }}>
                      {g.elo > 0 ? '+' : ''}{g.elo}
                    </td>
                    <td style={{ padding: '13px 20px', color: '#7B8DB0', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>{g.time}</td>
                    <td style={{ padding: '13px 20px' }}>
                      {g.gravity
                        ? <span style={{ color: '#00BFFF', fontSize: 13 }}>⚡ Yes</span>
                        : <span style={{ color: '#3D4A6B', fontSize: 13 }}>—</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <div style={{ padding: '16px 24px', borderTop: '1px solid #1E2240', display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[1, 2, 3].map((n) => (
              <button key={n} onClick={() => setPage(n)} style={{
                width: 32, height: 32, borderRadius: 6, border: '1px solid',
                borderColor: page === n ? '#00BFFF' : '#1E2240',
                background: page === n ? 'rgba(0,191,255,0.12)' : 'transparent',
                color: page === n ? '#00BFFF' : '#7B8DB0',
                cursor: 'pointer', fontWeight: 700, fontSize: 12,
              }}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
