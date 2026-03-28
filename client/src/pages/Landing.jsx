import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Starfield from '../components/Shared/Starfield'

const FEATURES = [
  {
    icon: '🌐',
    title: 'Real-Time Multiplayer',
    desc: 'Challenge opponents worldwide with zero-lag WebSocket gameplay powered by Socket.io.',
    color: '#00BFFF',
  },
  {
    icon: '⚡',
    title: 'Antigravity Mode',
    desc: 'Flip gravity mid-game to send pieces soaring across the board in directions you never imagined.',
    color: '#8A2BE2',
  },
  {
    icon: '🏆',
    title: 'Ranked Elo System',
    desc: 'Climb the global leaderboard with an accurate Elo rating system across all time controls.',
    color: '#00FF9C',
  },
]

export default function Landing() {
  return (
    <div style={{ background: '#07080F', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '80px 24px',
      }}>
        <Starfield count={150} />

        {/* Floating board decoration */}
        <div style={{
          position: 'absolute', right: '-60px', top: '50%',
          transform: 'translateY(-50%) perspective(600px) rotateY(-20deg) rotateX(20deg)',
          opacity: 0.12, pointerEvents: 'none', zIndex: 1,
        }}>
          <FloatingBoard />
        </div>

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 780 }}>
          <p style={{
            fontFamily: 'Orbitron, sans-serif', fontSize: 12, fontWeight: 700,
            letterSpacing: 4, color: '#00BFFF', textTransform: 'uppercase', marginBottom: 20,
          }}>
            ♟ The Future of Chess
          </p>

          <h1 style={{
            fontFamily: 'Orbitron, sans-serif', fontWeight: 900,
            fontSize: 'clamp(40px, 7vw, 80px)', lineHeight: 1.1,
            background: 'linear-gradient(135deg, #00BFFF 0%, #8A2BE2 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: 28,
          }}>
            CHESS.<br />REIMAGINED.
          </h1>

          <p style={{
            fontSize: 20, color: '#7B8DB0', maxWidth: 520, margin: '0 auto 48px',
            fontWeight: 400, lineHeight: 1.6,
          }}>
            Flip gravity. Defy logic. Dominate the board.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/lobby" className="btn btn-primary" style={{
              fontSize: 16, padding: '14px 40px',
              fontFamily: 'Orbitron, sans-serif', letterSpacing: 1,
            }}>
              ▶ Play Now
            </Link>
            <Link to="/how-to-play" className="btn btn-ghost" style={{
              fontSize: 16, padding: '14px 40px',
              fontFamily: 'Orbitron, sans-serif', letterSpacing: 1,
            }}>
              How to Play
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          color: '#3D4A6B', fontSize: 12, fontFamily: 'Orbitron, sans-serif',
          letterSpacing: 2, animation: 'fadeIn 1s ease 1s both',
        }}>
          ↓ EXPLORE
        </div>
      </section>

      {/* Feature Cards */}
      <section style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center', fontFamily: 'Orbitron, sans-serif', fontWeight: 700,
          fontSize: 28, marginBottom: 60, color: '#F0F4FF',
        }}>
          Why AntiGravity?
        </h2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 28,
        }}>
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div style={{
          maxWidth: 600, margin: '0 auto',
          background: 'rgba(15,17,32,0.7)', border: '1px solid #1E2240',
          borderRadius: 20, padding: '48px 40px', backdropFilter: 'blur(16px)',
          boxShadow: '0 0 40px rgba(0,191,255,0.08)',
        }}>
          <h2 style={{
            fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 28,
            marginBottom: 16, color: '#F0F4FF',
          }}>
            Ready to flip gravity?
          </h2>
          <p style={{ color: '#7B8DB0', marginBottom: 32, fontSize: 15 }}>
            Join thousands of players already rewriting the rules of chess.
          </p>
          <Link to="/register" className="btn btn-primary" style={{
            fontSize: 16, padding: '14px 48px',
            fontFamily: 'Orbitron, sans-serif',
          }}>
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1E2240', padding: '32px 24px',
        textAlign: 'center', color: '#3D4A6B', fontSize: 13,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
          <span style={{ fontSize: 18 }}>♟</span>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 700, color: '#7B8DB0' }}>
            AntiGrav Chess
          </span>
        </div>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16 }}>
          {['Play', 'Leaderboard', 'Login', 'Register'].map((l) => (
            <Link key={l} to={`/${l.toLowerCase()}`} style={{ color: '#3D4A6B', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = '#00BFFF'}
              onMouseLeave={(e) => e.target.style.color = '#3D4A6B'}
            >
              {l}
            </Link>
          ))}
        </div>
        <p>© 2026 AntiGrav Chess. All rights reserved.</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc, color }) {
  return (
    <div style={{
      background: 'rgba(15,17,32,0.7)', backdropFilter: 'blur(16px)',
      border: `1px solid ${color}33`, borderRadius: 16, padding: 32,
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = `0 0 24px ${color}33`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div style={{
        width: 56, height: 56, borderRadius: 12, marginBottom: 20,
        background: `${color}15`, border: `1px solid ${color}33`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
      }}>
        {icon}
      </div>
      <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, fontWeight: 700, color: '#F0F4FF', marginBottom: 10 }}>
        {title}
      </h3>
      <p style={{ color: '#7B8DB0', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
    </div>
  )
}

function FloatingBoard() {
  const size = 320
  const sq = size / 8
  return (
    <svg width={size} height={size}>
      {Array.from({ length: 64 }, (_, i) => {
        const row = Math.floor(i / 8)
        const col = i % 8
        const light = (row + col) % 2 === 0
        return (
          <rect key={i} x={col * sq} y={row * sq} width={sq} height={sq}
            fill={light ? '#1E2240' : '#0F1120'}
          />
        )
      })}
    </svg>
  )
}
