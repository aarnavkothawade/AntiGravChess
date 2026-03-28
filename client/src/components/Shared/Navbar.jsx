import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { to: '/lobby', label: 'Play' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(7,8,15,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid #1E2240',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22, filter: 'drop-shadow(0 0 8px #00BFFF)' }}>♟</span>
          <span style={{
            fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 18,
            background: 'linear-gradient(135deg, #00BFFF, #8A2BE2)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            AntiGrav
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} style={{
              padding: '8px 16px', borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 500, fontSize: 14,
              color: location.pathname === l.to ? '#00BFFF' : '#7B8DB0',
              background: location.pathname === l.to ? 'rgba(0,191,255,0.08)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              {l.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <>
              <Link to={`/profile/${user?.username}`} style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px',
                borderRadius: 8, textDecoration: 'none', color: '#F0F4FF',
                background: 'rgba(255,255,255,0.05)', border: '1px solid #1E2240',
                fontWeight: 500, fontSize: 14,
              }}>
                <span style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#00BFFF,#8A2BE2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: '#07080F',
                }}>
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </span>
                {user?.username}
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost" style={{ fontSize: 13, padding: '6px 14px' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ fontSize: 13, padding: '6px 14px', textDecoration: 'none' }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: 13, padding: '6px 14px', textDecoration: 'none' }}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
