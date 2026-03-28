import { create } from 'zustand'

const useLobbyStore = create((set) => ({
  roomCode: null,
  matchmakingStatus: 'idle', // 'idle' | 'searching' | 'found'
  publicRooms: [],
  settings: {
    username: '',
    timeControl: '10+5',
    enableAntigravity: true,
    allowSpectators: true,
    anchorKingsPawns: true,
    cooldownTurns: 5,
  },

  setRoomCode: (code) => set({ roomCode: code }),
  setMatchmakingStatus: (status) => set({ matchmakingStatus: status }),
  setPublicRooms: (rooms) => set({ publicRooms: rooms }),
  updateSettings: (settings) =>
    set((s) => ({ settings: { ...s.settings, ...settings } })),
}))

export default useLobbyStore
