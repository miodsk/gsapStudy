import { create } from 'zustand'

export type LabId = 'pixi' | 'gsap' | 'motion'

type VisitCounts = Record<LabId, number>

interface LabState {
  lastVisited: LabId | null
  visitCounts: VisitCounts
  registerVisit: (lab: LabId) => void
}

const activatedLabs = new Set<LabId>()

const initialCounts: VisitCounts = {
  pixi: 0,
  gsap: 0,
  motion: 0,
}

export const useLabStore = create<LabState>()((set) => ({
  lastVisited: null,
  visitCounts: initialCounts,
  registerVisit: (lab) => {
    set((state) => {
      if (activatedLabs.has(lab)) {
        return { lastVisited: lab }
      }

      activatedLabs.add(lab)

      return {
        lastVisited: lab,
        visitCounts: {
          ...state.visitCounts,
          [lab]: state.visitCounts[lab] + 1,
        },
      }
    })
  },
}))
