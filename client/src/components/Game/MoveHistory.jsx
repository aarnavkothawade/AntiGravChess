import React, { useEffect, useRef } from 'react'

export default function MoveHistory({ moves = [], onExportPgn }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [moves])

  // Group into pairs
  const pairs = []
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push({ num: Math.floor(i / 2) + 1, white: moves[i], black: moves[i + 1] })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{
        padding: '14px 16px', borderBottom: '1px solid #1E2240',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 14 }}>♟</span>
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 12, fontWeight: 700, color: '#F0F4FF', letterSpacing: 1 }}>
          MOVE HISTORY
        </h3>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {pairs.length === 0 && (
          <p style={{ color: '#3D4A6B', fontSize: 12, textAlign: 'center', padding: '20px 16px', fontStyle: 'italic' }}>
            No moves yet
          </p>
        )}
        {pairs.map((pair, i) => (
          <div key={pair.num} style={{
            display: 'grid', gridTemplateColumns: '28px 1fr 1fr',
            padding: '5px 12px', gap: 6,
            background: i % 2 === 0 ? 'transparent' : 'rgba(30,34,64,0.2)',
            transition: 'background 0.15s',
          }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,191,255,0.06)'}
            onMouseLeave={(e) => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(30,34,64,0.2)'}
          >
            <span style={{ color: '#3D4A6B', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', paddingTop: 2 }}>
              {pair.num}.
            </span>
            <MoveCell move={pair.white} />
            {pair.black ? <MoveCell move={pair.black} /> : <span />}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ padding: '10px 12px', borderTop: '1px solid #1E2240' }}>
        <button onClick={onExportPgn} className="btn btn-ghost" style={{ width: '100%', fontSize: 11, padding: '7px', letterSpacing: 0.5 }}>
          Export PGN
        </button>
      </div>
    </div>
  )
}

function MoveCell({ move }) {
  if (!move) return <span />
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#F0F4FF' }}>
        {move.notation}
      </span>
      {move.isGravityFlip && (
        <span style={{
          fontSize: 9, padding: '1px 6px', borderRadius: 20, fontWeight: 700,
          background: 'rgba(0,191,255,0.12)', border: '1px solid rgba(0,191,255,0.3)',
          color: '#00BFFF', letterSpacing: 0.5, whiteSpace: 'nowrap',
        }}>
          ⚡ FLIP
        </span>
      )}
    </div>
  )
}
