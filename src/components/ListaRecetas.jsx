import TarjetaReceta from './TarjetaReceta.jsx'
import SinResultados from './SinResultados.jsx'

// Pinta la lista a partir del array que recibe. Si está vacío, muestra otro componente
// (renderizado condicional).
function ListaRecetas({ recetas, favoritas, textoBuscado, onAlternarFavorita, onBorrar, onLimpiarFiltros }) {
  if (recetas.length === 0) {
    return <SinResultados textoBuscado={textoBuscado} onLimpiar={onLimpiarFiltros} />
  }

  return (
    <ul className="lista-recetas">
      {recetas.map((receta) => (
        // key = id único de cada receta (nunca el índice del array)
        <li key={receta.id}>
          <TarjetaReceta
            receta={receta}
            esFavorita={favoritas.includes(receta.id)}
            onAlternarFavorita={onAlternarFavorita}
            onBorrar={onBorrar}
          />
        </li>
      ))}
    </ul>
  )
}

export default ListaRecetas
