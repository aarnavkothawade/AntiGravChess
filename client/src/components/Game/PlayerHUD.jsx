import React from 'react'

const PIECE_SYMBOLS = { K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟' }

export default function PlayerHUD({ player, color, timeLeft, isActive, capturedPieces = [] }) {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const secs = String(timeLeft % 60).padStart(2, '0')
  const urgent = timeLeft < 10
  const isWhite = color === 'white'

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
      background: isActive ? 'rgba(0,191,255,0.05)' : 'rgba(15,17,32,0.6)',
      border: `1px solid ${isActive ? 'rgba(0,191,255,0.3)' : '#1E2240'}`,
      borderRadius: 12, transition: 'all 0.3s',
      boxShadow: isActive ? '0 0 12px rgba(0,191,255,0.1)' : 'none',
    }}>
      {/* Avatar */}
      <div style={{
        width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
        background: isWhite ? 'linear-gradient(135deg,#F0F4FF,#7B8DB0)' : 'linear-gradient(135deg,#1E2240,#0F1120)',
        border: `2px solid ${isActive ? '#00BFFF' : '#3D4A6B'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, boxShadow: isActive ? '0 0 10px rgba(0,191,255,0.3)' : 'none',
        transition: 'all 0.3s',
      }}>
        {player?.username?.[0]?.toUpperCase() || '?'}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: '#F0F4FF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {player?.username || 'Waiting...'}
          </span>
          {isActive && (
            <span style={{
              fontSize: 9, padding: '1px 6px', borderRadius: 10, fontWeight: 700,
              background: 'rgba(0,191,255,0.12)', color: '#00BFFF', border: '1px solid rgba(0,191,255,0.3)',
            }}>
              TURN
            </span>
          )}
        </div>
        <div style={{ fontSize: 11, color: '#7B8DB0' }}>
          Elo: {player?.elo || '—'}
        </div>
        {/* Captured pieces */}
        {capturedPieces.length > 0 && (
          <div style={{ display: 'flex', gap: 1, marginTop: 3, flexWrap: 'wrap' }}>
            {capturedPieces.map((p, i) => (
              <span key={i} style={{ fontSize: 11, opacity: 0.6 }}>{PIECE_SYMBOLS[p]}</span>
            ))}
          </div>
        )}
      </div>

      {/* Clock */}
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: 700, fontSize: 20,
        color: urgent ? '#FF4560' : isActive ? '#F0F4FF' : '#7B8DB0',
        letterSpacing: 2, minWidth: 62, textAlign: 'right',
        textShadow: urgent ? '0 0 10px rgba(255,69,96,0.6)' : isActive ? '0 0 8px rgba(240,244,255,0.2)' : 'none',
        animation: urgent && isActive ? 'pulse-glow 0.8s ease-in-out infinite' : 'none',
      }}>
        {mins}:{secs}
      </div>
    </div>
  )
}
