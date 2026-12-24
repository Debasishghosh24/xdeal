import { createContext } from 'react'

export interface SmoothScrollContextValue {
  scrollTo: (sectionId: string) => void
  programmaticTarget: string | null
  clearProgrammaticTarget: () => void
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  programmaticTarget: null,
  clearProgrammaticTarget: () => {},
})
