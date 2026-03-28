import React, { useEffect, useState } from 'react'

export default function GravityFlipOverlay({ active }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (!active) return
    const pts = Array.from({ length: 36 }, (_, i) => ({
      id: i,
      angle: (i / 36) * Math.PI * 2,
      dist: 60 + Math.random() * 100,
      size: 3 + Math.random() * 5,
      color: Math.random() > 0.5 ? '#00BFFF' : '#8A2BE2',
      delay: Math.random() * 300,
    }))
    setParticles(pts)
    const t = setTimeout(() => setParticles([]), 1300)
    return () => clearTimeout(t)
  }, [active])

  if (!active) return null

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      {/* Dark flash overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(7,8,15,0.65)',
        animation: 'fadeIn 0.1s ease forwards',
      }} />

      {/* Particles */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {particles.map((p) => (
          <circle
            key={p.id}
            cx="50%" cy="50%" r={p.size}
            fill={p.color}
            opacity={0.9}
            style={{
              animation: `particleBurst 1s ease ${p.delay}ms forwards`,
              '--dx': `${Math.cos(p.angle) * p.dist}px`,
              '--dy': `${Math.sin(p.angle) * p.dist}px`,
            }}
          />
        ))}
      </svg>

      {/* Central text */}
      <div style={{
        position: 'relative', zIndex: 1, textAlign: 'center',
        animation: 'scalePop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>⚡</div>
        <h2 style={{
          fontFamily: 'Orbitron, sans-serif', fontWeight: 900,
          fontSize: 'clamp(20px, 4vw, 36px)',
          background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: 2, textTransform: 'uppercase',
        }}>
          GRAVITY FLIPPED
        </h2>
        <p style={{ color: '#7B8DB0', fontSize: 13, marginTop: 6, letterSpacing: 1 }}>
          Forces are reversed. Pieces in motion.
        </p>
      </div>

      <style>{`
        @keyframes particleBurst {
          0%   { transform: translate(0,0); opacity:1; }
          100% { transform: translate(var(--dx), var(--dy)); opacity:0; }
        }
      `}</style>
    </div>
  )
}
