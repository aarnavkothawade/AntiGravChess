const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')

const router = express.Router()
const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || 'antigravity_secret_dev'

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body
    if (!username || !email || !password) return res.status(400).json({ error: 'All fields required' })

    const exists = await prisma.user.findFirst({ where: { OR: [{ email }, { username }] } })
    if (exists) return res.status(409).json({ error: 'Username or email already taken' })

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { username, email, passwordHash } })
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })

    res.json({ user: { id: user.id, username: user.username, elo: user.elo }, token })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return res.status(401).json({ error: 'Invalid email or password' })

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' })

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ user: { id: user.id, username: user.username, elo: user.elo }, token })
  } catch (e) {
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router
