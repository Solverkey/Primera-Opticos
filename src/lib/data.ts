/**
 * Contenido de la web.
 *
 * De momento vive aquí como datos estáticos. Cuando se defina el alcance de
 * Payload, cada bloque se puede sustituir por una consulta a su colección
 * sin tocar los componentes (todos reciben estos mismos tipos).
 *
 * Los textos entre [CORCHETES] están pendientes de confirmar con el cliente.
 */

export type Centro = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  direccion: string;
  telefono: string;
  /** Formato E.164 para enlaces tel: */
  tel: string;
  horario: string;
  servicios: string[];
  /** Posición aproximada del pin en el mapa ilustrativo (porcentaje) */
  mapa: { x: number; y: number };
};

export const centros: Centro[] = [
  {
    slug: "logrono",
    nombre: "Logroño · C.C. Parque Rioja",
    nombreCorto: "Logroño",
    direccion: "C/ Tejeras, s/n, C.C. Parque Rioja, Logroño",
    telefono: "941 519 264",
    tel: "+34941519264",
    horario: "[HORARIO L–V] · [HORARIO SÁB]",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    mapa: { x: 28, y: 34 },
  },
  {
    slug: "calahorra",
    nombre: "Calahorra",
    nombreCorto: "Calahorra",
    direccion: "C/ Mártires, 22, Calahorra",
    telefono: "941 136 610",
    tel: "+34941136610",
    horario: "[HORARIO L–V] · [HORARIO SÁB]",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    mapa: { x: 78, y: 48 },
  },
  {
    slug: "arnedo",
    nombre: "Arnedo",
    nombreCorto: "Arnedo",
    direccion: "C/ Juan Carlos I, 10, Arnedo",
    telefono: "941 384 990",
    tel: "+34941384990",
    horario: "[HORARIO L–V] · [HORARIO SÁB]",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    mapa: { x: 58, y: 74 },
  },
];

export type Servicio = {
  slug: string;
  nombre: string;
  descripcion: string;
  /** Texto corto para el selector de la cita */
  resumenCita: string;
  /** Duración indicativa de la cita, en minutos — [CONFIRMAR] */
  duracion: number;
};

export const servicios: Servicio[] = [
  { slug: "revision", nombre: "Revisión visual completa", descripcion: "Graduación y salud ocular, explicada con calma.", resumenCita: "Graduación y salud ocular", duracion: 30 },
  { slug: "graduadas", nombre: "Gafas graduadas", descripcion: "Especialistas en lentes: monofocales, progresivas y ocupacionales.", resumenCita: "Asesoramiento y lentes", duracion: 20 },
  { slug: "sol", nombre: "Gafas de sol y moda", descripcion: "Somos moda: monturas y sol de las marcas que buscas.", resumenCita: "Te ayudamos a elegir", duracion: 20 },
  { slug: "lentillas", nombre: "Lentes de contacto", descripcion: "Adaptación, prueba y seguimiento de tus lentillas.", resumenCita: "Prueba y enseñanza de uso", duracion: 45 },
  { slug: "miopia", nombre: "Control de miopía infantil", descripcion: "Seguimiento para cuidar la vista de los peques.", resumenCita: "Seguimiento para peques", duracion: 40 },
  { slug: "audiologia", nombre: "Audiología", descripcion: "Revisión auditiva y adaptación de audífonos en primera Ópticos.", resumenCita: "Revisión auditiva y audífonos", duracion: 45 },
];

export const horasCita = {
  manana: ["09:30", "10:00", "10:30", "11:30", "12:30"],
  tarde: ["17:00", "17:30", "18:30", "19:00", "19:30"],
};

export type Post = {
  categoria: "Consejos" | "Jornadas" | "Eventos" | "Club";
  titulo: string;
  meta: string;
  imagenAlt: string;
};

export const posts: Post[] = [
  { categoria: "Consejos", titulo: "¿Cada cuánto debo revisarme la vista?", meta: "4 min de lectura", imagenAlt: "Foto · territorio Salud" },
  { categoria: "Jornadas", titulo: "[JORNADA] en el colegio [NOMBRE]", meta: "[DÍA] de [MES] · Calahorra", imagenAlt: "Foto · jornada en colegio" },
  { categoria: "Club", titulo: "Conoce al ganador del último sorteo", meta: "[MES] · Arnedo", imagenAlt: "Foto · territorio Vida" },
  { categoria: "Consejos", titulo: "Pantallas y descanso visual: lo básico", meta: "3 min de lectura", imagenAlt: "Foto · territorio Salud" },
  { categoria: "Eventos", titulo: "Presentamos la nueva colección [MARCA]", meta: "[DÍA] de [MES] · Logroño", imagenAlt: "Foto · territorio Estilo" },
  { categoria: "Consejos", titulo: "Audición: señales para hacer una revisión", meta: "4 min de lectura", imagenAlt: "Foto · territorio Salud" },
];

export const club = {
  ventajas: [
    { titulo: "[VENTAJA 1]", texto: "[Descripción breve de la ventaja]" },
    { titulo: "[VENTAJA 2]", texto: "[Descripción breve de la ventaja]" },
    { titulo: "Sorteos para socios", texto: "Participa en los sorteos del Club Primera." },
    { titulo: "Tarjeta Oro", texto: "[Ventajas exclusivas de la Tarjeta Oro]" },
  ],
  faq: [
    { q: "¿Cuánto cuesta ser socio?", a: "[RESPUESTA]" },
    { q: "¿Puedo usar el Club en los tres centros?", a: "[RESPUESTA]" },
    { q: "¿Cómo consigo la Tarjeta Oro?", a: "[RESPUESTA]" },
  ],
};

