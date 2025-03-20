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

export interface UserProfile {
  information?: PersonalInfo
  skills?: string[]
  interests?: string[]
}

interface UserStore {
  user: UserProfile | null
  setUser: (user: UserProfile | null) => void
  deleteUser: (user: UserProfile) => void
  updateProfile: (updates: Partial<UserProfile>) => void
  addSkill: (skill: string) => void
  removeSkill: (skill: string) => void
  addInterest: (interest: string) => void
  removeInterest: (interest: string) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      deleteUser: () => set({ user: null }),
      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      addSkill: (skill) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                skills: [...(state.user.skills || []), skill],
              }
            : null,
        })),
      removeSkill: (skill) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                skills: (state.user.skills || []).filter((s) => s !== skill),
              }
            : null,
        })),
      addInterest: (interest) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                interests: [...(state.user.interests || []), interest],
              }
            : null,
        })),
      removeInterest: (interest) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                interests: (state.user.interests || []).filter(
                  (i) => i !== interest
                ),
              }
            : null,
        })),
    }),
    {
      name: "user-storage",
    }
  )
)
