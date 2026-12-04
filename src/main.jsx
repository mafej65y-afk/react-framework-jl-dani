import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './estilos.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter permite que la web tenga varias páginas, cada una con su dirección */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)