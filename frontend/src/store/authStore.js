import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      username: null,
      setTokens: (accessToken, refreshToken, username) =>
        set({ accessToken, refreshToken, username }),
      logout: () => set({ accessToken: null, refreshToken: null, username: null }),
    }),
    { name: 'plugdj-auth' }
  )
)

export default useAuthStore
