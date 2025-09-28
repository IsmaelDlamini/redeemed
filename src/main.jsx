import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactGA from 'react-ga4'

// Initialize ReactGA once at app entry. Use Vite env var VITE_GA_ID to configure.
try {
  const gaId = import.meta.env.VITE_GA_ID || 'G-49V86KSKE9';
  if (typeof window !== 'undefined' && gaId) {
    ReactGA.initialize(gaId);
  }
} catch (e) {
  // noop
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
