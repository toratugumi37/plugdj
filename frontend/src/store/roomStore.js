import { create } from 'zustand'

const useRoomStore = create((set) => ({
  currentRoom: null,
  djQueue: [],
  currentTrack: null,
  wootCount: 0,
  mehCount: 0,
  messages: [],

  setRoom: (room) => set({ currentRoom: room }),
  setDjQueue: (djQueue) => set({ djQueue }),
  setCurrentTrack: (track) => set({ currentTrack: track }),
  setVoteCounts: (wootCount, mehCount) => set({ wootCount, mehCount }),
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages.slice(-199), message] })),
  resetRoom: () =>
    set({ currentRoom: null, djQueue: [], currentTrack: null, wootCount: 0, mehCount: 0, messages: [] }),
}))

export default useRoomStore
