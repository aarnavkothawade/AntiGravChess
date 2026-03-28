/**
 * Server-side AntiGravity engine (authoritative)
 */

const ANCHORED = new Set(['k', 'p', 'K', 'P'])

/**
 * Parse a chess.js board array into a flat 8×8 grid
 * board[rank 0-7][file 0-7] = piece or null
 */
function parseBoard(chessInstance) {
  const raw = chessInstance.board()
  // raw: array of 8 arrays (rank 8→1), each with 8 items {type, color} or null
  // We reindex so board[0] = rank 1, board[7] = rank 8
  const board = []
  for (let r = 0; r < 8; r++) {
    board[r] = []
    for (let f = 0; f < 8; f++) {
      const piece = raw[7 - r][f]
      board[r][f] = piece ? (piece.color === 'w' ? piece.type.toUpperCase() : piece.type) : null
    }
  }
  return board
}

/**
 * Apply gravity to the board.
 * @param {Array} board - 8×8, board[rank][file], rank=0 is rank 1
 * @param {'down'|'up'} direction - current gravity
 * @returns {{ newBoard, removedPieces: string[], newDirection: 'down'|'up' }}
 */
function applyAntigravity(board, direction) {
  const newBoard = board.map((r) => [...r])
  const removedPieces = []

  const step = direction === 'down' ? -1 : 1
  const start = direction === 'down' ? 0 : 7

  for (let file = 0; file < 8; file++) {
    const rankRange = direction === 'down'
      ? Array.from({ length: 8 }, (_, i) => i)         // 0..7, process low→high
      : Array.from({ length: 8 }, (_, i) => 7 - i)     // 7..0, process high→low

    for (const r of rankRange) {
      const piece = newBoard[r][file]
      if (!piece || ANCHORED.has(piece)) continue

      // Find destination
      let target = r
      let captured = null
      let tr = r + step

      while (tr >= 0 && tr <= 7) {
        const sq = newBoard[tr][file]
        if (!sq) {
          target = tr
          tr += step
        } else {
          const isEnemy =
            (piece === piece.toUpperCase() && sq !== sq.toUpperCase()) ||
            (piece !== piece.toUpperCase() && sq === sq.toUpperCase())
          if (isEnemy) { target = tr; captured = sq }
          break
        }
      }

      // Fall off board
      if (target < 0 || target > 7) {
        removedPieces.push(piece)
        newBoard[r][file] = null
        continue
      }

      if (target !== r) {
        newBoard[target][file] = piece
        newBoard[r][file] = null
      }
    }
  }

  return { newBoard, removedPieces, newDirection: direction === 'down' ? 'up' : 'down' }
}

/**
 * Convert the board array back into a FEN position string
 */
function boardToFenPosition(board) {
  let fen = ''
  for (let r = 7; r >= 0; r--) {
    let empty = 0
    for (let f = 0; f < 8; f++) {
      const p = board[r][f]
      if (!p) { empty++ }
      else {
        if (empty) { fen += empty; empty = 0 }
        fen += p
      }
    }
    if (empty) fen += empty
    if (r > 0) fen += '/'
  }
  return fen
}

module.exports = { parseBoard, applyAntigravity, boardToFenPosition }
