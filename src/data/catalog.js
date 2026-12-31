export const BUSINESS = {
  name: 'Mesas Bola Blanca',
  tagline: 'Fabricantes de mesas de billar, póker y futbolito en Puebla',
  phoneDisplay: '222 383 0945',
  phoneRaw: '522223830945',
  email: 'alfredotlaxcala9@gmail.com',
  addressLine1: 'Calle Atencingo Norte 3, Cerro del Marqués',
  addressLine2: 'La Resurrección, Puebla, Pue. C.P. 72227',
  fullAddress: 'Calle Atencingo Norte 3, Cerro del Marqués, La Resurrección, Puebla, Pue. 72227',
  facebookUrl: 'https://www.facebook.com/p/MESAS-BOLA-BLANCA-100063894049106/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+Atencingo+Norte+3+Cerro+del+Marques+La+Resurreccion+Puebla+72227',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Calle+Atencingo+Norte+3+La+Resurreccion+Puebla+72227&output=embed',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'billar', label: 'Billar' },
  { id: 'comedor', label: 'Comedor 2 en 1' },
  { id: 'poker', label: 'Póker' },
  { id: 'futbolito', label: 'Futbolito' },
];

export const PRODUCTS = [
  {
    id: 'billar-base-x',
    category: 'billar',
    name: 'Billar Base en X',
    price: 15500,
    priceLabel: '$15,500 MXN',
    image: '/images/hero-billar.jpg',
    summary: 'Estructura cruzada en madera entintada nogal con paño a elegir y kit completo de juego.',
    specs: ['Accesorios incluidos', 'Paño personalizable', 'Niveladores de altura'],
    featured: true,
  },
  {
    id: 'billar-escalonada',
    category: 'billar',
    name: 'Billar Base Escalonada',
    price: 16000,
    priceLabel: '$16,000 MXN',
    image: '/images/billar-escalonada-roja.jpg',
    summary: 'Pedestal geométrico escalonado trabajado en taller. Firmeza total para casa o terraza.',
    specs: ['Accesorios incluidos', 'Madera entintada', 'Envío a toda la República'],
    featured: true,
  },
  {
    id: 'billar-moderna',
    category: 'billar',
    name: 'Billar Línea Moderna',
    price: 22000,
    priceLabel: '$22,000 MXN',
    image: '/images/billar-moderna-azul.jpg',
    summary: 'Acabado contemporáneo en negro y base arquitectónica de gran presencia para sala o negocio.',
    specs: ['Acabado negro mate', 'Paño de torneo', 'Ideal para casa o bar'],
    featured: true,
  },
  {
    id: 'billar-comedor-10',
    category: 'comedor',
    name: 'Billar Comedor + Tapa y 10 Sillas',
    price: 26800,
    priceLabel: '$26,800 MXN',
    image: '/images/billar-comedor.jpg',
    summary: 'Dos muebles en uno: comedor formal para 10 personas que se descubre en mesa de billar en segundos.',
    specs: ['Tapa de madera incluida', '10 sillas a juego', 'Accesorios de billar'],
    featured: true,
  },
  {
    id: 'billar-comedor-12',
    category: 'comedor',
    name: 'Billar Comedor + Tapa y 12 Sillas',
    price: 28200,
    priceLabel: '$28,200 MXN',
    image: '/images/billar-comedor.jpg',
    summary: 'Formato amplio para reuniones grandes con cubierta desmontable y 12 sillas estilo cruzado.',
    specs: ['Tapa de madera incluida', '12 sillas a juego', 'Color de paño y madera a elegir'],
    featured: false,
  },
  {
    id: 'mesa-poker-6',
    category: 'poker',
    name: 'Mesa de Póker Octagonal + 6 Sillas',
    price: 15500,
    priceLabel: '$15,500 MXN',
    image: '/images/mesa-poker.jpg',
    summary: 'Cubierta octagonal con portavasos integrados, base moderna y 6 sillas tapizadas al tono del paño.',
    specs: ['6 sillas incluidas', 'Portavasos integrados', 'Paño personalizable'],
    featured: true,
  },
  {
    id: 'mesa-futbolito',
    category: 'futbolito',
    name: 'Futbolito Profesional Base en X',
    price: null,
    priceLabel: 'Cotizar medida',
    image: '/images/mesa-futbolito.jpg',
    summary: 'Mueble en madera con base metálica o en X, varillas reforzadas y acabado combinable con tu billar.',
    specs: ['Uso residencial o negocio', 'Varillas cromadas', 'Acabado a juego con tu mesa'],
    featured: true,
  },
  {
    id: 'billar-clasica',
    category: 'billar',
    name: 'Billar Línea Clásica',
    price: 14500,
    priceLabel: '$14,500 MXN',
    image: '/images/billar-escalonada-roja.jpg',
    summary: 'Nuestro modelo de entrada directo de taller, listo para jugar con tacos, bolas y triángulo incluidos.',
    specs: ['Desde $14,500 MXN', 'Accesorios incluidos', 'Tapa comedor opcional (+$4,800)'],
    featured: false,
  },
];

