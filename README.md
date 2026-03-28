# ♟ AntiGrav Chess

A real-time multiplayer chess web app where **gravity can be flipped mid-game**, sending pieces sliding across the board in new directions.

[![Tech Stack](https://img.shields.io/badge/stack-React%20%2B%20Node.js%20%2B%20Socket.io-00BFFF)](#)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker Desktop (for PostgreSQL + Redis)

### 1. Clone & Install

```bash
# Install client deps
cd client && npm install

# Install server deps
cd ../server && npm install
```

### 2. Start Databases

```bash
# From project root — starts PostgreSQL + Redis
docker-compose up -d
```

### 3. Set Up Database

```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
```

### 4. Start Servers

```bash
# Terminal 1 — Backend (port 3001)
cd server && npm run dev

# Terminal 2 — Frontend (port 5173)
cd client && npm run dev
```

Open **http://localhost:5173**

---

## ⚙️ Environment Variables

### `server/.env`

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/antigravity_chess` | PostgreSQL connection string |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string |
| `JWT_SECRET` | `change_this_in_production` | JWT signing secret — **change in production** |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin |
| `PORT` | `3001` | Server port |

---

## 🎮 Antigravity Rules

| Rule | Value |
|---|---|
| Cooldown | 5 turns between activations |
| Anchored pieces | King, Pawns (don't move) |
| Fall-off board | Piece permanently removed |
| Capture on landing | Yes — captures enemy in path |
| Who activates | Active player only |

---

## 📁 Project Structure

```
antigravity-chess/
├── client/src/
│   ├── pages/           # Landing, Lobby, Game, Leaderboard, Profile, Login, Register
│   ├── components/
│   │   ├── Board/       # ChessBoard SVG component
│   │   ├── Game/        # HUD, Chat, MoveHistory, AntigravityButton, GravityFlipOverlay, GameOver
│   │   └── Shared/      # Navbar, Starfield
│   ├── store/           # Zustand slices (auth, game, lobby)
│   ├── hooks/           # useSocket, useAuth
│   └── utils/           # gravityEngine.js
└── server/src/
    ├── routes/          # auth.js, users.js, games.js
    ├── socket/          # Socket.io event handlers
    ├── game/            # gravityEngine.js (authoritative)
    └── prisma/schema.prisma
```

---

## 🔌 WebSocket Events

| Event | Direction | Description |
|---|---|---|
| `join_room` | C→S | Join a game room |
| `make_move` | C→S | Submit a chess move |
| `activate_antigravity` | C→S | Trigger gravity flip |
| `offer_draw` | C→S | Offer a draw |
| `resign` | C→S | Forfeit the game |
| `send_message` | C→S | Chat message |
| `game_state` | S→C | Full state broadcast |
| `gravity_flipped` | S→C | New positions after flip |
| `game_over` | S→C | Result broadcast |
| `draw_offered` | S→C | Notify draw offer |
| `message_received` | S→C | Incoming chat |
| `opponent_disconnected` | S→C | 60s reconnect timer |
