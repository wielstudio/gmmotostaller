export const WHATSAPP_NUMBER = '5491133798105';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'TALLER ESPECIALIZADO • AV. COBO 601',
    title: 'MECÁNICA DE PRECISIÓN PARA TU MOTO',
    subtitle:
      'Service programado, diagnóstico electrónico, reparación integral de motores y estética de alto nivel en CABA.',
    outlineText: 'GM MOTOS',
    caption:
      'Atención personalizada con repuestos de primera línea, herramientas de diagnóstico y garantía real en cada trabajo.',
    specs: [
      { label: 'SERVICE INTEGRAL', value: '100%', sub: 'CHECKLIST COMPLETO' },
      { label: 'DIAGNÓSTICO', value: 'INYECCIÓN', sub: 'ESCÁNER Y ELECTRICIDAD' },
      { label: 'ATENCIÓN', value: 'LUN - SÁB', sub: 'TURNOS POR WHATSAPP' },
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
    title: 'Diagnóstico honesto',
    description:
      'Te mostramos exactamente qué necesita tu moto antes de realizar cualquier cambio o reparación.',
  },
  {
    num: '02',
    title: 'Repuestos confiables',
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
    title: 'Seguimiento real',
    description:
      'Te enviamos fotos y avances del trabajo realizado en tu moto durante la estadía en el taller.',
  },
  {
    num: '06',
    title: 'Ubicación accesible',
    description:
      'Estamos en Av. Cobo 601 (Parque Chacabuco, CABA), con acceso rápido desde toda la ciudad.',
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
