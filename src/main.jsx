import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLoadingScreen from './components/layout/AppLoadingScreen'

// The first chunk is only React and the loading screen, so it paints right away; the rest of the app loads behind it
const App = lazy(() => import('./App'))

createRoot(document.getElementById('root')).render(
  <Suspense fallback={<AppLoadingScreen />}>
    <App />
  </Suspense>
)
