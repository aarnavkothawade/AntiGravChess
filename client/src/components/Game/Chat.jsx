import React, { useState, useRef, useEffect } from 'react'

export default function Chat({ messages = [], onSend, myUsername }) {
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend?.(trimmed)
    setText('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{
        padding: '14px 16px', borderBottom: '1px solid #1E2240',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 12, fontWeight: 700, color: '#F0F4FF', letterSpacing: 1 }}>
          CHAT
        </h3>
        <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00FF9C', boxShadow: '0 0 6px #00FF9C' }} />
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00FF9C', boxShadow: '0 0 6px #00FF9C' }} />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {messages.length === 0 && (
          <p style={{ color: '#3D4A6B', fontSize: 12, textAlign: 'center', fontStyle: 'italic', marginTop: 20 }}>
            Chat starts when game begins
          </p>
        )}
        {messages.map((msg, i) => {
          if (msg.type === 'system') {
            return (
              <div key={i} style={{ textAlign: 'center', color: '#3D4A6B', fontSize: 11, fontStyle: 'italic', padding: '2px 0' }}>
                {msg.text}
              </div>
            )
          }
          const isMe = msg.username === myUsername
          return (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column',
              alignItems: isMe ? 'flex-end' : 'flex-start',
            }}>
              {!isMe && (
                <span style={{ fontSize: 10, color: '#7B8DB0', marginBottom: 2, paddingLeft: 2 }}>
                  {msg.username}
                </span>
              )}
              <div style={{
                maxWidth: '80%', padding: '8px 12px', borderRadius: isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                background: isMe ? 'rgba(0,191,255,0.15)' : 'rgba(138,43,226,0.15)',
                border: `1px solid ${isMe ? 'rgba(0,191,255,0.25)' : 'rgba(138,43,226,0.25)'}`,
                color: '#F0F4FF', fontSize: 13, lineHeight: 1.5, wordBreak: 'break-word',
              }}>
                {msg.text}
              </div>
              <span style={{ fontSize: 10, color: '#3D4A6B', marginTop: 2, paddingRight: isMe ? 2 : 0, paddingLeft: isMe ? 0 : 2 }}>
                {msg.time || ''}
              </span>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <div style={{ padding: '10px 12px', borderTop: '1px solid #1E2240', display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          className="input"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
        />
        <button
          onClick={handleSend}
          style={{
            width: 36, height: 36, borderRadius: 8,
            background: text.trim() ? '#00BFFF' : '#1E2240',
            border: 'none', cursor: text.trim() ? 'pointer' : 'default',
            fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s',
          }}
        >
          ➤
        </button>
      </div>
    </div>
  )
}
