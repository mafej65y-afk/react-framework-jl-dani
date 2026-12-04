import { Link } from 'react-router'

// Página para cualquier dirección que no existe (ruta "*" en App).
function PaginaNoEncontrada() {
  return (
    <main className="detalle detalle--vacio">
      <h2 className="detalle__titulo">Esta página no existe</h2>
      <p>Revisa la dirección o vuelve al cuaderno para ver todas las recetas.</p>
      <Link className="boton boton--enlace" to="/">
        Volver al cuaderno
      </Link>
    </main>
  )
}

export default PaginaNoEncontrada