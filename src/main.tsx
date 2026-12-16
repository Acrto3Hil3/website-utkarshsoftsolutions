import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { recoverImage } from './film/media'

const root = document.getElementById('root')!
root.addEventListener('error', recoverImage, true)
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
