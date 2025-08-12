import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRequirements from './App.requirements.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRequirements />
  </StrictMode>,
)
