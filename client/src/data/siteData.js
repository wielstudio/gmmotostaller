export const WHATSAPP_NUMBER = '5491133798105';
export const GOOGLE_MAPS_SHARE_URL = 'https://share.google/EIYTxtuCUrLCo1KL6';
export const INSTAGRAM_URL = 'https://www.instagram.com/g.m.motos.taller';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'TALLER ESPECIALIZADO • AV. COBO 601, CABA',
    title: 'MECÁNICA DE PRECISIÓN PARA TU MOTO',
    subtitle:
      'Service programado, diagnóstico electrónico, reparación integral de motores y estética de alto nivel. Formación ITCA con aval UTN.',
    outlineText: 'GM MOTOS',
    caption:
      '4.5 ★ en Google (85 opiniones reales). Trabajamos con criterio técnico, repuestos de calidad y trato cercano.',
    specs: [
      { label: 'CALIFICACIÓN', value: '4.5 ★', sub: '85 OPINIONES EN GOOGLE' },
      { label: 'RESPALDO', value: 'ITCA / UTN', sub: 'FORMACIÓN CERTIFICADA' },
      { label: 'HORARIOS', value: '09:30 - 19H', sub: 'SÁB 10:00 A 15:00 HS' },
      { label: 'UBICACIÓN', value: 'COBO 601', sub: 'PARQUE CHACABUCO, CABA' },
    ],
  },
  {
    id: 2,
    eyebrow: 'ESPECIALIDAD • MOTORES Y TRANSMISIÓN',
    title: 'POTENCIA, ARRANQUE Y RENDIMIENTO',
    subtitle:
      'Ajuste de válvulas, reparación de burro de arranque, embrague, distribución y puesta a punto de motor.',
    outlineText: 'MOTOR LAB',
    caption:
      'Trabajamos motores monocilíndricos y bicilíndricos con tolerancias de fábrica y control térmico completo.',
    specs: [
      { label: 'MOTOR', value: 'RECTIF.', sub: 'TAPA, CILINDRO Y PISTÓN' },
      { label: 'TRANSMISIÓN', value: 'KIT FULL', sub: 'CADENA, PIÑÓN Y CORONA' },
      { label: 'ARRANQUE', value: 'BURRO', sub: 'REPARACIÓN Y CARBONES' },
      { label: 'GARANTÍA', value: 'DIRECTA', sub: 'SEGUIMIENTO POST-SERVICE' },
    ],
  },
  {
    id: 3,
    eyebrow: 'SEGURIDAD ACTIVA • FRENOS Y CICLÍSTICA',
    title: 'FRENADO FIRME Y SUSPENSIÓN PRECISA',
    subtitle:
      'Cambio de pastillas, purgado de líquido DOT 4, discos, retenes de barrales y alineación de tren delantero.',
    outlineText: 'FRENOS PRO',
    caption:
      'Cada salida a la calle exige respuesta inmediata: revisamos presión, desgaste y recorrido en cada turno.',
    specs: [
      { label: 'FRENOS', value: 'DOT 4', sub: 'PASTILLAS Y PURGADO' },
      { label: 'SUSPENSIÓN', value: 'BARRALES', sub: 'RETENES Y ACEITE SAE' },
      { label: 'CUBIERTAS', value: 'CONTROL', sub: 'PRESIÓN Y DESGASTE' },
      { label: 'SEGURIDAD', value: '24 PUNTOS', sub: 'REVISIÓN PREVENTIVA' },
    ],
  },
  {
    id: 4,
    eyebrow: 'ESTÉTICA Y CUIDADO • DETAILING',
    title: 'LAVADO DE MOTOS Y RESTAURACIÓN',
    subtitle:
      'Lavado profundo sin dañar sensores ni instalación eléctrica, desengrase de transmisión y terminación protectora.',
    outlineText: 'DETAILING',
    caption:
      'Dejá tu moto impecable y protegida contra la humedad y el óxido con productos específicos para dos ruedas.',
    specs: [
      { label: 'LAVADO', value: 'PROFUNDO', sub: 'SIN DAÑAR SENSORES' },
      { label: 'CADENA', value: 'LUBRIC.', sub: 'LIMPIEZA Y TENSIÓN' },
      { label: 'ELÉCTRICA', value: 'PROTEG.', sub: 'AISLACIÓN DE FICHAS' },
      { label: 'TURNO', value: 'EN EL DÍA', sub: 'RESERVA RÁPIDA' },
    ],
  },
];

