import React, { useEffect, useRef } from 'react'

export default function AntigravityButton({ cooldown = 0, maxCooldown = 5, onActivate, disabled }) {
  const ready = cooldown === 0 && !disabled
  const SIZE = 100
  const RADIUS = 42
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS
  const progress = cooldown / maxCooldown
  const strokeDash = CIRCUMFERENCE * (1 - progress)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <button
        onClick={ready ? onActivate : undefined}
        title={ready ? 'Flip Gravity!' : `${cooldown} turns remaining`}
        style={{
          position: 'relative', width: SIZE, height: SIZE,
          background: ready ? 'rgba(0,191,255,0.08)' : 'rgba(30,34,64,0.5)',
          border: 'none', borderRadius: '50%', cursor: ready ? 'pointer' : 'not-allowed',
          transition: 'transform 0.2s, box-shadow 0.2s',
          boxShadow: ready ? '0 0 16px rgba(0,191,255,0.3)' : 'none',
          animation: ready ? 'pulse-glow 2s ease-in-out infinite' : 'none',
        }}
        onMouseEnter={(e) => ready && (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={(e) => ready && (e.currentTarget.style.transform = 'scale(1)')}
      >
        {/* SVG ring */}
        <svg
          width={SIZE} height={SIZE}
          style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}
        >
          {/* Background ring */}
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
            fill="none" stroke="#1E2240" strokeWidth={4} />
          {/* Progress ring */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
            fill="none"
            stroke={ready ? '#00BFFF' : '#3D4A6B'}
            strokeWidth={4}
            strokeDasharray={`${strokeDash} ${CIRCUMFERENCE}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.5s ease, stroke 0.3s' }}
          />
        </svg>

        {/* Center icon + label */}
        <div style={{
          position: 'relative', zIndex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          height: '100%',
        }}>
          <span style={{
            fontSize: 26,
            filter: ready ? 'drop-shadow(0 0 8px #00BFFF)' : 'none',
            transform: ready ? 'scaleY(-1)' : 'none',
            transition: 'transform 0.3s',
          }}>
            ⚡
          </span>
          {!ready && cooldown > 0 && (
            <span style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
              color: '#7B8DB0', fontWeight: 700, lineHeight: 1,
            }}>
              {cooldown}t
            </span>
          )}
        </div>
      </button>

      <span style={{
        fontFamily: 'Orbitron, sans-serif', fontSize: 9, fontWeight: 700,
        letterSpacing: 1.5, textTransform: 'uppercase',
        color: ready ? '#00BFFF' : '#3D4A6B',
        textAlign: 'center',
      }}>
        {ready ? 'FLIP GRAVITY' : 'Cooldown'}
      </span>
    </div>
  )
}
