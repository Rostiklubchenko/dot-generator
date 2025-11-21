import { StrictMode } from 'react'
import './index.css'
import { createRoot } from 'react-dom/client'
import ShapePointsGenerator from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShapePointsGenerator />
  </StrictMode>,
)
