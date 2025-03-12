import { create } from "zustand"
import { persist } from "zustand/middleware"

interface UserProfile {
  id: string
  email: string
  name?: string
  interests?: string[]
}

interface UserStore {
  user: UserProfile | null
  setUser: (user: UserProfile | null) => void
  updateProfile: (updates: Partial<UserProfile>) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    {
      name: "user-storage",
    }
  )
)
