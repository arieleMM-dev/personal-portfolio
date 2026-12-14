export type GalleryLanguage = 'es' | 'en';

/** These are original studies for testing the journey, never client projects. */
export const galleryWorks = [
  { id: 'umbral', number: '01', title: { es: 'Umbral', en: 'Threshold' }, description: { es: 'Usé una puerta al fondo para probar cómo cambia la sensación de distancia al acercarte.', en: 'I used a doorway to see how the sense of distance changes as you approach it.' }, color: '#d9ccb4' },
  { id: 'materia', number: '02', title: { es: 'Materia', en: 'Matter' }, description: { es: 'Quería ver cuánto podía cambiar un bloque sencillo solo moviendo la luz y la sombra.', en: 'I wanted to see how much a simple block could change through light and shadow.' }, color: '#a8afa3' },
  { id: 'cadencia', number: '03', title: { es: 'Cadencia', en: 'Cadence' }, description: { es: 'Probé qué pasa con una serie de líneas cuando la cámara se mueve hacia el cuadro.', en: 'I tried moving the camera toward a series of lines to see how the composition would read.' }, color: '#a8bec7' },
] as const;

export const experiences = {
  es: {
    title: 'Experiencias web — Ariel Morillo',
    description: 'Una puerta sobre el agua y una galería de experiencias web de Ariel Morillo.',
    back: 'Volver', label: 'Experiencias web',
    heading: 'Antes de entrar',
    introduction: 'Hice esta entrada para que te puedas quedar mirando el agua un momento. Cuando quieras seguir, abre la puerta.',
    enter: 'Entrar a la galería', language: 'Cambiar a inglés',
    loading: 'Preparando el espacio…', ready: 'Puedes entrar.',
    collectionTitle: 'Tres pruebas en la sala',
    collectionIntro: 'Usé estas tres piezas para probar la luz del ventanal y la forma en que la cámara se acerca a cada cuadro.',
    scroll: 'Desliza para recorrer', navigation: 'Elegir una obra', goTo: 'Ir a la obra',
    prototype: 'Obra de prueba', open: 'Ver estudio', close: 'Volver a la galería',
    preview: 'Vista previa', newTab: 'Abrir en otra pestaña',
    endTitle: 'Gracias por recorrer la sala.',
    endBody: 'Si probaste la sala de noche, vuelve a recorrerla con otra luz.',
    contact: 'Escríbeme sobre la galería', replay: 'Volver a recorrer',
    soundStart: 'Activar sonido', soundPause: 'Pausar sonido', soundResume: 'Reanudar sonido',
    soundUnavailable: 'El sonido no está disponible en este navegador.',
    fallback: 'Puedes explorar todas las piezas sin el recorrido 3D.',
    demoLabel: 'Página de prueba', demoBody: 'Esta página me sirve para probar cómo se abre una pieza y cómo se vuelve a su lugar en la sala.',
  },
  en: {
    title: 'Web experiences — Ariel Morillo',
    description: 'A door on the water and a gallery of web experiences by Ariel Morillo.',
    back: 'Back', label: 'Web experiences',
    heading: 'Before you go in',
    introduction: 'I built this entrance so you can watch the water for a while. Open the door when you feel like moving on.',
    enter: 'Enter the gallery', language: 'Switch to Spanish',
    loading: 'Preparing the space…', ready: 'You can go in.',
    collectionTitle: 'Three studies in the room',
    collectionIntro: 'I used these three pieces to test the light from the windows and how the camera approaches each frame.',
    scroll: 'Scroll to explore', navigation: 'Choose a work', goTo: 'Go to work',
    prototype: 'Prototype work', open: 'View study', close: 'Back to the gallery',
    preview: 'Preview', newTab: 'Open in another tab',
    endTitle: 'Thanks for walking through the gallery.',
    endBody: 'If you saw the room at night, walk through again under a different light.',
    contact: "Email me about the gallery", replay: 'Explore again',
    soundStart: 'Enable sound', soundPause: 'Pause sound', soundResume: 'Resume sound',
    soundUnavailable: 'Sound is unavailable in this browser.',
    fallback: 'You can explore every work without the 3D journey.',
    demoLabel: 'Test page', demoBody: 'I use this page to test opening a piece and returning to its place in the room.',
  },
} as const;

export function getGalleryWork(id: string) { return galleryWorks.find(work => work.id === id); }
