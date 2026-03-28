const { Chess } = require('chess.js')
const { v4: uuidv4 } = require('uuid')
const { parseBoard, applyAntigravity, boardToFenPosition } = require('../game/gravityEngine')

// In-memory room store (swap for Redis in production)
const rooms = new Map()
const COOLDOWN_TURNS = 5

function createRoomState(settings = {}) {
  return {
    id: uuidv4(),
    chess: new Chess(),
    gravityDirection: 'down',
    antigravityUsedByWhite: 0,
    antigravityUsedByBlack: 0,
    cooldownRemaining: 0,
    turnCount: 0,
    players: { white: null, black: null },
    spectators: [],
    status: 'waiting',
    messages: [],
    moves: [],
    settings: {
      timeControl: settings.timeControl || '10+5',
      enableAntigravity: settings.enableAntigravity !== false,
      anchorKingsPawns: true,
      cooldownTurns: settings.cooldownTurns || COOLDOWN_TURNS,
    },
    timers: { white: 600, black: 600 },
    drawOfferBy: null,
  }
}

function getPublicState(room) {
  const chess = room.chess
  return {
    fen: chess.fen(),
    turn: chess.turn() === 'w' ? 'white' : 'black',
    moves: room.moves,
    whiteTime: room.timers.white,
    blackTime: room.timers.black,
    gravityDirection: room.gravityDirection,
    antigravityCooldown: room.cooldownRemaining,
    capturedByWhite: [],
    capturedByBlack: [],
    status: room.status,
  }
}

function registerSocketHandlers(io) {
  io.on('connection', (socket) => {
    console.log(`[socket] connected: ${socket.id}`)

    socket.on('join_room', ({ roomId, username, color }) => {
      if (!rooms.has(roomId)) {
        rooms.set(roomId, createRoomState())
      }
      const room = rooms.get(roomId)

      // Assign color
      if (!room.players.white) {
        room.players.white = { socketId: socket.id, username }
        socket.data.color = 'white'
        socket.data.roomId = roomId
      } else if (!room.players.black) {
        room.players.black = { socketId: socket.id, username }
        socket.data.color = 'black'
        socket.data.roomId = roomId
        room.status = 'playing'
      }

      socket.join(roomId)
      socket.emit('room_joined', { color: socket.data.color, roomId })
      io.to(roomId).emit('game_state', getPublicState(room))
      console.log(`[room:${roomId}] ${username} joined as ${socket.data.color}`)
    })

    socket.on('make_move', ({ from, to, promotion }) => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room || (room.status !== 'playing' && room.status !== 'waiting')) return

      const currentTurn = room.chess.turn() === 'w' ? 'white' : 'black'
      if (socket.data.color !== currentTurn) return

      try {
        const move = room.chess.move({ from, to, promotion: promotion || 'q' })
        if (!move) return

        room.moves.push({ notation: move.san, isGravityFlip: false, moveNumber: room.moves.length + 1 })
        room.turnCount++
        if (room.cooldownRemaining > 0) room.cooldownRemaining--

        // Check game over
        const state = getPublicState(room)
        if (room.chess.isGameOver()) {
          room.status = 'over'
          let result = 'draw'
          if (room.chess.isCheckmate()) result = currentTurn === 'white' ? 'white_wins' : 'black_wins'
          io.to(roomId).emit('game_state', { ...state, status: 'over' })
          io.to(roomId).emit('game_over', { result, reason: room.chess.isCheckmate() ? 'checkmate' : 'draw' })
        } else {
          io.to(roomId).emit('game_state', state)
        }
      } catch (e) {
        // Invalid move — silently ignore
      }
    })

    socket.on('activate_antigravity', () => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room || (room.status !== 'playing' && room.status !== 'waiting')) return
      if (!room.settings.enableAntigravity) return

      const currentTurn = room.chess.turn() === 'w' ? 'white' : 'black'
      if (socket.data.color !== currentTurn) return
      if (room.cooldownRemaining > 0) return

      // Apply gravity
      const board = parseBoard(room.chess)
      const { newBoard, removedPieces, newDirection } = applyAntigravity(board, room.gravityDirection)
      const newPosition = boardToFenPosition(newBoard)

      // Rebuild FEN preserving turn, castling etc.
      const fenParts = room.chess.fen().split(' ')
      fenParts[0] = newPosition
      const newFen = fenParts.join(' ')

      try {
        room.chess.load(newFen)
      } catch (e) {
        console.error('FEN load error after gravity:', e.message)
        return
      }

      room.gravityDirection = newDirection
      room.cooldownRemaining = room.settings.cooldownTurns
      room.moves.push({ notation: '⚡FLIP', isGravityFlip: true, moveNumber: room.moves.length + 1 })

      io.to(roomId).emit('gravity_flipped', getPublicState(room))
    })

    socket.on('offer_draw', () => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room) return
      room.drawOfferBy = socket.data.color
      socket.to(roomId).emit('draw_offered', { by: socket.data.color })
    })

    socket.on('resign', () => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room || room.status !== 'playing') return
      room.status = 'over'
      const winner = socket.data.color === 'white' ? 'black_wins' : 'white_wins'
      io.to(roomId).emit('game_over', { result: winner, reason: 'resignation' })
    })

    socket.on('send_message', ({ text }) => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room) return
      const msg = {
        username: socket.data.color === 'white' ? room.players.white?.username : room.players.black?.username,
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      room.messages.push(msg)
      io.to(roomId).emit('message_received', msg)
    })

    socket.on('disconnect', () => {
      const roomId = socket.data.roomId
      const room = rooms.get(roomId)
      if (!room) return
      socket.to(roomId).emit('opponent_disconnected')
      // 60s reconnect timer
      setTimeout(() => {
        if (room.status !== 'playing') return
        io.to(roomId).emit('game_over', { result: socket.data.color === 'white' ? 'black_wins' : 'white_wins', reason: 'abandonment' })
      }, 60000)
    })
  })
}

module.exports = { registerSocketHandlers }