export const CLOTH_COLORS = [
  { id: 'verde', name: 'Verde Clásico', hex: '#146B43', accent: '#1E8A58' },
  { id: 'rojo', name: 'Rojo Carmesí', hex: '#9E1F27', accent: '#C42B35' },
  { id: 'azul', name: 'Azul Rey', hex: '#164AA8', accent: '#2262D4' },
  { id: 'gris', name: 'Gris Grafito', hex: '#4B525C', accent: '#626B78' },
  { id: 'turquesa', name: 'Turquesa', hex: '#128E96', accent: '#18AEB8' },
  { id: 'negro', name: 'Negro Mate', hex: '#1C1E22', accent: '#2B2E34' },
];

export const WOOD_FINISHES = [
  { id: 'nogal', name: 'Nogal Oscuro', hex: '#4C2E1B', border: '#6A4329' },
  { id: 'negro', name: 'Negro Mate', hex: '#1A1C20', border: '#31353D' },
  { id: 'cedro', name: 'Cedro Natural', hex: '#7D4D2B', border: '#9E643B' },
];

export const CONFIG_MODELS = [
  { id: 'clasica', name: 'Billar Línea Clásica', basePrice: 14500, allowsLid: true },
  { id: 'base-x', name: 'Billar Base en X', basePrice: 15500, allowsLid: true },
  { id: 'escalonada', name: 'Billar Base Escalonada', basePrice: 16000, allowsLid: true },
  { id: 'moderna', name: 'Billar Línea Moderna', basePrice: 22000, allowsLid: true },
  { id: 'poker', name: 'Mesa de Póker + 6 Sillas', basePrice: 15500, allowsLid: false },
];

export const RECENT_DELIVERIES = [
  {
    city: 'Chilpancingo, Guerrero',
    item: 'Mesa de Billar Base Escalonada · Paño Rojo Carmesí',
    price: '$16,000 MXN',
    note: 'Entregada e instalada con juego completo de accesorios.',
  },
  {
    city: 'Guerrero',
    item: 'Combo: Billar Línea Moderna + Mesa de Póker con 6 Sillas',
    price: 'Paño Azul Rey',
    note: 'Envío conjunto desde nuestro taller en Puebla.',
  },
  {
    city: 'Puebla Capital',
    item: 'Billar Comedor Convertible + Tapa y 10 Sillas',
    price: '$26,800 MXN',
    note: 'Entrega directa, armado y nivelación en sala.',
  },
  {
    city: 'Tlaxcala y Centro del País',
    item: 'Billar Base en X + Futbolito Profesional',
    price: 'Pedido a medida',
    note: 'Acabado en madera nogal coordinado para cuarto de juegos.',
  },
];

export const PURCHASE_STEPS = [
  {
    step: '1',
    title: 'Elige modelo, madera y paño',
    description:
      'Explora el catálogo o arma tu combinación en el configurador. Te confirmamos medidas exactas según el espacio de tu sala.',
  },
  {
    step: '2',
    title: 'Cotiza directo con el taller',
    description:
      'Escríbenos por WhatsApp al 222 383 0945. Recibes precio cerrado, costo de envío a tu ciudad y fecha estimada de entrega.',
  },
  {
    step: '3',
    title: 'Fabricación a medida en Puebla',
    description:
      'Construimos tu mesa en nuestro taller de La Resurrección y te compartimos fotos y video real antes de salir a ruta.',
  },
  {
    step: '4',
    title: 'Entrega e instalación lista para jugar',
    description:
      'Enviamos a Puebla y toda la República Mexicana. Entregamos con accesorios completos para que estrenes el mismo día.',
  },
];

export const FAQS = [
  {
    q: '¿Qué accesorios incluye una mesa de billar?',
    a: 'Todas nuestras mesas de billar salen listas para jugar: incluyen tacos, juego de bolas, triángulo y tizas. Si buscas accesorios adicionales o taquera de pared, los agregamos a tu cotización.',
  },
  {
    q: '¿Hacen envíos fuera de Puebla?',
    a: 'Sí. Fabricamos en Puebla y realizamos envíos a distintos estados de la República Mexicana (como Guerrero, CDMX, Tlaxcala, Morelos, Veracruz y más). Cotizamos el flete según tu código postal.',
  },
  {
    q: '¿La tapa de comedor se puede comprar después o junto con la mesa?',
    a: 'Puedes pedirla desde el inicio o agregarla a tu mesa de billar por $4,800 MXN adicionales, o bien elegir el paquete completo con 10 sillas ($26,800 MXN) o 12 sillas ($28,200 MXN).',
  },
  {
    q: '¿Puedo visitar el taller en Puebla antes de comprar?',
    a: 'Claro. Estamos en Calle Atencingo Norte 3, Cerro del Marqués, La Resurrección, Puebla, Pue. (C.P. 72227). Te recomendamos avisarnos por WhatsApp antes de pasar para atenderte personalmente.',
  },
  {
    q: '¿Cuánto espacio necesito en mi casa para una mesa de billar?',
    a: 'Como regla práctica, necesitas dejar al menos 1.40 m libres alrededor de cada lado de la mesa para tirar con comodidad. Si nos mandas las medidas de tu cuarto por WhatsApp, te decimos qué formato te conviene.',
  },
];
