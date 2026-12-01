// Vista que aparece cuando el filtro no encuentra nada.
function SinResultados({ textoBuscado, onLimpiar }) {
  return (
    <div className="sin-resultados" role="status">
      <p className="sin-resultados__titulo">
        {textoBuscado.trim()
          ? `No hay recetas con «${textoBuscado.trim()}».`
          : 'No hay recetas con estos filtros.'}
      </p>
      <p>Prueba con otro ingrediente o añade tu propia receta.</p>
      <button type="button" className="boton boton--secundario" onClick={onLimpiar}>
        Quitar filtros
      </button>
    </div>
  )
}

export default SinResultados
