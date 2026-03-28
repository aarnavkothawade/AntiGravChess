import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Starfield from '../components/Shared/Starfield'
import useLobbyStore from '../store/lobbyStore'

const TIME_CONTROLS = ['Bullet 1+0', 'Blitz 3+0', 'Blitz 5+0', 'Classical 10+5', 'Classical 15+10']

const PUBLIC_ROOMS_MOCK = [
  { id: 'AB12CD', white: 'StarChaser', black: '—', time: 'Blitz 5+0', gravity: true, spectators: 2 },
  { id: 'XZ99QW', white: 'NightKing', black: 'CelestiaX', time: 'Bullet 1+0', gravity: false, spectators: 0 },
  { id: 'KD55TL', white: 'GravMaster', black: '—', time: 'Classical 10+5', gravity: true, spectators: 5 },
]

export default function Lobby() {
  const navigate = useNavigate()
  const { settings, updateSettings } = useLobbyStore()
  const [joinCode, setJoinCode] = useState('')
  const [createdCode, setCreatedCode] = useState(null)
  const [searching, setSearching] = useState(false)
  const [copied, setCopied] = useState(false)

  const createRoom = async () => {
    // Simulate room creation with random 6-char code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    setCreatedCode(code)
    // In production: emit socket create_room event and navigate
  }

  const joinRoom = () => {
    if (joinCode.length < 4) return
    navigate(`/game/${joinCode.toUpperCase()}`)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(createdCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const findRandom = () => {
    setSearching(true)
    setTimeout(() => {
      setSearching(false)
      navigate('/game/RANDOM1')
    }, 3000)
  }

  return (
    <div style={{ position: 'relative', minHeight: 'calc(100vh - 64px)', background: '#07080F', padding: '48px 24px' }}>
      <Starfield count={80} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1000, margin: '0 auto' }}>
        <h1 style={{
          fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 36,
          textAlign: 'center', marginBottom: 48,
          background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          GAME LOBBY
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px,1fr))', gap: 28, marginBottom: 48 }}>
          {/* Create Room */}
          <div style={{
            background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0,191,255,0.3)', borderRadius: 20, padding: 36,
            boxShadow: '0 0 30px rgba(0,191,255,0.08)',
          }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, fontWeight: 700, color: '#00BFFF', marginBottom: 28 }}>
              ⊕ Create Room
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Field label="Your Username">
                <input className="input" placeholder="Enter username" value={settings.username}
                  onChange={(e) => updateSettings({ username: e.target.value })} />
              </Field>
              <Field label="Time Control">
                <select className="input" value={settings.timeControl}
                  onChange={(e) => updateSettings({ timeControl: e.target.value })}
                  style={{ cursor: 'pointer' }}>
                  {TIME_CONTROLS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Toggle label="⚡ Enable Antigravity" checked={settings.enableAntigravity}
                  onChange={(v) => updateSettings({ enableAntigravity: v })} />
                <Toggle label="👁 Allow Spectators" checked={settings.allowSpectators}
                  onChange={(v) => updateSettings({ allowSpectators: v })} />
                <Toggle label="⚓ Anchor Kings & Pawns" checked={settings.anchorKingsPawns}
                  onChange={(v) => updateSettings({ anchorKingsPawns: v })} />
              </div>

              {settings.enableAntigravity && (
                <Field label={`Cooldown: ${settings.cooldownTurns} turns`}>
                  <input type="range" min={3} max={10} value={settings.cooldownTurns}
                    onChange={(e) => updateSettings({ cooldownTurns: parseInt(e.target.value) })}
                    style={{ width: '100%', accentColor: '#00BFFF' }} />
                </Field>
              )}

              {!createdCode ? (
                <button className="btn btn-primary" onClick={createRoom}
                  style={{ marginTop: 8, padding: '14px', fontFamily: 'Orbitron, sans-serif', letterSpacing: 1 }}>
                  Create Room
                </button>
              ) : (
                <div style={{
                  background: 'rgba(0,191,255,0.08)', border: '1px solid rgba(0,191,255,0.3)',
                  borderRadius: 12, padding: '16px 20px', textAlign: 'center',
                }}>
                  <p style={{ color: '#7B8DB0', fontSize: 12, marginBottom: 8 }}>Share this code:</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 700,
                      color: '#00BFFF', letterSpacing: 6,
                    }}>
                      {createdCode}
                    </span>
                    <button onClick={copyCode} style={{
                      background: copied ? 'rgba(0,255,156,0.15)' : 'rgba(0,191,255,0.15)',
                      border: `1px solid ${copied ? '#00FF9C' : '#00BFFF'}`,
                      borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
                      color: copied ? '#00FF9C' : '#00BFFF', fontSize: 12, fontWeight: 600,
                    }}>
                      {copied ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                  <button className="btn btn-primary" onClick={() => navigate(`/game/${createdCode}`)}
                    style={{ marginTop: 16, width: '100%', fontFamily: 'Orbitron, sans-serif' }}>
                    Enter Room ▶
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Join Room */}
          <div style={{
            background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(138,43,226,0.3)', borderRadius: 20, padding: 36,
            boxShadow: '0 0 30px rgba(138,43,226,0.08)',
          }}>
            <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, fontWeight: 700, color: '#8A2BE2', marginBottom: 28 }}>
              ⊗ Join Room
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ textAlign: 'center' }}>
                <label style={{ display: 'block', color: '#7B8DB0', fontSize: 13, marginBottom: 10 }}>
                  Enter Room Code
                </label>
                <input
                  className="input"
                  placeholder="AB12CD"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase().slice(0, 6))}
                  maxLength={6}
                  style={{
                    fontFamily: 'JetBrains Mono, monospace', fontSize: 32, fontWeight: 700,
                    textAlign: 'center', letterSpacing: 8, padding: '16px',
                  }}
                />
              </div>
              <button className="btn btn-secondary" onClick={joinRoom}
                style={{ padding: '14px', fontFamily: 'Orbitron, sans-serif', letterSpacing: 1 }}>
                Join Game
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, height: 1, background: '#1E2240' }} />
                <span style={{ color: '#3D4A6B', fontSize: 13 }}>OR</span>
                <div style={{ flex: 1, height: 1, background: '#1E2240' }} />
              </div>

              <button
                onClick={findRandom}
                disabled={searching}
                style={{
                  background: searching ? 'rgba(138,43,226,0.15)' : 'transparent',
                  border: '1px solid rgba(138,43,226,0.5)',
                  borderRadius: 10, padding: '14px', cursor: searching ? 'not-allowed' : 'pointer',
                  color: '#8A2BE2', fontFamily: 'Orbitron, sans-serif', fontSize: 14,
                  fontWeight: 700, letterSpacing: 1,
                  animation: searching ? 'pulse-purple 1.5s ease infinite' : 'none',
                  transition: 'all 0.2s',
                }}
              >
                {searching ? '⟳ Finding opponent...' : '🎲 Find Random Match'}
              </button>

              {searching && (
                <p style={{
                  textAlign: 'center', color: '#7B8DB0', fontSize: 13,
                  animation: 'fadeIn 0.3s ease',
                }}>
                  Searching for an opponent in your rating range...
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Public Games */}
        <div style={{
          background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
          border: '1px solid #1E2240', borderRadius: 20, overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 28px', borderBottom: '1px solid #1E2240' }}>
            <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, fontWeight: 700, color: '#F0F4FF' }}>
              🎮 Active Public Games
            </h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(30,34,64,0.5)' }}>
                  {['Players', 'Time Control', 'Gravity Mode', 'Spectators', ''].map((h) => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', color: '#7B8DB0', fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PUBLIC_ROOMS_MOCK.map((r, i) => (
                  <tr key={r.id} style={{
                    borderTop: '1px solid rgba(30,34,64,0.5)',
                    transition: 'background 0.15s',
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(30,34,64,0.4)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 20px', color: '#F0F4FF', fontSize: 14 }}>
                      <span style={{ color: '#00BFFF' }}>{r.white}</span>
                      <span style={{ color: '#3D4A6B', margin: '0 8px' }}>vs</span>
                      <span style={{ color: r.black === '—' ? '#3D4A6B' : '#8A2BE2' }}>{r.black}</span>
                    </td>
                    <td style={{ padding: '14px 20px', color: '#7B8DB0', fontSize: 13, fontFamily: 'JetBrains Mono, monospace' }}>{r.time}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600,
                        background: r.gravity ? 'rgba(0,191,255,0.12)' : 'rgba(61,74,107,0.2)',
                        color: r.gravity ? '#00BFFF' : '#3D4A6B',
                        border: `1px solid ${r.gravity ? 'rgba(0,191,255,0.3)' : 'rgba(61,74,107,0.3)'}`,
                      }}>
                        {r.gravity ? '⚡ Active' : 'Off'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', color: '#7B8DB0', fontSize: 13 }}>{r.spectators}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <button onClick={() => navigate(`/game/${r.id}`)}
                        style={{
                          background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)',
                          borderRadius: 8, padding: '6px 16px', cursor: 'pointer',
                          color: '#00BFFF', fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,191,255,0.2)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,191,255,0.1)'}
                      >
                        Watch
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6, letterSpacing: 0.5 }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ color: '#7B8DB0', fontSize: 13 }}>{label}</span>
      <button onClick={() => onChange(!checked)} style={{
        width: 42, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
        background: checked ? '#00BFFF' : '#1E2240',
        position: 'relative', transition: 'background 0.2s',
      }}>
        <span style={{
          position: 'absolute', top: 3, left: checked ? 20 : 3,
          width: 18, height: 18, borderRadius: '50%',
          background: checked ? '#07080F' : '#3D4A6B',
          transition: 'left 0.2s',
        }} />
      </button>
    </div>
  )
}
