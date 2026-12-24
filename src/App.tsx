import { HomePage } from './pages/HomePage'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'

export default function App() {
  return (
    <SmoothScrollProvider>
      <HomePage />
    </SmoothScrollProvider>
  )
}
