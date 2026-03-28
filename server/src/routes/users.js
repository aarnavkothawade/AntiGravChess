const express = require('express')
const { PrismaClient } = require('@prisma/client')
const router = express.Router()
const prisma = new PrismaClient()

router.get('/leaderboard', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { elo: 'desc' },
      take: 100,
      select: { id: true, username: true, elo: true, wins: true, losses: true, draws: true, gravityFlips: true, gamesPlayed: true },
    })
    res.json(users)
  } catch (e) { res.status(500).json({ error: 'Server error' }) }
})

router.get('/:username', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: req.params.username },
      select: { id: true, username: true, elo: true, wins: true, losses: true, draws: true, gravityFlips: true, gamesPlayed: true, createdAt: true },
    })
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json(user)
  } catch (e) { res.status(500).json({ error: 'Server error' }) }
})

module.exports = router
