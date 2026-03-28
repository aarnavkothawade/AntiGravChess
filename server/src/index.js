require('dotenv').config()
const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const authRouter = require('./routes/auth')
const usersRouter = require('./routes/users')
const gamesRouter = require('./routes/games')
const { registerSocketHandlers } = require('./socket')

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET', 'POST'] },
})

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)
app.use('/api/games', gamesRouter)

app.get('/api/health', (req, res) => res.json({ status: 'ok', ts: Date.now() }))

registerSocketHandlers(io)

const PORT = process.env.PORT || 3001
server.listen(PORT, () => {
  console.log(`🚀 AntiGrav Chess server running on :${PORT}`)
})
