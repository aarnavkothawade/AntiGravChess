import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function GameOver({ result, endReason, eloChange, stats, onRematch }) {
  const navigate = useNavigate()
  const [displayedElo, setDisplayedElo] = useState(0)

  useEffect(() => {
    if (!eloChange) return
    const target = Math.abs(eloChange)
    let current = 0
    const step = Math.ceil(target / 30)
    const interval = setInterval(() => {
      current = Math.min(current + step, target)
      setDisplayedElo(current)
      if (current >= target) clearInterval(interval)
    }, 40)
    return () => clearInterval(interval)
  }, [eloChange])

  const resultLabels = {
    white_wins: { text: 'CHECKMATE', sub: 'White Wins!', icon: '♔', color: '#FFB800' },
    black_wins: { text: 'CHECKMATE', sub: 'Black Wins!', icon: '♚', color: '#8A2BE2' },
    draw: { text: 'DRAW', sub: "It's a Draw!", icon: '🤝', color: '#7B8DB0' },
    resignation: { text: 'RESIGNATION', sub: 'Resigned', icon: '🏳', color: '#FF4560' },
  }

  const rd = resultLabels[result] || resultLabels.draw

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(7,8,15,0.8)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{
        background: 'rgba(15,17,32,0.95)', backdropFilter: 'blur(20px)',
        border: `1px solid ${rd.color}44`, borderRadius: 24, padding: '48px 52px',
        maxWidth: 500, width: '90%', textAlign: 'center',
        boxShadow: `0 0 60px ${rd.color}22`,
        animation: 'scalePop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}>
        <div style={{ fontSize: 52, marginBottom: 16, filter: `drop-shadow(0 0 16px ${rd.color})` }}>
          {rd.icon}
        </div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 30,
          marginBottom: 8, color: rd.color, letterSpacing: 2,
        }}>
          {rd.text}
        </h2>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#F0F4FF', marginBottom: 28 }}>
          {rd.sub}
        </p>

        {/* Elo change */}
        {eloChange !== undefined && (
          <div style={{
            fontSize: 36, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
            color: eloChange >= 0 ? '#00FF9C' : '#FF4560', marginBottom: 28,
          }}>
            {eloChange >= 0 ? '+' : '-'}{displayedElo} Elo
          </div>
        )}

        {/* Stats */}
        {stats && (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
            marginBottom: 32,
          }}>
            {[
              { label: 'Moves', value: stats.moves },
              { label: 'Flips', value: stats.flips },
              { label: 'Time', value: stats.time },
              { label: 'Accuracy', value: stats.accuracy },
            ].map((s) => (
              <div key={s.label} style={{
                background: 'rgba(30,34,64,0.5)', borderRadius: 10, padding: '10px 6px',
              }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: '#F0F4FF' }}>
                  {s.value ?? '—'}
                </div>
                <div style={{ fontSize: 10, color: '#7B8DB0', marginTop: 2, letterSpacing: 0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/lobby')} className="btn btn-ghost" style={{ flex: 1, padding: '13px' }}>
            ← Back to Lobby
          </button>
          <button onClick={onRematch} className="btn btn-primary" style={{ flex: 1, padding: '13px', fontFamily: 'Orbitron, sans-serif', fontSize: 13 }}>
            🔄 Rematch
          </button>
        </div>
      </div>
    </div>
  )
}
