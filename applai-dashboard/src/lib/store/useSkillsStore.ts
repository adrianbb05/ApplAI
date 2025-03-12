import { create } from 'zustand'

interface Skill {
  id: string
  name: string
}

interface SkillsStore {
  selectedSkills: Skill[]
  addSkill: (skill: Skill) => void
  removeSkill: (id: string) => void
  clearSkills: () => void
}

export const useSkillsStore = create<SkillsStore>((set) => ({
  selectedSkills: [],
  addSkill: (skill) =>
    set((state) => ({
      selectedSkills: [...state.selectedSkills, skill],
    })),
  removeSkill: (id) =>
    set((state) => ({
      selectedSkills: state.selectedSkills.filter((s) => s.id !== id),
    })),
  clearSkills: () => set({ selectedSkills: [] }),
}))