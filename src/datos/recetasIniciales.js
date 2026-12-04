// Recetas con las que arranca la aplicación la primera vez.
// Cada receta tiene un id único: React lo usa como "key" al pintar la lista.
// "pasos" son las instrucciones que se ven en la página de detalle de la receta.
export const CATEGORIAS = ['Entrante', 'Principal', 'Postre']

export const recetasIniciales = [
  {
    id: 'salmorejo',
    nombre: 'Salmorejo cordobés',
    categoria: 'Entrante',
    minutos: 15,
    ingredientes: ['tomate', 'pan', 'aceite de oliva', 'ajo', 'sal', 'huevo', 'jamón'],
    pasos: [
      'Triturar los tomates y colarlos para quitar pieles y pepitas.',
      'Añadir el pan troceado, el ajo y la sal, y dejar que el pan se empape 10 minutos.',
      'Triturar otra vez echando el aceite de oliva poco a poco hasta que quede una crema espesa.',
      'Enfriar en la nevera y servir con huevo duro y jamón picados por encima.',
    ],
  },
  {
    id: 'tortilla',
    nombre: 'Tortilla de patatas',
    categoria: 'Principal',
    minutos: 40,
    ingredientes: ['patata', 'huevo', 'cebolla', 'aceite de oliva', 'sal'],
    pasos: [
      'Pelar las patatas, cortarlas en láminas finas y picar la cebolla.',
      'Pochar la patata y la cebolla en abundante aceite a fuego medio hasta que estén tiernas.',
      'Escurrir el aceite y mezclarlas con los huevos batidos y la sal.',
      'Cuajar la tortilla por un lado, darle la vuelta con un plato y terminarla por el otro.',
    ],
  },
  {
    id: 'flamenquin',
    nombre: 'Flamenquín',
    categoria: 'Principal',
    minutos: 35,
    ingredientes: ['lomo de cerdo', 'jamón', 'huevo', 'pan rallado', 'harina', 'aceite de oliva'],
    pasos: [
      'Abrir los filetes de lomo y aplanarlos.',
      'Poner el jamón encima y enrollarlos apretando bien.',
      'Pasarlos por harina, huevo batido y pan rallado.',
      'Freírlos en aceite de oliva caliente hasta que estén dorados y escurrirlos en papel.',
    ],
  },
  {
    id: 'gazpacho',
    nombre: 'Gazpacho andaluz',
    categoria: 'Entrante',
    minutos: 15,
    ingredientes: ['tomate', 'pepino', 'pimiento', 'ajo', 'aceite de oliva', 'vinagre', 'sal'],
    pasos: [
      'Lavar y trocear el tomate, el pepino, el pimiento y el ajo.',
      'Triturarlo todo con el aceite de oliva, el vinagre y la sal.',
      'Colarlo si se quiere más fino y probar de sal.',
      'Dejarlo en la nevera al menos una hora antes de servir.',
    ],
  },
  {
    id: 'pisto',
    nombre: 'Pisto',
    categoria: 'Principal',
    minutos: 50,
    ingredientes: ['calabacín', 'berenjena', 'pimiento', 'cebolla', 'tomate', 'aceite de oliva'],
    pasos: [
      'Picar la cebolla y el pimiento y pocharlos en aceite de oliva.',
      'Añadir el calabacín y la berenjena en dados y cocinarlos a fuego medio.',
      'Incorporar el tomate triturado y dejar que se haga unos 20 minutos.',
      'Servir caliente; queda muy bien con un huevo frito.',
    ],
  },
  {
    id: 'lentejas',
    nombre: 'Lentejas estofadas',
    categoria: 'Principal',
    minutos: 60,
    ingredientes: ['lentejas', 'zanahoria', 'patata', 'chorizo', 'cebolla', 'pimentón'],
    pasos: [
      'Picar la cebolla y la zanahoria y rehogarlas en una olla.',
      'Añadir el chorizo en rodajas y el pimentón, y remover un minuto.',
      'Echar las lentejas y la patata en trozos y cubrir con agua.',
      'Cocer a fuego lento unos 45 minutos, hasta que estén tiernas.',
    ],
  },
  {
    id: 'garbanzos',
    nombre: 'Ensalada de garbanzos',
    categoria: 'Entrante',
    minutos: 10,
    ingredientes: ['garbanzos', 'tomate', 'pepino', 'cebolla', 'aceite de oliva', 'vinagre'],
    pasos: [
      'Escurrir y enjuagar los garbanzos cocidos.',
      'Picar el tomate, el pepino y la cebolla en dados pequeños.',
      'Mezclarlo todo en un bol.',
      'Aliñar con aceite de oliva y vinagre y servir fría.',
    ],
  },
  {
    id: 'arroz-con-leche',
    nombre: 'Arroz con leche',
    categoria: 'Postre',
    minutos: 45,
    ingredientes: ['arroz', 'leche', 'azúcar', 'canela', 'limón'],
    pasos: [
      'Calentar la leche con la canela en rama y la piel del limón.',
      'Cuando empiece a hervir, añadir el arroz y cocerlo a fuego lento removiendo a menudo.',
      'Cuando esté tierno y cremoso, añadir el azúcar y cocinar unos minutos más.',
      'Retirar la canela y la piel de limón, dejar enfriar y espolvorear canela molida.',
    ],
  },
]