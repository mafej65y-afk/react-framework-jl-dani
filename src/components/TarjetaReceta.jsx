import { Link } from 'react-router'

// Recibe una receta por props (padre → hijo) y avisa al padre cuando se pulsa
// el corazón o el botón de borrar (hijo → padre).
function TarjetaReceta({ receta, esFavorita, onAlternarFavorita, onBorrar }) {
  const claseCategoria = 'tarjeta tarjeta--' + receta.categoria.toLowerCase()

  return (
    <article className={claseCategoria}>
      <div className="tarjeta__cabecera">
        <span className="tarjeta__categoria">{receta.categoria}</span>
        <button
          type="button"
          className={esFavorita ? 'corazon corazon--activo' : 'corazon'}
          aria-pressed={esFavorita}
          aria-label={esFavorita ? `Quitar ${receta.nombre} de favoritas` : `Marcar ${receta.nombre} como favorita`}
          onClick={() => onAlternarFavorita(receta.id)}
        >
          {esFavorita ? '♥️' : '♡'}
        </button>
      </div>

      <h2 className="tarjeta__nombre">{receta.nombre}</h2>
      <p className="tarjeta__tiempo">{receta.minutos} min</p>

      <ul className="tarjeta__ingredientes">
        {receta.ingredientes.map((ingrediente) => (
          <li key={ingrediente}>{ingrediente}</li>
        ))}
      </ul>

      <div className="tarjeta__pie">
        {/* Link cambia de página sin recargar: va a la ruta /receta/:id de esta receta */}
        <Link className="tarjeta__enlace" to={`/receta/${receta.id}`}>
          Ver receta →
        </Link>

        {/* Solo las recetas añadidas por el usuario se pueden borrar */}
        {receta.propia && (
          <button type="button" className="tarjeta__borrar" onClick={() => onBorrar(receta.id)}>
            Borrar receta
          </button>
        )}
      </div>
    </article>
  )
}

export default TarjetaReceta