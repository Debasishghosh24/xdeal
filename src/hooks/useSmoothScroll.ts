import { useContext } from 'react'
import { SmoothScrollContext } from '../providers/smoothScrollContext'

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
