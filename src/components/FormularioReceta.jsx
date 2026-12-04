import { useState } from 'react'
import { normalizar } from '../utils/almacen.js'

const VACIO = { nombre: '', categoria: 'Principal', minutos: '', ingredientes: '', pasos: '' }

// Comprueba los datos y devuelve un objeto con un mensaje por cada campo incorrecto.
function validar(datos, nombresExistentes) {
  const errores = {}
  const nombre = datos.nombre.trim()
  const minutos = Number(datos.minutos)
  const ingredientes = separarIngredientes(datos.ingredientes)

  if (nombre.length < 3) errores.nombre = 'El nombre debe tener al menos 3 letras.'
  else if (nombresExistentes.includes(normalizar(nombre))) errores.nombre = 'Ya hay una receta con ese nombre.'

  if (!Number.isInteger(minutos) || minutos < 1 || minutos > 600)
    errores.minutos = 'Indica los minutos con un número entero entre 1 y 600.'

  if (ingredientes.length < 2) errores.ingredientes = 'Escribe al menos 2 ingredientes separados por comas.'

  return errores
}

// "tomate, pan,  ajo" → ['tomate', 'pan', 'ajo'] (sin vacíos ni repetidos)
function separarIngredientes(texto) {
  const lista = texto
    .split(',')
    .map((i) => i.trim().toLowerCase())
    .filter((i) => i !== '')
  return [...new Set(lista)]
}
// Un paso por línea: "Pelar las patatas\nFreírlas" → ['Pelar las patatas', 'Freírlas'] (sin vacíos ni repetidos)
function separarPasos(texto) {
  const pasos = texto
    .split('\n')
    .map((p) => p.trim())
    .filter((p) => p !== '')
  return [...new Set(pasos)]
}

function FormularioReceta({ categorias, nombresExistentes, onAnadir }) {
  // Un solo objeto de estado para todos los campos controlados.
  const [datos, setDatos] = useState(VACIO)
  const [intentado, setIntentado] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const errores = validar(datos, nombresExistentes)
  const hayErrores = Object.keys(errores).length > 0
  // Un solo manejador para todos los campos: el atributo name dice qué propiedad cambiar.
  function cambiar(e) {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
    setMensaje('')
  }

   function enviar(e) {
    // Evita que el navegador recargue la página al enviar el formulario.
    e.preventDefault()
    setIntentado(true)
    if (hayErrores) return

    onAnadir({
      id: 'r-' + Date.now(), // Date.now() cambia cada milisegundo, así el id no se repite.
      nombre: datos.nombre.trim(),
      categoria: datos.categoria,
      minutos: Number(datos.minutos),
      ingredientes: separarIngredientes(datos.ingredientes),
      pasos: separarPasos(datos.pasos),
      propia: true,
    })
    setMensaje(`«${datos.nombre.trim()}» se ha añadido al cuaderno.`)
    setDatos(VACIO)
    setIntentado(false)
  }

  // Los errores solo se enseñan después del primer intento de guardar.
  const error = (campo) => (intentado ? errores[campo] : undefined)

  return (
    <form id="nueva-receta" className="formulario" onSubmit={enviar} noValidate tabIndex={-1}>
      <h2 className="formulario__titulo">Añadir receta</h2>

      <label className="campo">
        <span>Nombre</span>
        <input
          name="nombre"
          value={datos.nombre}
          onChange={cambiar}
          placeholder="Ej.: Berenjenas con miel"
          aria-invalid={Boolean(error('nombre'))}
        />
        {error('nombre') && <small className="campo__error">{error('nombre')}</small>}
      </label>

      <div className="formulario__fila">
        <label className="campo">
          <span>Categoría</span>
          <select name="categoria" value={datos.categoria} onChange={cambiar}>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          <span>Minutos</span>
          <input
            name="minutos"
            type="number"
            inputMode="numeric"
            min="1"
            max="600"
            value={datos.minutos}
            onChange={cambiar}
            aria-invalid={Boolean(error('minutos'))}
          />
        </label>
      </div>
      {error('minutos') && <small className="campo__error">{error('minutos')}</small>}

      <label className="campo">
        <span>Ingredientes</span>
        <textarea
          name="ingredientes"
          rows="3"
          value={datos.ingredientes}
          onChange={cambiar}
          placeholder="berenjena, harina, miel de caña"
          aria-invalid={Boolean(error('ingredientes'))}
        />
        {error('ingredientes') && <small className="campo__error">{error('ingredientes')}</small>}
      </label>
       <label className="campo">
        <span>Pasos (opcional, uno por línea)</span>
        <textarea
          name="pasos"
          rows="4"
          value={datos.pasos}
          onChange={cambiar}
          placeholder={'Cortar la berenjena en bastones\nRebozar y freír\nServir con miel de caña'}
        />
      </label>
      <button type="submit" className="boton">
        Guardar receta
      </button>

      {mensaje && (
        <p className="formulario__ok" role="status">
          {mensaje}
        </p>
      )}
    </form>
  )
}

export default FormularioReceta
