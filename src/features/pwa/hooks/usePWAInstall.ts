import { useContext } from 'react'
import { PWAInstallContext } from '../context/pwaInstallContext'

export function usePWAInstall() {
  return useContext(PWAInstallContext)
}