export const BENEFITS = [
  {
    num: '01',
    title: 'Formación ITCA y aval UTN',
    description:
      'No creemos en soluciones rápidas: aplicamos criterio técnico profesional desde el primer diagnóstico.',
  },
  {
    num: '02',
    title: 'Repuestos de calidad',
    description:
      'Trabajamos con aceites, filtros y componentes originales o de primera marca garantizada.',
  },
  {
    num: '03',
    title: 'Atención por turno',
    description:
      'Coordinás tu horario por WhatsApp para evitar demoras innecesarias y recibir atención directa.',
  },
  {
    num: '04',
    title: 'Electricidad e inyección',
    description:
      'Resolvemos fallas eléctricas complejas, cortocircuitos, carga de batería y sensores.',
  },
  {
    num: '05',
    title: 'Transparencia total',
    description:
      'Te enviamos fotos y avances reales del trabajo en tu moto durante toda la estadía en el taller.',
  },
  {
    num: '06',
    title: '4.5 ★ en Google (85 reseñas)',
    description:
      'Estamos en Av. Cobo 601, Parque Chacabuco, CABA, respaldados por la confianza de nuestros clientes.',
  },
];

export const SERVICES = [
  {
    title: 'Service completo',
    description: 'Cambio de aceite, filtros, bujía, regulación y chequeo general de 24 puntos.',
  },
  {
    title: 'Frenos y discos',
    description: 'Pastillas, cintas, purgado hidráulico DOT 4 y control de bombas y calipers.',
  },
  {
    title: 'Kit de transmisión',
    description: 'Reemplazo de cadena, corona y piñón con alineación y lubricación precisa.',
  },
  {
    title: 'Electricidad integral',
    description: 'Restauración de ramales, estator, regulador de voltaje, luces y encendido.',
  },
  {
    title: 'Reparación de motores',
    description: 'Tapa de cilindros, válvulas, embrague, distribución y armado completo.',
  },
  {
    title: 'Burro de arranque',
    description: 'Desarme, limpieza, cambio de carbones, bendix y prueba de consumo.',
  },
  {
    title: 'Suspensión y dirección',
    description: 'Cambio de retenes de barrales, aceite hidráulico y rulemanes de cristo.',
  },
  {
    title: 'Carburación e inyección',
    description: 'Limpieza por ultrasonido, sincronización, cuerpo de mariposa y puesta a punto.',
  },
];

export const REAL_WORKS = [
  {
    title: 'Trabajo de Restauración Eléctrica',
    description:
      'Reconstrucción de instalación eléctrica completa, reemplazo de fichas sulfatadas y testeo de carga.',
    image: 'https://gmmotostaller.com/electricidad.jpg',
    alt: 'Restauración de instalación eléctrica de motocicleta en GM Motos',
  },
  {
    title: 'Reparación de Burro de Arranque',
    description:
      'Desarme integral de motor de arranque, reemplazo de carbones y verificación de bobinado.',
    image: 'https://gmmotostaller.com/motor2.jpg',
    alt: 'Reparación de burro de arranque y motor en taller GM Motos',
  },
  {
    title: 'Mantenimiento de Frenos y Tren',
    description:
      'Servicio completo de frenos delanteros y traseros, limpieza de pistones y cambio de fluido.',
    image: 'https://gmmotostaller.com/freno.jpg',
    alt: 'Mantenimiento de sistema de frenos de motocicleta en GM Motos',
  },
];