export const sorteo = {
  mes: "[MES]",
  premio: "[PREMIO]",
  valor: "[VALOR]",
  hasta: "[DÍA] de [MES] de 2026",
  anteriores: [
    { cuando: "[MES ANTERIOR]", premio: "[PREMIO]", ganador: "[NOMBRE] · [CENTRO]" },
    { cuando: "[MES]", premio: "[PREMIO]", ganador: "[NOMBRE] · [CENTRO]" },
    { cuando: "[MES]", premio: "[PREMIO]", ganador: "[NOMBRE] · [CENTRO]" },
  ],
};

export type Landing = {
  slug: "buzoneo" | "jornada" | "anuncio";
  etiqueta: string;
  titulo: string;
  intro: string;
  puntos: string[];
  /** Círculo de ventaja económica (guía §6). Uno por pieza como máximo. */
  badge?: string;
  /** Precio (solo anuncio). Precio anterior tachado con "precio anterior". */
  precio?: { desde: string; anterior: string };
  faldon: string;
  fotoAlt: string;
  campoExtra?: "codigo" | "turno";
  legal: string;
};

export const landings: Landing[] = [
  {
    slug: "buzoneo",
    etiqueta: "Has recibido nuestro folleto",
    titulo: "[VENTAJA DEL FOLLETO] en tu próxima visita",
    intro: "Trae tu folleto o di tu código al pedir cita y te lo aplicamos en el centro.",
    puntos: ["Válido en Logroño, Calahorra y Arnedo", "Hasta el [FECHA FIN]", "Revisión con ópticos-optometristas"],
    badge: "-[X] %",
    faldon: "Pide cita y ven a vernos",
    fotoAlt: "Foto · territorio Vida",
    campoExtra: "codigo",
    legal: "*Promoción válida del [FECHA INICIO] al [FECHA FIN] en los centros de Logroño (C.C. Parque Rioja), Calahorra y Arnedo. [CONDICIONES]. Precio de los 30 días previos: [PRECIO] €.",
  },
  {
    slug: "jornada",
    etiqueta: "Jornada · [DÍA] de [MES]",
    titulo: "Jornada de [TEMA] en primera Ópticos",
    intro: "Ven a vernos a [CENTRO]. Plazas limitadas por turno: reserva la tuya.",
    puntos: ["[DÍA] de [MES] · [HORARIO]", "[CENTRO] · [DIRECCIÓN]", "[QUÉ INCLUYE LA JORNADA]"],
    faldon: "Reserva tu turno",
    fotoAlt: "Foto · territorio Salud con faldón 301",
    campoExtra: "turno",
    legal: "Plazas sujetas a disponibilidad. [CONDICIONES].",
  },
  {
    slug: "anuncio",
    etiqueta: "Lo has visto en [MEDIO]",
    titulo: "[PRODUCTO O SERVICIO DEL ANUNCIO]",
    intro: "Especialistas en lentes. Te asesoramos y te lo explicamos todo con calma.",
    puntos: ["[CARACTERÍSTICA 1]", "[CARACTERÍSTICA 2]", "En los tres centros de La Rioja"],
    precio: { desde: "[PRECIO]", anterior: "[PRECIO ANTERIOR]" },
    faldon: "Somos los primeros de La Rioja",
    fotoAlt: "Foto · territorio Estilo",
    legal: "*Precio válido del [FECHA INICIO] al [FECHA FIN] en Logroño (C.C. Parque Rioja), Calahorra y Arnedo. Precio de los 30 días previos: [PRECIO] €. [CONDICIONES].",
  },
];

/**
 * Marcas que aparecen en primeraopticoslarioja.es/nuestras-marcas-de-moda.
 * Nombres leídos de sus logotipos. Sin repetir los que salen dos veces.
 */
export const marcas = [
  "adidas",
  "Alexander Wintsch",
  "Ana Locking",
  "Bolon",
  "BOSS",
  "Carrera",
  "Cione",
  "David Beckham",
  "Dior",
  "Dsquared2",
  "Fendi",
  "First Eyewear",
  "GIGI Studios",
  "Gucci",
  "Guess",
  "Havaianas",
  "Jimmy Choo",
  "Levi's",
  "Marc Jacobs",
  "Max Mara",
  "Missoni",
  "Moschino",
  "Oakley",
  "Polar",
  "Polaroid",
  "Ray-Ban",
  "Safilo",
  "Stella McCartney",
  "Stepper",
  "Swarovski",
  "Ted Baker",
  "Timberland",
  "Tom Ford",
  "Tom Tailor",
  "Tommy Hilfiger",
  "Tous",
  "Yves Saint Laurent",
  "Zegna",
  "ZeroRH+",
];

/** La web actual no publica nombres del equipo: solo el oficio y los centros. */
export const equipo = [
  {
    titulo: "Óptica y optometría",
    texto: "Graduación, lentes y seguimiento de la salud visual, con calma y en persona.",
  },
  {
    titulo: "Audiología",
    texto: "Más de 25 años adaptando audífonos. Los tres centros forman parte de Connecta.",
  },
  {
    titulo: "Asesoramiento",
    texto: "Más de 3.000 monturas de sol y graduado: el surtido más amplio de La Rioja.",
  },
];

export const nav = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Equipo", href: "/#equipo" },
  { label: "Marcas", href: "/#marcas" },
  { label: "Centros", href: "/centros" },
  { label: "Club Primera", href: "/club" },
  { label: "Sorteos", href: "/sorteos" },
  { label: "Comunidad", href: "/comunidad" },
];

export const contacto = {
  email: "gestion@primeraopticoslarioja.es",
  telefonoPrincipal: centros[0],
};
