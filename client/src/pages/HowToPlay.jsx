import React from 'react'
import { Link } from 'react-router-dom'

export default function HowToPlay() {
  return (
    <div style={{ background: '#07080F', minHeight: 'calc(100vh - 64px)', padding: '60px 24px', color: '#F0F4FF' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 36, fontWeight: 900, marginBottom: 40, color: '#00BFFF' }}>
          How to Play AntiGrav Chess
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <section style={{ background: 'rgba(15,17,32,0.8)', padding: 32, borderRadius: 16, border: '1px solid #1E2240' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, color: '#8A2BE2', marginBottom: 16 }}>1. Normal Chess Rules Apply</h2>
            <p style={{ color: '#7B8DB0', lineHeight: 1.6 }}>
              The game starts exactly like standard chess. Pieces move and capture normally. Your goal is to checkmate the opponent's king.
            </p>
          </section>

          <section style={{ background: 'rgba(15,17,32,0.8)', padding: 32, borderRadius: 16, border: '1px solid #1E2240' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, color: '#8A2BE2', marginBottom: 16 }}>2. The Antigravity Mechanic</h2>
            <p style={{ color: '#7B8DB0', lineHeight: 1.6 }}>
              Every 5 turns, you can activate the <strong>Antigravity Flip</strong>. When activated, gravity reverses its direction (from Down to Up, or Up to Down).
            </p>
          </section>

          <section style={{ background: 'rgba(15,17,32,0.8)', padding: 32, borderRadius: 16, border: '1px solid #1E2240' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, color: '#8A2BE2', marginBottom: 16 }}>3. Anchored vs Free Pieces</h2>
            <ul style={{ color: '#7B8DB0', lineHeight: 1.6, paddingLeft: 20 }}>
              <li style={{ marginBottom: 8 }}><strong>Kings</strong> and <strong>Pawns</strong> are anchored. They do not fall when gravity flips.</li>
              <li>Every other piece (Queens, Rooks, Knights, Bishops) will fall along the new gravity axis until they hit another piece or the edge of the board.</li>
            </ul>
          </section>

          <section style={{ background: 'rgba(15,17,32,0.8)', padding: 32, borderRadius: 16, border: '1px solid #1E2240' }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, color: '#8A2BE2', marginBottom: 16 }}>4. Collisions & Captures</h2>
            <p style={{ color: '#7B8DB0', lineHeight: 1.6 }}>
              If a falling piece lands on an enemy, it captures them! If it falls off the board, it is permanently removed from the game. Strategy is key here: use gravity to eliminate threats or position your forces.
            </p>
          </section>
        </div>

        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <Link to="/lobby" className="btn btn-primary" style={{ fontSize: 18, padding: '14px 40px', fontFamily: 'Orbitron, sans-serif' }}>
            Enter the Lobby
          </Link>
        </div>
      </div>
    </div>
  )
}
