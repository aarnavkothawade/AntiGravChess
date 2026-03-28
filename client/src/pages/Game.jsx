import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ChessBoard from '../components/Board/ChessBoard'
import PlayerHUD from '../components/Game/PlayerHUD'
import AntigravityButton from '../components/Game/AntigravityButton'
import MoveHistory from '../components/Game/MoveHistory'
import Chat from '../components/Game/Chat'
import GravityFlipOverlay from '../components/Game/GravityFlipOverlay'
import GameOver from '../components/Game/GameOver'
import useGameStore from '../store/gameStore'
import useAuthStore from '../store/authStore'
import useSocket from '../hooks/useSocket'

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export default function Game() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const {
    boardFen, currentTurn, playerColor, whitePlayer, blackPlayer,
    whiteTime, blackTime, moves, messages, gravityDirection,
    antigravityCooldown, gravityFlipActive, status, result, endReason,
    selectedSquare, legalMoves, selectSquare, addMessage,
    capturedByWhite, capturedByBlack,
  } = useGameStore()

  const { joinRoom, makeMove, activateAntigravity, offerDraw, resign, sendMessage } = useSocket()
  const [showResignConfirm, setShowResignConfirm] = useState(false)
  const [boardShake, setBoardShake] = useState(false)

  // Join room on mount
  useEffect(() => {
    if (roomId) {
      joinRoom(roomId, user?.username || 'Guest', 'white')
    }
  }, [roomId])

  // Board shake on gravity flip
  useEffect(() => {
    if (gravityFlipActive) {
      setBoardShake(true)
      setTimeout(() => setBoardShake(false), 700)
    }
  }, [gravityFlipActive])

  const handleSquareClick = useCallback((sq) => {
    const prevSelected = selectedSquare
    const legal = legalMoves
    selectSquare(sq)
    if (prevSelected && legal.includes(sq)) {
      makeMove(prevSelected, sq)
    }
  }, [selectedSquare, legalMoves, selectSquare, makeMove])

  const handleGravityFlip = () => {
    activateAntigravity()
  }

  const handleExportPgn = () => {
    const pgn = moves.map((m, i) =>
      i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ${m.notation}` : m.notation
    ).join(' ')
    const blob = new Blob([pgn], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = `antigravity_${roomId}.pgn`; a.click()
  }

  const isMyTurn = playerColor === currentTurn
  const opponent = playerColor === 'white' ? blackPlayer : whitePlayer
  const iAmWhite = playerColor === 'white'

  return (
    <div style={{
      height: '100vh', overflow: 'hidden', background: '#07080F',
      display: 'flex', flexDirection: 'column',
      backgroundImage: 'linear-gradient(rgba(30,34,64,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(30,34,64,0.03) 1px, transparent 1px)',
      backgroundSize: '48px 48px',
    }}>
      {/* Game Over */}
      {status === 'over' && (
        <GameOver
          result={result}
          endReason={endReason}
          eloChange={18}
          stats={{ moves: moves.length, flips: 3, time: '7:42', accuracy: '89%' }}
          onRematch={() => navigate('/lobby')}
        />
      )}

      {/* Resign confirm modal */}
      {showResignConfirm && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(7,8,15,0.75)', backdropFilter: 'blur(6px)',
        }}>
          <div style={{
            background: 'rgba(15,17,32,0.97)', border: '1px solid rgba(255,69,96,0.3)',
            borderRadius: 20, padding: '36px 40px', maxWidth: 360, textAlign: 'center',
            animation: 'scalePop 0.3s ease forwards',
          }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🏳</div>
            <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, color: '#F0F4FF', marginBottom: 10 }}>
              Resign?
            </h3>
            <p style={{ color: '#7B8DB0', fontSize: 14, marginBottom: 28 }}>
              Are you sure you want to resign this game?
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setShowResignConfirm(false)}>Cancel</button>
              <button className="btn btn-danger" style={{ flex: 1, background: '#FF4560', color: '#fff' }}
                onClick={() => { resign(); setShowResignConfirm(false) }}>
                Yes, Resign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main 3-column layout */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '240px 1fr 240px', overflow: 'hidden' }}>
        {/* LEFT COLUMN */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 0,
          background: 'rgba(15,17,32,0.95)', borderRight: '1px solid #1E2240',
          overflow: 'hidden',
        }}>
          {/* Opponent HUD */}
          <div style={{ padding: '12px 12px 6px' }}>
            <PlayerHUD
              player={opponent}
              color={iAmWhite ? 'black' : 'white'}
              timeLeft={iAmWhite ? blackTime : whiteTime}
              isActive={currentTurn !== playerColor}
              capturedPieces={iAmWhite ? capturedByBlack : capturedByWhite}
            />
          </div>

          {/* Move History */}
          <div style={{ flex: 1, overflow: 'hidden', borderTop: '1px solid #1E2240', borderBottom: '1px solid #1E2240' }}>
            <MoveHistory moves={moves} onExportPgn={handleExportPgn} />
          </div>

          {/* My HUD */}
          <div style={{ padding: '6px 12px 12px' }}>
            <PlayerHUD
              player={{ username: user?.username, elo: user?.elo }}
              color={playerColor || 'white'}
              timeLeft={iAmWhite ? whiteTime : blackTime}
              isActive={isMyTurn}
              capturedPieces={iAmWhite ? capturedByWhite : capturedByBlack}
            />
          </div>
        </div>

        {/* CENTER COLUMN — Board */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden', padding: 20,
        }}>
          <div
            className={boardShake ? 'board-shake' : ''}
            style={{
              position: 'relative',
              animation: boardShake ? 'board-shake 0.6s ease-in-out' : 'none',
            }}
          >
            <ChessBoard
              fen={boardFen || INITIAL_FEN}
              flipped={playerColor === 'black'}
              selectedSquare={selectedSquare}
              legalMoves={legalMoves}
              gravityDirection={gravityDirection}
              onSquareClick={handleSquareClick}
            />
            <GravityFlipOverlay active={gravityFlipActive} />
          </div>

          {/* Room info */}
          <div style={{
            position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
            color: '#3D4A6B', letterSpacing: 2,
          }}>
            ROOM: {roomId}
          </div>

          {/* Gravity direction label */}
          <div style={{
            position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(15,17,32,0.7)', border: '1px solid #1E2240',
            borderRadius: 8, padding: '4px 12px',
          }}>
            <span style={{ color: '#00BFFF', fontSize: 12 }}>
              {gravityDirection === 'down' ? '▼' : '▲'}
            </span>
            <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 9, color: '#7B8DB0', letterSpacing: 1 }}>
              GRAVITY {gravityDirection.toUpperCase()}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          background: 'rgba(15,17,32,0.95)', borderLeft: '1px solid #1E2240',
          overflow: 'hidden',
        }}>
          {/* Chat */}
          <div style={{ flex: 1, overflow: 'hidden', borderBottom: '1px solid #1E2240' }}>
            <Chat
              messages={messages}
              myUsername={user?.username}
              onSend={sendMessage}
            />
          </div>

          {/* Action panel */}
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
            {/* Antigravity button */}
            <AntigravityButton
              cooldown={antigravityCooldown}
              maxCooldown={5}
              onActivate={handleGravityFlip}
              disabled={!isMyTurn}
            />

            {/* Game action buttons */}
            <div style={{ display: 'flex', gap: 8, width: '100%' }}>
              <button
                className="btn btn-ghost"
                style={{ flex: 1, fontSize: 11, padding: '9px 4px', flexDirection: 'column', gap: 2 }}
                onClick={offerDraw}
              >
                🤝<br />Draw
              </button>
              <button
                className="btn btn-danger"
                style={{ flex: 1, fontSize: 11, padding: '9px 4px', flexDirection: 'column', gap: 2 }}
                onClick={() => setShowResignConfirm(true)}
              >
                🏳<br />Resign
              </button>
            </div>

            {/* Navigation */}
            <button
              className="btn btn-ghost"
              style={{ width: '100%', fontSize: 12, padding: '8px' }}
              onClick={() => navigate('/lobby')}
            >
              ← Back to Lobby
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
