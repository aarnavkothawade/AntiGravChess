/**
 * AntiGravity Engine (client-side mirror — server is authoritative)
 * Used for optimistic animations only.
 */

const ANCHORED = ['k', 'p', 'K', 'P']

/**
 * Parse FEN board into a 2D array.
 * Returns board[rank][file] where rank 0 = rank 1, file 0 = a
 */
export function fenToBoard(fen) {
  const [position] = fen.split(' ')
  const ranks = position.split('/')
  const board = []
  for (let r = 7; r >= 0; r--) {
    const rank = []
    for (const ch of ranks[7 - r]) {
      if (isNaN(parseInt(ch))) {
        rank.push(ch)
      } else {
        for (let i = 0; i < parseInt(ch); i++) rank.push(null)
      }
    }
    board[r] = rank
  }
  return board
}

/**
 * Apply gravity to board state and return new positions + animations.
 * @param {Array} board  - 2D board[rank][file]
 * @param {'up'|'down'} direction - current gravity direction
 * @returns {{ newBoard, animations: [{piece, from, to, captured}] }}
 */
export function applyGravity(board, direction) {
  const newBoard = board.map((r) => [...r])
  const animations = []

  for (let file = 0; file < 8; file++) {
    const step = direction === 'down' ? -1 : 1
    const start = direction === 'down' ? 0 : 7

    for (let r = start; r >= 0 && r <= 7; r += direction === 'down' ? 1 : -1) {
      const piece = newBoard[r][file]
      if (!piece || ANCHORED.includes(piece)) continue

      // Find furthest open square in gravity direction
      let target = r
      let captured = null
      let tr = r + step

      while (tr >= 0 && tr <= 7) {
        const sq = newBoard[tr][file]
        if (!sq) {
          target = tr
          tr += step
        } else {
          // Enemy piece → capture
          const isEnemy =
            (piece === piece.toUpperCase() && sq === sq.toLowerCase()) ||
            (piece === piece.toLowerCase() && sq === sq.toUpperCase())
          if (isEnemy) {
            target = tr
            captured = sq
          }
          break
        }
      }

      if (target === r) continue // Didn't move

      animations.push({ piece, from: { rank: r, file }, to: { rank: target, file }, captured })

      newBoard[target][file] = piece
      newBoard[r][file] = null
    }
  }

  return { newBoard, animations }
}

/**
 * Convert column index to file letter.
 */
export function fileToLetter(file) {
  return String.fromCharCode(97 + file)
}

/**
 * Convert board coordinates to algebraic notation.
 */
export function coordToAlg(rank, file) {
  return `${fileToLetter(file)}${rank + 1}`
}
