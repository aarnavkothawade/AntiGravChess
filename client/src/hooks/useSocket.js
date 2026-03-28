import { useEffect, useRef, useCallback } from 'react'
import { io } from 'socket.io-client'
import useGameStore from '../store/gameStore'
import useAuthStore from '../store/authStore'

let socket = null

export function useSocket() {
  const initialized = useRef(false)
  const { applyGameState, addMessage, setGravityFlipActive, setGameOver } = useGameStore()
  const { token } = useAuthStore()

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const BACKEND_URL = window.location.hostname === 'localhost' ? 'http://localhost:3001' : '/'
    socket = io(BACKEND_URL, {
      auth: { token },
      transports: ['websocket'],
    })

    socket.on('room_joined', ({ color, roomId }) => {
      useGameStore.getState().setPlayerColor(color)
      useGameStore.getState().setRoomId(roomId)
    })

    socket.on('game_state', (state) => {
      applyGameState(state)
    })

    socket.on('gravity_flipped', (state) => {
      setGravityFlipActive(true)
      setTimeout(() => setGravityFlipActive(false), 1500)
      applyGameState(state)
    })

    socket.on('game_over', ({ result, reason }) => {
      setGameOver(result, reason)
    })

    socket.on('message_received', (msg) => {
      addMessage(msg)
    })

    socket.on('draw_offered', () => {
      addMessage({ type: 'system', text: 'Opponent offered a draw.' })
    })

    socket.on('opponent_disconnected', () => {
      addMessage({ type: 'system', text: 'Opponent disconnected. Waiting 60s...' })
    })

    return () => {
      socket?.disconnect()
      initialized.current = false
    }
  }, [])

  const joinRoom = useCallback((roomId, username, color) => {
    socket?.emit('join_room', { roomId, username, color })
  }, [])

  const makeMove = useCallback((from, to, promotion = 'q') => {
    socket?.emit('make_move', { from, to, promotion })
  }, [])

  const activateAntigravity = useCallback(() => {
    socket?.emit('activate_antigravity')
  }, [])

  const offerDraw = useCallback(() => {
    socket?.emit('offer_draw')
  }, [])

  const resign = useCallback(() => {
    socket?.emit('resign')
  }, [])

  const sendMessage = useCallback((text) => {
    socket?.emit('send_message', { text })
  }, [])

  return { socket, joinRoom, makeMove, activateAntigravity, offerDraw, resign, sendMessage }
}

export default useSocket