export const REVIEWS = [
  {
    author: 'Lucas M.',
    text: 'Excelente atención y transparencia. Me mostraron los repuestos viejos y la moto quedó andando perfecta.',
  },
  {
    author: 'Martín G.',
    text: 'Llevé la moto por una falla eléctrica que nadie encontraba y en GM Motos la resolvieron en el día.',
  },
  {
    author: 'Santiago R.',
    text: 'Muy prolijos con el service y el lavado. Super recomendables en Parque Chacabuco.',
  },
];

export const CHAT_QUICK_OPTIONS = [
  { label: 'Horarios', query: '¿Cuáles son los horarios?' },
  { label: 'Ubicación', query: '¿Dónde están ubicados?' },
  { label: 'Servicios', query: '¿Qué servicios hacen?' },
  { label: 'Pedir turno', query: 'Quiero pedir un turno' },
  { label: 'Presupuesto', query: '¿Cómo pido presupuesto?' },
];

export function getAutoReply(text) {
  const q = text.toLowerCase();

  if (q.includes('hora') || q.includes('abierto') || q.includes('sabado') || q.includes('sábado') || q.includes('domingo') || q.includes('dia') || q.includes('día')) {
    return 'Nuestros horarios de atención son: Lunes a Viernes de 9:30 a 19:00 hs, y Sábados de 10:00 a 15:00 hs. Los domingos permanecemos cerrados.';
  }

  if (q.includes('ubic') || q.includes('direc') || q.includes('donde') || q.includes('dónde') || q.includes('cobo') || q.includes('mapa') || q.includes('llegar')) {
    return 'Estamos en Av. Cobo 601 (C1424DEA), Parque Chacabuco, CABA. Podés ver la ubicación exacta en la sección Contacto o tocando "Abrir en Google Maps".';
  }

  if (q.includes('turno') || q.includes('reserv') || q.includes('whatsapp') || q.includes('tel') || q.includes('llam')) {
    return 'Podés reservar tu turno directamente por WhatsApp al 011 3379-8105 (botón verde abajo a la derecha) indicándonos modelo de moto y qué necesitás hacerle.';
  }

  if (q.includes('lavado') || q.includes('estetica') || q.includes('estética') || q.includes('detail')) {
    return 'Realizamos lavado profundo de motos sin dañar sensores ni la instalación eléctrica, además de limpieza y lubricación de transmisión. Consultanos por turno al 011 3379-8105.';
  }

  if (q.includes('servicio') || q.includes('hacen') || q.includes('service') || q.includes('motor') || q.includes('freno') || q.includes('electr') || q.includes('inyecc')) {
    return 'Hacemos service completo, frenos, kits de transmisión, electricidad integral, reparación de motores, burro de arranque, suspensión, carburación/inyección y lavado de motos. Contamos con formación ITCA y aval UTN.';
  }

  if (q.includes('precio') || q.includes('costo') || q.includes('sale') || q.includes('presupuesto') || q.includes('cotiz')) {
    return 'El presupuesto depende de la cilindrada, modelo de la moto y los repuestos necesarios. Escribinos por WhatsApp al 011 3379-8105 con tu modelo y te pasamos la cotización sin cargo.';
  }

  if (q.includes('hola') || q.includes('buen') || q.includes('gracia')) {
    return '¡Hola! Bienvenido a GM Motos (Av. Cobo 601, CABA). ¿En qué te podemos ayudar hoy? Podés consultarme por horarios, ubicación, servicios o turnos.';
  }

  return 'Gracias por tu consulta. Para darte una respuesta exacta sobre tu moto, escribinos por WhatsApp al 011 3379-8105 o elegí una opción rápida (Horarios, Ubicación, Servicios, Turnos o Presupuesto).';
}
