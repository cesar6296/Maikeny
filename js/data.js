/* ====== DATA & CONFIGURATION ====== */
export const PRODUCT = {
  id: 'mk-100',
  name: 'Maikeny Fruits & Floral',
  size: '100 ml',
  price: 349,
  img: 'assets/hero.webp',
  subtitle: 'El lado fresco de sentirte dulce'
};

export const ROUTES = [
  { path: '/inicio', id: 'inicio', label: 'Inicio', title: 'Maikeny | El lado fresco de sentirte dulce', nav: true },
  { path: '/historia', id: 'historia', label: 'Historia', title: 'Historia | Maikeny', nav: true },
  { path: '/mision-vision', id: 'mision-vision', label: 'Misión y Visión', title: 'Misión y Visión | Maikeny', nav: true },
  { path: '/galeria', id: 'galeria', label: 'Galería', title: 'Galería | Maikeny', nav: true },
  { path: '/contacto', id: 'contacto', label: 'Contacto', title: 'Contacto | Maikeny', nav: true },
  { path: '/privacidad', id: 'privacidad', label: 'Aviso de Privacidad', title: 'Aviso de Privacidad | Maikeny', nav: false },
  { path: '/cookies', id: 'cookies', label: 'Política de Cookies', title: 'Política de Cookies | Maikeny', nav: false },
  { path: '/terminos', id: 'terminos', label: 'Términos y Condiciones', title: 'Términos y Condiciones | Maikeny', nav: false }
];

export const NOTES = [
  {
    i: 0,
    tag: 'Salida',
    title: 'Frutos rojos frescos',
    desc: 'Un destello jugoso y vibrante de frutos rojos que despierta los sentidos al instante sin empalagar.'
  },
  {
    i: 1,
    tag: 'Corazón',
    title: 'Jazmín transparente',
    desc: 'Pétalos blancos ligeros y luminosos que aportan elegancia femenina, frescura y equilibrio.'
  },
  {
    i: 2,
    tag: 'Fondo',
    title: 'Almizcle dulce',
    desc: 'Una estela suave, limpia y envolvente que se funde con tu piel durante horas.'
  }
];

export const VIDEOS = [
  {
    src: 'assets/video-cinema.mp4',
    poster: 'assets/poster-cinema.jpg',
    label: 'Campaña Cinema',
    delay: '0s'
  },
  {
    src: 'assets/video-campana.mp4',
    poster: 'assets/poster-campana.jpg',
    label: 'Esencia Maikeny',
    delay: '.12s'
  }
];

export const GALLERY = [
  { src: 'assets/hero.webp', alt: 'Maikeny presentación principal' },
  { src: 'assets/detalles.webp', alt: 'Detalles del frasco Maikeny' },
  { src: 'assets/frutas.webp', alt: 'Notas de frutos rojos' },
  { src: 'assets/trio.webp', alt: 'Colección Maikeny' }
];

export const THUMBS = [
  { src: 'assets/hero.webp', label: 'Frasco' },
  { src: 'assets/detalles.webp', label: 'Detalles' },
  { src: 'assets/frutas.webp', label: 'Notas' },
  { src: 'assets/trio.webp', label: 'Presentación' }
];
