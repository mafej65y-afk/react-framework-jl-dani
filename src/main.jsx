import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos.css'
import App from './App.jsx'

// Punto de entrada: monta App dentro del <div id="root"> de index.html.
// StrictMode avisa de fallos solo mientras desarrollamos.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
