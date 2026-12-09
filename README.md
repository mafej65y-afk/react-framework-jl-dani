# Cuaderno de Recetas · React

Trabajo por parejas de **Desarrollo Web en Entorno Cliente** (2.º DAW, Centro Aria). Es una de las tres webs del trabajo «Una web, tres frameworks».

**Pareja:** José Luis Martínez Fernández y Daniel López Cañete

**Tema:** recetario. Permite buscar recetas por nombre o ingrediente, filtrarlas por categoría, marcar favoritas y añadir recetas propias.

![Captura de la aplicación en escritorio](docs/captura-escritorio.png)

## Qué hace

- Lista de recetas con su categoría, tiempo e ingredientes.
- Buscador por nombre **o ingrediente**. No distingue tildes, así que «calabacin» encuentra «calabacín».
- Filtro por categoría (Entrante, Principal, Postre) y casilla «Solo favoritas».
- Botón de favorita (♥) en cada tarjeta. El contador de la cabecera se actualiza al momento.
- Formulario para añadir recetas con validación visible: nombre de al menos 3 letras y que no esté repetido, minutos entre 1 y 600, y al menos 2 ingredientes.
- Las recetas añadidas por el usuario se pueden borrar.
- Mensaje «No hay recetas con…» cuando el filtro no encuentra nada, con un botón para quitar los filtros.
- Las recetas y las favoritas se guardan en `localStorage` y siguen ahí al recargar.
- Página de cada receta, con sus ingredientes y los pasos de preparación. Se abre con «Ver receta →».
- El formulario permite escribir los pasos de una receta nueva, uno por línea.

## Páginas (React Router)

| Dirección | Página |
|-----------|--------|
| `/` | Buscador, lista de recetas y formulario |
| `/receta/:id` | Detalle de una receta: ingredientes y pasos (`DetalleReceta.jsx`) |
| Cualquier otra | Aviso de que la página no existe (`PaginaNoEncontrada.jsx`) |

El router se activa en `main.jsx` con `<BrowserRouter>`, y las rutas están en `App.jsx` con `<Routes>` y `<Route>`. Las tarjetas enlazan a cada receta con `<Link>`, y `DetalleReceta` lee el `id` de la dirección con `useParams()`.

![Página de una receta](docs/captura-receta.png)

## Diseño y accesibilidad

- Diseño propio adaptado a móvil, tableta y escritorio (probado a 390, 768, 1024 y 1280 px de ancho).
- En móvil, el botón «+ Añadir receta» de la cabecera lleva directamente al formulario, que queda debajo de la lista.
- Botones de al menos 40–44 px de alto para pulsarlos con el dedo.
- Foco visible del color de la web al navegar con el teclado (Tab).
- Si el sistema pide «reducir movimiento», se desactivan las animaciones.

## Cómo arrancarla

Requisitos: Node.js 20.19 o superior (recomendado 22 LTS) y npm.

```bash
git clone https://github.com/mafej65y-afk/react-framework-jl-dani.git
cd react-framework-jl-dani
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión de producción: `npm run build`.

## Estructura

```
src/
├── App.jsx                     # Estado principal, filtros y localStorage
├── main.jsx                    # Punto de entrada
├── estilos.css                 # Estilos propios
├── datos/recetasIniciales.js   # Recetas de partida y categorías
├── utils/almacen.js            # leer/guardar en localStorage y normalizar texto
└── components/
    ├── Cabecera.jsx            # Título y contadores (recibe props)
    ├── Buscador.jsx            # Campo de búsqueda, chips de categoría, solo favoritas
    ├── ListaRecetas.jsx        # Recorre el array con map y key
    ├── TarjetaReceta.jsx       # Una receta; avisa al padre al marcar favorita o borrar
    ├── SinResultados.jsx       # Vista cuando no hay coincidencias
    ├── FormularioReceta.jsx    # Formulario controlado con validación
    ├── DetalleReceta.jsx       # Página /receta/:id (useParams)
    └── PaginaNoEncontrada.jsx  # Página para direcciones que no existen

```

## Dónde se cumple cada requisito

| # | Requisito | Dónde |
|---|-----------|-------|
| 1 | 4 o más componentes propios | `src/components/` (8 componentes) |
| 2 | Padre → hijo | `ListaRecetas` pasa `receta` y `esFavorita` a `TarjetaReceta` |
| 3 | Hijo → padre | `TarjetaReceta` llama a `onAlternarFavorita(id)`; `FormularioReceta` llama a `onAnadir(receta)` |
| 4 | Estado visible | `useState` de favoritas → contador «Favoritas» de la cabecera |
| 5 | Lista con clave única | `recetas.map(...)` con `key={receta.id}` |
| 6 | Formulario controlado y validación | `FormularioReceta.jsx` (`value` + `onChange`, mensajes en rojo) |
| 7 | Contenido condicional | `SinResultados`, mensaje de éxito y botón «Borrar» solo en recetas propias |
| 8 | Persistencia | `localStorage` (`recetario.recetas` y `recetario.favoritas`) |
| 9 | Estilos propios | `src/estilos.css`, sin la plantilla de Vite |

## En móvil

<img src="docs/captura-movil.png" alt="Captura de la aplicación en móvil" width="300">

## Reparto del trabajo

- **José Luis Martínez Fernández:** configuración del proyecto con Vite, datos iniciales y guardado en `localStorage`, los componentes de la lista y el buscador, el formulario con validación, `App.jsx` con el estado y los filtros, los estilos, las mejoras de móvil y accesibilidad y las capturas.
- **Daniel López Cañete:** comentarios explicativos del código, revisión del README, React Router (página de cada receta y página 404), los estilos de esas páginas y los pasos de preparación en las recetas y el formulario.

El código se hizo con ayuda de IA (Claude); el detalle está en el registro de uso de IA de la memoria.
