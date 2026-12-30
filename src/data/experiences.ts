import { getTranslations, type Locale } from '../i18n/index.ts';

export type GalleryLanguage = Locale;

/** These are original studies for testing the journey, never client projects. */
export const galleryWorks = [
  {
    id: 'umbral',
    number: '01',
    title: { es: 'Umbral', en: 'Threshold' },
    description: {
      es: 'Usé una puerta al fondo para probar cómo cambia la sensación de distancia al acercarte.',
      en: 'I used a doorway to see how the sense of distance changes as you approach it.',
    },
    color: '#d9ccb4',
  },
  {
    id: 'materia',
    number: '02',
    title: { es: 'Materia', en: 'Matter' },
    description: {
      es: 'Quería ver cuánto podía cambiar un bloque sencillo solo moviendo la luz y la sombra.',
      en: 'I wanted to see how much a simple block could change through light and shadow.',
    },
    color: '#a8afa3',
  },
  {
    id: 'cadencia',
    number: '03',
    title: { es: 'Cadencia', en: 'Cadence' },
    description: {
      es: 'Probé qué pasa con una serie de líneas cuando la cámara se mueve hacia el cuadro.',
      en: 'I tried moving the camera toward a series of lines to see how the composition would read.',
    },
    color: '#a8bec7',
  },
] as const;

const GALLERY_KEYS = [
  'title', 'description', 'back', 'label', 'heading', 'introduction',
  'enter', 'language', 'loading', 'ready', 'collectionTitle', 'collectionIntro',
  'scroll', 'navigation', 'goTo', 'prototype', 'open', 'close', 'preview',
  'newTab', 'endTitle', 'endBody', 'contact', 'replay',
  'fallback', 'demoLabel', 'demoBody',
] as const;

export type GalleryCopyKey = (typeof GALLERY_KEYS)[number];
export type GalleryCopy = Readonly<Record<GalleryCopyKey, string>>;

function buildGalleryCopy(lang: GalleryLanguage): GalleryCopy {
  const dict = getTranslations(lang);
  const result = {} as Record<GalleryCopyKey, string>;
  for (const key of GALLERY_KEYS) {
    result[key] = dict[`gallery.${key}`];
  }
  return result;
}

export const experiences: Readonly<Record<GalleryLanguage, GalleryCopy>> = {
  es: buildGalleryCopy('es'),
  en: buildGalleryCopy('en'),
};

export function getGalleryWork(id: string) {
  return galleryWorks.find((work) => work.id === id);
}
