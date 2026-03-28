const express = require('express')
const { PrismaClient } = require('@prisma/client')
const router = express.Router()
const prisma = new PrismaClient()

router.get('/:id', async (req, res) => {
  try {
    const game = await prisma.game.findUnique({
      where: { id: req.params.id },
      include: { participants: { include: { user: { select: { username: true, elo: true } } } }, moves: true },
    })
    if (!game) return res.status(404).json({ error: 'Game not found' })
    res.json(game)
  } catch (e) { res.status(500).json({ error: 'Server error' }) }
})

module.exports = router
