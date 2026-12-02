// Recibe los totales desde App (padre → hijo) y solo los muestra.
function Cabecera({ totalRecetas, totalFavoritas }) {
  return (
    <header className="cabecera">
      <div className="cabecera__texto">
        <p className="cabecera__antetitulo">Recetario de casa</p>
        <h1 className="cabecera__titulo">Cuaderno de Recetas</h1>
        <p className="cabecera__lema">Busca por plato o por lo que tengas en la nevera.</p>
      </div>
      <dl className="cabecera__datos">
        <div>
          <dt>Recetas</dt>
          <dd>{totalRecetas}</dd>
        </div>
        <div>
          <dt>Favoritas</dt>
          <dd className="cabecera__favoritas">{totalFavoritas}</dd>
        </div>
      </dl>

      {/* Enlace al formulario: en móvil el formulario queda debajo de la lista. Se oculta con CSS en escritorio. */}
      <a className="cabecera__accion" href="#nueva-receta">
        + Añadir receta
      </a>
    </header>
  )
}

export default Cabecera
