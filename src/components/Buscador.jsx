// Componente de filtros. No guarda estado propio: recibe los valores por props
// y avisa al padre de cada cambio con las funciones on... (hijo → padre).
function Buscador({
  texto,
  categoria,
  categorias,
  soloFavoritas,
  onCambiarTexto,
  onCambiarCategoria,
  onCambiarSoloFavoritas,
}) {
  return (
    <div className="buscador">
      <label className="buscador__campo">
        <span className="visualmente-oculto">Buscar receta o ingrediente</span>
        <input
          type="search"
          placeholder="Busca «tomate», «huevo», «tortilla»…"
          value={texto}
          onChange={(e) => onCambiarTexto(e.target.value)}
        />
      </label>

      <div className="buscador__filtros" role="group" aria-label="Filtrar por categoría">
        {['Todas', ...categorias].map((cat) => (
          <button
            key={cat}
            type="button"
            className={cat === categoria ? 'chip chip--activo' : 'chip'}
            aria-pressed={cat === categoria}
            onClick={() => onCambiarCategoria(cat)}
          >
            {cat}
          </button>
        ))}

        <label className="interruptor">
          <input
            type="checkbox"
            checked={soloFavoritas}
            onChange={(e) => onCambiarSoloFavoritas(e.target.checked)}
          />
          <span>Solo favoritas</span>
        </label>
      </div>
    </div>
  )
}

export default Buscador
