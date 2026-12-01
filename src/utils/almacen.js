// Pequeñas funciones para leer y guardar en localStorage.
// Si el navegador bloquea localStorage o el JSON está roto, se usa el valor por defecto
// en lugar de romper la aplicación.
export function leer(clave, valorPorDefecto) {
  try {
    const texto = localStorage.getItem(clave)
    return texto ? JSON.parse(texto) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    // Sin espacio o sin permiso: la app sigue funcionando, solo que sin guardar.
  }
}

// Quita tildes y pasa a minúsculas para que "calabacin" encuentre "calabacín".
export function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}
