import { create } from "zustand"
import { persist } from "zustand/middleware"

interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  zipCode: string
  city: string
  country: string
}

interface UserProfile {
  id: string
  information?: PersonalInfo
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
