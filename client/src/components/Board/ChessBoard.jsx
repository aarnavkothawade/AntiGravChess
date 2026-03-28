import React, { useState, useCallback } from 'react'

// SVG piece paths (simplified Unicode-based pieces via text, or use Unicode symbols)
const PIECE_SYMBOLS = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
}

const PIECE_COLORS = {
  K: '#F0F4FF', Q: '#F0F4FF', R: '#F0F4FF', B: '#F0F4FF', N: '#F0F4FF', P: '#F0F4FF',
  k: '#1E2240', q: '#1E2240', r: '#1E2240', b: '#1E2240', n: '#1E2240', p: '#1E2240',
}

const FILES = ['a','b','c','d','e','f','g','h']
const RANKS = ['1','2','3','4','5','6','7','8']

function parseFen(fen) {
  const [position] = fen.split(' ')
  const ranks = position.split('/')
  const board = {}
  ranks.forEach((rankStr, ri) => {
    let file = 0
    for (const ch of rankStr) {
      const num = parseInt(ch)
      if (!isNaN(num)) { file += num }
      else {
        const rank = 8 - ri
        board[`${FILES[file]}${rank}`] = ch
        file++
      }
    }
  })
  return board
}

export default function ChessBoard({
  fen,
  flipped = false,
  selectedSquare,
  legalMoves = [],
  lastMove = null,
  gravityDirection = 'down',
  onSquareClick,
}) {
  const board = parseFen(fen)
  const CELL = 72
  const SIZE = CELL * 8

  const files = flipped ? [...FILES].reverse() : FILES
  const ranks = flipped ? [...RANKS] : [...RANKS].reverse()

  const sqToCoord = (sq) => {
    const f = FILES.indexOf(sq[0])
    const r = parseInt(sq[1]) - 1
    const x = flipped ? (7 - f) * CELL : f * CELL
    const y = flipped ? r * CELL : (7 - r) * CELL
    return { x, y }
  }

  const isLight = (f, r) => (FILES.indexOf(f) + (parseInt(r) - 1)) % 2 !== 0

  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      {/* Gravity direction indicator */}
      <div style={{
        position: 'absolute', left: -36, top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
        color: '#00BFFF', fontSize: 20,
        transition: 'transform 0.6s ease',
        transform: `translateY(-50%) rotate(${gravityDirection === 'up' ? 180 : 0}deg)`,
      }}>
        <span style={{ filter: 'drop-shadow(0 0 6px #00BFFF)' }}>▼</span>
        <span style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: '#7B8DB0', transform: 'rotate(90deg)', letterSpacing: 1, writingMode: 'vertical-rl' }}>GRAVITY</span>
      </div>

      <svg
        width={SIZE + 24}
        height={SIZE + 24}
        style={{ display: 'block' }}
      >
        <g transform="translate(24, 0)">
          {/* Board squares */}
          {ranks.map((r, ri) =>
            files.map((f, fi) => {
              const sq = `${f}${r}`
              const light = isLight(f, r)
              const isSelected = selectedSquare === sq
              const isLegal = legalMoves.includes(sq)
              const isLastMove = lastMove && (lastMove.from === sq || lastMove.to === sq)

              let fill = light ? '#4a5568' : '#2d3748'
              if (isLastMove) fill = light ? '#4a6b5a' : '#2d4a38'
              if (isSelected) fill = '#2a4a6a'

              return (
                <g key={sq} onClick={() => onSquareClick?.(sq)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={fi * CELL} y={ri * CELL}
                    width={CELL} height={CELL}
                    fill={fill}
                    style={{ transition: 'fill 0.1s' }}
                  />
                  {/* Legal move dots */}
                  {isLegal && !board[sq] && (
                    <circle cx={fi * CELL + CELL / 2} cy={ri * CELL + CELL / 2} r={10}
                      fill="rgba(0,191,255,0.4)" />
                  )}
                  {/* Legal capture ring */}
                  {isLegal && board[sq] && (
                    <rect x={fi * CELL} y={ri * CELL} width={CELL} height={CELL}
                      fill="rgba(255,69,96,0.15)" stroke="#FF4560" strokeWidth={3} />
                  )}
                  {/* Piece */}
                  {board[sq] && (
                    <text
                      x={fi * CELL + CELL / 2}
                      y={ri * CELL + CELL / 2 + 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={CELL * 0.7}
                      fill={PIECE_COLORS[board[sq]]}
                      style={{
                        filter: board[sq] === board[sq].toUpperCase()
                          ? 'drop-shadow(1px 1px 2px rgba(0,0,0,0.8))'
                          : 'drop-shadow(1px 1px 3px rgba(0,0,0,0.9))',
                        pointerEvents: 'none',
                        fontFamily: 'serif',
                      }}
                    >
                      {PIECE_SYMBOLS[board[sq]]}
                    </text>
                  )}
                </g>
              )
            })
          )}

          {/* File labels (bottom) */}
          {files.map((f, fi) => (
            <text key={f} x={fi * CELL + CELL / 2} y={SIZE + 16}
              textAnchor="middle" fontSize={11} fill="#3D4A6B" fontFamily="JetBrains Mono, monospace">
              {f}
            </text>
          ))}
        </g>

        {/* Rank labels (left) */}
        {ranks.map((r, ri) => (
          <text key={r} x={18} y={ri * CELL + CELL / 2 + 4}
            textAnchor="middle" fontSize={11} fill="#3D4A6B" fontFamily="JetBrains Mono, monospace">
            {r}
          </text>
        ))}
      </svg>
    </div>
  )
}
