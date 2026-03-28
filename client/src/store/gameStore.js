import { create } from 'zustand'
import { Chess } from 'chess.js'

const useGameStore = create((set, get) => ({
  // Game state
  roomId: null,
  chess: new Chess(),
  boardFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  playerColor: null, // 'white' | 'black'
  currentTurn: 'white',
  status: 'waiting', // 'waiting' | 'playing' | 'over'
  result: null,
  endReason: null,

  // Players
  whitePlayer: null,
  blackPlayer: null,
  whiteTime: 600,
  blackTime: 600,
  timeControl: '10+5',

  // Moves
  moves: [],
  selectedSquare: null,
  legalMoves: [],

  // Antigravity
  gravityDirection: 'down',
  antigravityCooldown: 0,
  antigravityUsed: 0,
  gravityFlipActive: false,

  // Chat
  messages: [],

  // Captured pieces
  capturedByWhite: [],
  capturedByBlack: [],

  setRoomId: (roomId) => set({ roomId }),
  setPlayerColor: (color) => set({ playerColor: color }),
  setPlayers: (white, black) => set({ whitePlayer: white, blackPlayer: black }),
  setTimeControl: (tc) => set({ timeControl: tc }),

  applyGameState: (state) => {
    const chess = new Chess(state.fen)
    set({
      chess,
      boardFen: state.fen,
      currentTurn: state.turn,
      moves: state.moves || [],
      whiteTime: state.whiteTime,
      blackTime: state.blackTime,
      gravityDirection: state.gravityDirection,
      antigravityCooldown: state.antigravityCooldown,
      capturedByWhite: state.capturedByWhite || [],
      capturedByBlack: state.capturedByBlack || [],
      status: state.status,
    })
  },

  selectSquare: (square) => {
    const { chess, selectedSquare, playerColor, currentTurn } = get()
    if (playerColor !== currentTurn) return

    const piece = chess.get(square)
    if (selectedSquare) {
      // Try to make a move
      set({ selectedSquare: null, legalMoves: [] })
      return square
    }
    if (piece && piece.color === playerColor[0]) {
      const moves = chess.moves({ square, verbose: true }).map((m) => m.to)
      set({ selectedSquare: square, legalMoves: moves })
    }
  },

  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),

  setGravityFlipActive: (v) => set({ gravityFlipActive: v }),

  setGameOver: (result, reason) => set({ status: 'over', result, endReason: reason }),

  decrementCooldown: () =>
    set((s) => ({ antigravityCooldown: Math.max(0, s.antigravityCooldown - 1) })),
}))

export default useGameStore
