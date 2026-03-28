import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Starfield from '../components/Shared/Starfield'
import useAuth from '../hooks/useAuth'

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '', color: '' }
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  if (score <= 1) return { score, label: 'Weak', color: '#FF4560' }
  if (score <= 2) return { score, label: 'Medium', color: '#FFB800' }
  return { score, label: 'Strong', color: '#00FF9C' }
}

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const strength = getPasswordStrength(form.password)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    setLoading(true); setError('')
    try {
      await register({ username: form.username, email: form.email, password: form.password })
      navigate('/lobby')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', position: 'relative', padding: 24,
    }}>
      <Starfield count={80} />
      <div style={{
        position: 'relative', zIndex: 1, width: '100%', maxWidth: 440,
        background: 'rgba(15,17,32,0.85)', backdropFilter: 'blur(16px)',
        border: '1px solid rgba(138,43,226,0.25)', borderRadius: 20, padding: '48px 40px',
        boxShadow: '0 0 40px rgba(138,43,226,0.08)',
        animation: 'scalePop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 12, filter: 'drop-shadow(0 0 12px #8A2BE2)' }}>♟</div>
          <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 24, color: '#F0F4FF', marginBottom: 8 }}>
            Create Account
          </h1>
          <p style={{ color: '#7B8DB0', fontSize: 14 }}>Join the gravity revolution</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Username */}
          <div>
            <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Username</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B' }}>👤</span>
              <input className="input" placeholder="YourUsername" value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                style={{ paddingLeft: 36, paddingRight: 36 }} />
              {form.username.length >= 3 && (
                <span style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  color: '#00FF9C', fontSize: 14,
                }}>✓</span>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Email</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B' }}>✉</span>
              <input className="input" type="email" placeholder="you@example.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ paddingLeft: 36 }} />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B' }}>🔒</span>
              <input className="input" type={showPw ? 'text' : 'password'}
                placeholder="••••••••" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{ paddingLeft: 36, paddingRight: 40 }} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#3D4A6B',
              }}>
                {showPw ? '🙈' : '👁'}
              </button>
            </div>
            {form.password && (
              <div style={{ marginTop: 8 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} style={{
                      flex: 1, height: 3, borderRadius: 2, transition: 'background 0.2s',
                      background: s <= strength.score ? strength.color : '#1E2240',
                    }} />
                  ))}
                </div>
                <p style={{ fontSize: 11, color: strength.color }}>{strength.label}</p>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B' }}>🔒</span>
              <input className="input" type="password"
                placeholder="••••••••" value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })} style={{ paddingLeft: 36 }} />
            </div>
          </div>

          {error && (
            <div style={{
              background: 'rgba(255,69,96,0.1)', border: '1px solid rgba(255,69,96,0.3)',
              borderRadius: 8, padding: '10px 14px', color: '#FF4560', fontSize: 13,
            }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-secondary"
            style={{ padding: '14px', fontFamily: 'Orbitron, sans-serif', fontSize: 14, letterSpacing: 1, marginTop: 4 }}
            disabled={loading}>
            {loading ? '⟳ Creating account...' : 'Register'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 28, color: '#7B8DB0', fontSize: 13 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#8A2BE2', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  )
}
