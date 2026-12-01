// Recetas con las que arranca la aplicación la primera vez.
// Cada receta tiene un id único: React lo usa como "key" al pintar la lista.
export const CATEGORIAS = ['Entrante', 'Principal', 'Postre']

export const recetasIniciales = [
  {
    id: 'salmorejo',
    nombre: 'Salmorejo cordobés',
    categoria: 'Entrante',
    minutos: 15,
    ingredientes: ['tomate', 'pan', 'aceite de oliva', 'ajo', 'sal', 'huevo', 'jamón'],
  },
  {
    id: 'tortilla',
    nombre: 'Tortilla de patatas',
    categoria: 'Principal',
    minutos: 40,
    ingredientes: ['patata', 'huevo', 'cebolla', 'aceite de oliva', 'sal'],
  },
  {
    id: 'flamenquin',
    nombre: 'Flamenquín',
    categoria: 'Principal',
    minutos: 35,
    ingredientes: ['lomo de cerdo', 'jamón', 'huevo', 'pan rallado', 'harina', 'aceite de oliva'],
  },
  {
    id: 'gazpacho',
    nombre: 'Gazpacho andaluz',
    categoria: 'Entrante',
    minutos: 15,
    ingredientes: ['tomate', 'pepino', 'pimiento', 'ajo', 'aceite de oliva', 'vinagre', 'sal'],
  },
  {
    id: 'pisto',
    nombre: 'Pisto',
    categoria: 'Principal',
    minutos: 50,
    ingredientes: ['calabacín', 'berenjena', 'pimiento', 'cebolla', 'tomate', 'aceite de oliva'],
  },
  {
    id: 'lentejas',
    nombre: 'Lentejas estofadas',
    categoria: 'Principal',
    minutos: 60,
    ingredientes: ['lentejas', 'zanahoria', 'patata', 'chorizo', 'cebolla', 'pimentón'],
  },
  {
    id: 'garbanzos',
    nombre: 'Ensalada de garbanzos',
    categoria: 'Entrante',
    minutos: 10,
    ingredientes: ['garbanzos', 'tomate', 'pepino', 'cebolla', 'aceite de oliva', 'vinagre'],
  },
  {
    id: 'arroz-con-leche',
    nombre: 'Arroz con leche',
    categoria: 'Postre',
    minutos: 45,
    ingredientes: ['arroz', 'leche', 'azúcar', 'canela', 'limón'],
  },
]
