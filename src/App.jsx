import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import Cabecera from './components/Cabecera.jsx'
import Buscador from './components/Buscador.jsx'
import ListaRecetas from './components/ListaRecetas.jsx'
import FormularioReceta from './components/FormularioReceta.jsx'
import DetalleReceta from './components/DetalleReceta.jsx'
import PaginaNoEncontrada from './components/PaginaNoEncontrada.jsx'
import { recetasIniciales, CATEGORIAS } from './datos/recetasIniciales.js'
import { leer, guardar, normalizar } from './utils/almacen.js'

// Componente raíz. Guarda todo el estado de la web y lo reparte así:
//   App ──props──▶️ Cabecera, Buscador, FormularioReceta y ListaRecetas (que pinta cada TarjetaReceta)
//   y también DetalleReceta, la página de cada receta (/receta/:id).
//   Los hijos no cambian el estado: llaman a funciones de App (callbacks) y App lo actualiza.
function App() {
  // Estado principal. La función dentro de useState solo se ejecuta la primera vez,
  // así leemos localStorage una única vez al arrancar.
  const [recetas, setRecetas] = useState(() => leer('recetario.recetas', recetasIniciales))
  const [favoritas, setFavoritas] = useState(() => leer('recetario.favoritas', []))

  // Estado de los filtros (no se guarda: al recargar empieza limpio).
  const [texto, setTexto] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [soloFavoritas, setSoloFavoritas] = useState(false)

  // Cada vez que cambian recetas o favoritas, se guardan en localStorage.
  useEffect(() => guardar('recetario.recetas', recetas), [recetas])
  useEffect(() => guardar('recetario.favoritas', favoritas), [favoritas])

  // Callbacks que reciben los hijos para avisar al padre (comunicación hijo → padre).
  function alternarFavorita(id) {
    setFavoritas((actuales) =>
      actuales.includes(id) ? actuales.filter((f) => f !== id) : [...actuales, id],
    )
  }

  function anadirReceta(nueva) {
    setRecetas((actuales) => [nueva, ...actuales])
  }

  function borrarReceta(id) {
    setRecetas((actuales) => actuales.filter((r) => r.id !== id))
    setFavoritas((actuales) => actuales.filter((f) => f !== id))
  }

  function limpiarFiltros() {
    setTexto('')
    setCategoria('Todas')
    setSoloFavoritas(false)
  }

  // La lista visible se calcula a partir del estado; no hace falta guardarla aparte.
  const busqueda = normalizar(texto)
  const recetasVisibles = recetas.filter((receta) => {
    const coincideTexto =
      busqueda === '' ||
      normalizar(receta.nombre).includes(busqueda) ||
      receta.ingredientes.some((ing) => normalizar(ing).includes(busqueda))
    const coincideCategoria = categoria === 'Todas' || receta.categoria === categoria
    const coincideFavorita = !soloFavoritas || favoritas.includes(receta.id)
    return coincideTexto && coincideCategoria && coincideFavorita
  })

  return (
    <div className="pagina">
      <Cabecera totalRecetas={recetas.length} totalFavoritas={favoritas.length} />

      {/* Cada ruta pinta una página distinta; la cabecera y el pie se ven en todas */}
      <Routes>
        <Route
          path="/"
          element={
            <main className="contenido">
              <section className="columna-recetas" aria-label="Recetas">
                <Buscador
                  texto={texto}
                  categoria={categoria}
                  categorias={CATEGORIAS}
                  soloFavoritas={soloFavoritas}
                  onCambiarTexto={setTexto}
                  onCambiarCategoria={setCategoria}
                  onCambiarSoloFavoritas={setSoloFavoritas}
                />

                <p className="resumen" aria-live="polite">
                  Mostrando {recetasVisibles.length} de {recetas.length} recetas
                </p>

                <ListaRecetas
                  recetas={recetasVisibles}
                  favoritas={favoritas}
                  textoBuscado={texto}
                  onAlternarFavorita={alternarFavorita}
                  onBorrar={borrarReceta}
                  onLimpiarFiltros={limpiarFiltros}
                />
              </section>

              <aside className="columna-formulario">
                <FormularioReceta
                  categorias={CATEGORIAS}
                  nombresExistentes={recetas.map((r) => normalizar(r.nombre))}
                  onAnadir={anadirReceta}
                />
              </aside>
            </main>
          }
        />
        <Route
          path="/receta/:id"
          element={<DetalleReceta recetas={recetas} favoritas={favoritas} onAlternarFavorita={alternarFavorita} />}
        />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Routes>

      <footer className="pie">
        Cuaderno de Recetas · React · José Luis Martínez Fernández y Daniel López Cañete
      </footer>
    </div>
  )
}

export default App