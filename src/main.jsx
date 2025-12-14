import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import Cart from './cart.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cart />
  </StrictMode>,
)
