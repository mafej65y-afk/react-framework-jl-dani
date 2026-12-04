import { useEffect } from 'react'
import { Link, useParams } from 'react-router'

// Página de una receta (/receta/:id). Lee el id de la dirección con useParams
// y busca la receta en el array que le pasa App (padre → hijo).
function DetalleReceta({ recetas, favoritas, onAlternarFavorita }) {
  const { id } = useParams()
  const receta = recetas.find((r) => r.id === id)

  // Al abrir una receta se vuelve arriba; si no, se quedaría el scroll que tenía la lista.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  // Si el id no existe (receta borrada o enlace mal escrito) se avisa en vez de romper la página.
  if (!receta) {
    return (
      <main className="detalle detalle--vacio">
        <h2 className="detalle__titulo">No encontramos esa receta</h2>
        <p>Puede que se haya borrado o que el enlace esté mal escrito.</p>
        <Link className="boton boton--enlace" to="/">
          Volver al cuaderno
        </Link>
      </main>
    )
  }

  const esFavorita = favoritas.includes(receta.id)
  // Las recetas guardadas antes de añadir los pasos no los tienen: se usa un array vacío.
  const pasos = receta.pasos ?? []

  return (
    <main className={'detalle detalle--' + receta.categoria.toLowerCase()}>
      <Link className="detalle__volver" to="/">
        ← Todas las recetas
      </Link>

      <header className="detalle__cabecera">
        <div>
          <p className="detalle__categoria">
            {receta.categoria} · {receta.minutos} min
          </p>
          <h2 className="detalle__titulo">{receta.nombre}</h2>
        </div>
        <button
          type="button"
          className={esFavorita ? 'corazon corazon--activo' : 'corazon'}
          aria-pressed={esFavorita}
          aria-label={esFavorita ? `Quitar ${receta.nombre} de favoritas` : `Marcar ${receta.nombre} como favorita`}
          onClick={() => onAlternarFavorita(receta.id)}
        >
          {esFavorita ? '♥️' : '♡'}
        </button>
      </header>

      <div className="detalle__cuerpo">
        <section className="detalle__bloque">
          <h3 className="detalle__subtitulo">Ingredientes</h3>
          <ul className="detalle__ingredientes">
            {receta.ingredientes.map((ingrediente) => (
              <li key={ingrediente}>{ingrediente}</li>
            ))}
          </ul>
        </section>

        <section className="detalle__bloque">
          <h3 className="detalle__subtitulo">Preparación</h3>
          {pasos.length > 0 ? (
            <ol className="detalle__pasos">
              {pasos.map((paso) => (
                <li key={paso}>{paso}</li>
              ))}
            </ol>
          ) : (
            <p className="detalle__sin-pasos">Esta receta todavía no tiene pasos escritos.</p>
          )}
        </section>
      </div>
    </main>
  )
}

export default DetalleReceta