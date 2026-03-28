import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Starfield from '../components/Shared/Starfield'
import useAuth from '../hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form)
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
        border: '1px solid rgba(0,191,255,0.25)', borderRadius: 20, padding: '48px 40px',
        boxShadow: '0 0 40px rgba(0,191,255,0.08)',
        animation: 'scalePop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 12, filter: 'drop-shadow(0 0 12px #00BFFF)' }}>♟</div>
          <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 24, color: '#F0F4FF', marginBottom: 8 }}>
            Welcome Back
          </h1>
          <p style={{ color: '#7B8DB0', fontSize: 14 }}>Sign in to continue your game</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <InputField label="Email" type="email" placeholder="you@example.com" icon="✉"
            value={form.email} onChange={(v) => setForm({ ...form, email: v })} />

          <div>
            <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B', fontSize: 15 }}>🔒</span>
              <input className="input" type={showPw ? 'text' : 'password'}
                placeholder="••••••••" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{ paddingLeft: 36, paddingRight: 40 }} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: '#3D4A6B', fontSize: 14,
              }}>
                {showPw ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#7B8DB0', fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: '#00BFFF' }} />
              Remember me
            </label>
            <a href="#" style={{ fontSize: 13, color: '#00BFFF', textDecoration: 'none' }}>Forgot password?</a>
          </div>

          {error && (
            <div style={{
              background: 'rgba(255,69,96,0.1)', border: '1px solid rgba(255,69,96,0.3)',
              borderRadius: 8, padding: '10px 14px', color: '#FF4560', fontSize: 13,
            }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary"
            style={{ padding: '14px', fontFamily: 'Orbitron, sans-serif', fontSize: 14, letterSpacing: 1, marginTop: 4 }}
            disabled={loading}>
            {loading ? '⟳ Signing in...' : 'Login'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: '#1E2240' }} />
            <span style={{ color: '#3D4A6B', fontSize: 12 }}>OR</span>
            <div style={{ flex: 1, height: 1, background: '#1E2240' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <OAuthBtn icon="G" label="Continue with Google" />
            <OAuthBtn icon="⌥" label="Continue with GitHub" />
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: 28, color: '#7B8DB0', fontSize: 13 }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#00BFFF', textDecoration: 'none', fontWeight: 600 }}>Register</Link>
        </p>
      </div>
    </div>
  )
}

function InputField({ label, type, placeholder, icon, value, onChange }) {
  return (
    <div>
      <label style={{ display: 'block', color: '#7B8DB0', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#3D4A6B', fontSize: 15 }}>{icon}</span>
        <input className="input" type={type} placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value)} style={{ paddingLeft: 36 }} />
      </div>
    </div>
  )
}

function OAuthBtn({ icon, label }) {
  return (
    <button className="btn btn-ghost" style={{ width: '100%', padding: '11px', fontSize: 13 }}>
      <span style={{ marginRight: 8, fontWeight: 700 }}>{icon}</span>
      {label}
    </button>
  )
}
