/**
 * Contenido de la web.
 *
 * Marcas, comunidad y sorteos se editan en Payload. Estos datos son la semilla
 * y la reserva si la base no responde. El resto sigue aquí hasta que entre en el panel.
 * sin tocar los componentes (todos reciben estos mismos tipos).
 *
 * Los textos entre [CORCHETES] están pendientes de confirmar con el cliente.
 */

export type Centro = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  direccion: string;
  cp: string;
  localidad: string;
  telefono: string;
  /** Formato E.164 para enlaces tel: */
  tel: string;
  email: string;
  /** Texto propio de la ficha, para no repetir la misma frase en los tres centros. */
  presentacion: string;
  horario: string;
  /** Fachada en public/img. Cada centro tiene la suya. */
  foto?: string;
  servicios: string[];
  coords: { lat: number; lng: number };
};

export const centros: Centro[] = [
  {
    slug: "logrono",
    nombre: "Logroño · C.C. Parque Rioja",
    nombreCorto: "Logroño",
    direccion: "C/ Tejeras, s/n, C.C. Parque Rioja, 26007 Logroño",
    cp: "26007",
    localidad: "Logroño",
    telefono: "941 519 264",
    tel: "+34941519264",
    email: "logrono@primeraopticoslarioja.es",
    presentacion:
      "El centro de Logroño está en el C.C. Parque Rioja, en la calle Tejeras. Ahí se hace la revisión visual, se elige la montura y, si hace falta, la revisión auditiva.",
    horario: "Pendiente de confirmar",
    foto: "/img/fachada.jpg",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    coords: { lat: 42.45203, lng: -2.46864 },
  },
  {
    slug: "calahorra",
    nombre: "Calahorra",
    nombreCorto: "Calahorra",
    direccion: "C/ Mártires, 22, 26500 Calahorra",
    cp: "26500",
    localidad: "Calahorra",
    telefono: "941 136 610",
    tel: "+34941136610",
    email: "calahorra@primeraopticoslarioja.es",
    presentacion:
      "El centro de Calahorra está en la calle Mártires. Atiende óptica, lentillas y audiología, igual que Logroño y Arnedo.",
    horario: "Pendiente de confirmar",
    foto: "/img/calahorra.jpg",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    coords: { lat: 42.30284, lng: -1.96374 },
  },
  {
    slug: "arnedo",
    nombre: "Arnedo",
    nombreCorto: "Arnedo",
    direccion: "C/ Juan Carlos I, 10, 26580 Arnedo",
    cp: "26580",
    localidad: "Arnedo",
    telefono: "941 384 990",
    tel: "+34941384990",
    email: "arnedo@primeraopticoslarioja.es",
    presentacion:
      "El centro de Arnedo está en la calle Juan Carlos I. La cita cubre la revisión de la vista, las gafas, las lentillas y la audiología.",
    horario: "Pendiente de confirmar",
    foto: "/img/arnedo.jpg",
    servicios: ["Óptica", "Lentillas", "Miopía", "Audiología"],
    coords: { lat: 42.22728, lng: -2.10031 },
  },
];

export type Servicio = {
  slug: string;
  nombre: string;
  descripcion: string;
  /** Texto corto para el selector de la cita */
  resumenCita: string;
  /** Párrafos de la ficha del servicio. Salen de lo ya publicado en la web actual. */
  cuerpo: string[];
  /** Bloques con título propio, para las búsquedas de cada tipo de lente. */
  apartados?: { id: string; titulo: string; texto: string }[];
  /** Duración indicativa de la cita, en minutos — [CONFIRMAR] */
  duracion: number;
  icono: "vision" | "sol" | "lentillas" | "audicion";
};

export const servicios: Servicio[] = [
  {
    slug: "revision",
    nombre: "Revisión visual completa",
    descripcion: "Revisión visual con ópticos-optometristas colegiados. Para los clientes, gratuita.",
    resumenCita: "Graduación y salud ocular",
    cuerpo: [
      "Los tres centros son gabinetes de optometría. El óptico-optometrista colegiado mira la graduación y la salud del ojo, y explica el resultado en la cita.",
      "Si aparece un signo que no corresponde a la óptica, se deriva a un centro sanitario de La Rioja o de fuera, con el que ya se colabora.",
      "Conviene revisar la vista al menos una vez al año. Para los clientes, esa revisión es gratuita en Logroño, Calahorra y Arnedo.",
    ],
    apartados: [
      {
        id: "examen",
        titulo: "Qué incluye el examen",
        texto: "Empieza por la anamnesis: síntomas, antecedentes, hábitos y salud general. Siguen las pruebas preliminares y la graduación, con el objetivo de ver con nitidez y sin fatiga.",
      },
      {
        id: "prevencion",
        titulo: "Prevención",
        texto: "En la misma visita se puede medir la presión intraocular y revisar el ojo para detectar a tiempo alteraciones como el glaucoma, las cataratas o una degeneración que aún no da síntomas.",
      },
    ],
    duracion: 30,
    icono: "vision",
  },
  {
    slug: "graduadas",
    nombre: "Gafas graduadas",
    descripcion: "Lentes progresivas, monofocales, de ordenador, deporte y niños en La Rioja.",
    resumenCita: "Asesoramiento y lentes",
    cuerpo: [
      "El cristal es la pieza que decide cómo se ve. En primera Ópticos el equipo está especializado en lentes oftálmicas y elige la que encaja con el uso de cada día.",
      "La montura se prueba entre más de 3.000 modelos de sol y graduado, el surtido más amplio de La Rioja, con asesoramiento en el centro.",
    ],
    apartados: [
      {
        id: "progresivas",
        titulo: "Lentes progresivas",
        texto: "Una sola lente, sin línea, para lejos, cerca y las distancias de en medio. Suelen hacer falta a partir de los 45 años, cuando aparece la presbicia o vista cansada, también si ya hay miopía, hipermetropía o astigmatismo.",
      },
      {
        id: "monofocales",
        titulo: "Lentes monofocales",
        texto: "La misma graduación en toda la lente. Son las de lejos y las de lectura, las dos ayudas más habituales.",
      },
      {
        id: "ordenador",
        titulo: "Gafas para el ordenador",
        texto: "La pantalla cansa la vista, reseca el ojo y puede traer dolor de cabeza o de cervicales. La gafa ocupacional se gradúa para la distancia del monitor y del papel, y puede llevar filtro de luz azul.",
      },
      {
        id: "deporte",
        titulo: "Gafas para el deporte",
        texto: "Si hace falta graduación, se puede ir con lentilla diaria o graduar la propia gafa deportiva, cambiando el cristal para que no se note.",
      },
      {
        id: "ninos",
        titulo: "Gafas para niños",
        texto: "Conviene revisar la vista antes del colegio y seguir hasta la adolescencia, sobre todo la miopía. La montura del niño tiene que ser ligera, flexible y resistente al recreo.",
      },
      {
        id: "tratamientos",
        titulo: "Tratamientos de la lente",
        texto: "Antirreflejante, resistencia al rayado, facilidad de limpieza y filtro de luz azul. El tratamiento no se ve y cambia el confort de la gafa.",
      },
    ],
    duracion: 20,
    icono: "vision",
  },
  {
    slug: "sol",
    nombre: "Gafas de sol y moda",
    descripcion: "Gafas de sol, también graduadas, y asesoramiento de estilo en La Rioja.",
    resumenCita: "Te ayudamos a elegir",
    cuerpo: [
      "Hay más de 3.000 monturas de sol y graduado. En la cita se prueba el modelo y se mira si el sol tiene que llevar graduación.",
      "La radiación UV está también en los días nublados. La gafa de sol, graduada o no, es la protección que se recomienda al salir.",
    ],
    apartados: [
      {
        id: "estilo",
        titulo: "Asesoramiento de estilo",
        texto: "En el centro se ayuda a elegir la gafa según el estilo: creativo, sofisticado, ejecutivo, práctico o de tendencia. Se prueba, no se elige solo por foto.",
      },
    ],
    duracion: 20,
    icono: "sol",
  },
  {
    slug: "lentillas",
    nombre: "Lentes de contacto",
    descripcion: "Lentillas diarias, mensuales, progresivas y de colores, con prueba gratuita.",
    resumenCita: "Prueba y enseñanza de uso",
    cuerpo: [
      "La gama incluye desechables diarias y mensuales, progresivas, de colores y de control de miopía. El contactólogo elige según los hábitos, no por un catálogo cerrado.",
      "Hay prueba gratuita. Si es la primera vez, en la visita se enseña a ponerlas y a cuidarlas. También hay lentes de hidrogel de silicona, por la transmisión de oxígeno.",
    ],
    apartados: [
      {
        id: "diarias",
        titulo: "Lentillas diarias",
        texto: "Se usan y se tiran. Sirven para miopía, astigmatismo o presbicia, y también para el deporte o un día concreto, sin líquidos de mantenimiento.",
      },
      {
        id: "mensuales",
        titulo: "Lentillas mensuales",
        texto: "Pensadas para muchas horas y para el deporte. Piden un mantenimiento sencillo y se reponen antes de que acumulen residuos.",
      },
      {
        id: "progresivas",
        titulo: "Lentillas progresivas",
        texto: "Para ver de lejos y de cerca sin gafa, cuando a la miopía, la hipermetropía o el astigmatismo se suma la vista cansada.",
      },
      {
        id: "colores",
        titulo: "Lentillas de colores",
        texto: "Con graduación o sin ella. La adaptación la supervisa el equipo, que comprueba la talla y explica el cuidado.",
      },
    ],
    duracion: 45,
    icono: "lentillas",
  },
  {
    slug: "miopia",
    nombre: "Control de miopía infantil",
    descripcion: "Lentillas de control de miopía infantil en Logroño, Calahorra y Arnedo.",
    resumenCita: "Seguimiento para peques",
    cuerpo: [
      "Adaptamos lentillas de control de miopía en niños y adolescentes. En la experiencia que ya publicamos, de media el incremento de la miopía se reduce en torno a un 49 % frente a la gafa o la lentilla tradicional. El caso se valora en la revisión, no vale para todos por igual.",
      "Conviene mantener la miopía por debajo de las 5 dioptrías: a partir de ahí crece el riesgo de problemas serios en la edad adulta. El óptico-optometrista explica a la familia qué se ha visto y cuándo volver.",
    ],
    apartados: [
      {
        id: "a-quien",
        titulo: "A quién conviene mirarlo antes",
        texto: "Si uno de los padres es miope, la probabilidad es mayor, y más si lo son los dos. Si la miopía aparece antes de los 10 años, suele avanzar más que si llega después de los 14. Menos de dos horas al día al aire libre también suma riesgo.",
      },
    ],
    duracion: 40,
    icono: "vision",
  },
  {
    slug: "audiologia",
    nombre: "Audiología",
    descripcion: "Revisión auditiva, audífonos y accesorios en los tres centros.",
    resumenCita: "Revisión auditiva y audífonos",
    cuerpo: [
      "La audiología forma parte de primera Ópticos en Logroño, Calahorra y Arnedo. La revisión y la adaptación del audífono se hacen en el mismo centro que la de la vista.",
      "Hay audífonos y los accesorios actuales. El equipo busca la solución para casa, la calle y el trabajo, y explica el uso con calma. La adaptación tiene una garantía de 6 meses: si no encaja, se cambia o se devuelve el dinero.",
    ],
    duracion: 45,
    icono: "audicion",
  },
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
  href: string;
};

export const posts: Post[] = [
  { categoria: "Consejos", titulo: "¿Cada cuánto debo revisarme la vista?", meta: "Revisión visual", imagenAlt: "Revisión visual en primera Ópticos", href: "/servicios/revision" },
  { categoria: "Consejos", titulo: "Pantallas y descanso visual: lo básico", meta: "Gafas para el ordenador", imagenAlt: "Gafas para trabajar con pantalla", href: "/servicios/graduadas#ordenador" },
  { categoria: "Consejos", titulo: "Audición: señales para hacer una revisión", meta: "Audiología", imagenAlt: "Revisión auditiva en primera Ópticos", href: "/servicios/audiologia" },
];

export const club = {
  ventajas: [
    { titulo: "Alta gratis", texto: "Te haces socio en la tienda o desde la web, sin coste.", icono: "club" as const },
    { titulo: "En los tres centros", texto: "La tarjeta vale en Logroño, Calahorra y Arnedo.", icono: "direccion" as const },
    { titulo: "Sorteos para socios", texto: "Participas en los sorteos del Club Primera.", icono: "club" as const },
    { titulo: "Beneficiarios", texto: "Puedes sumar a familia y amigos. El alta de beneficiario es gratis.", icono: "club" as const },
  ],
  garantias: [
    { titulo: "Rotura, 2 años", texto: "Si se rompen las gafas graduadas, el seguro cubre el 100 % del valor. Hay que traer la montura y los cristales." },
    { titulo: "Estética, 60 días", texto: "Tienes 60 días para probar la montura o la gafa de sol. Si no te convence, se cambia o se devuelve el dinero." },
    { titulo: "Niños hasta 12 años", texto: "El primer año, un cambio de cristales si cambia la graduación, y seguro de rotura de las gafas graduadas." },
    { titulo: "Satisfacción, 30 días", texto: "Si a los 30 días no estás conforme, se devuelve el dinero en la misma tienda donde se compró." },
    { titulo: "Adaptación, 6 meses", texto: "Si no te adaptas a los cristales, las lentillas o los audífonos, se cambian o se devuelve el dinero." },
    { titulo: "Financiación al 0 %", texto: "Las compras de los tres centros se pueden pagar a 3, 6, 9 o 12 meses, sin coste añadido." },
  ],
  faq: [
    { q: "¿Cuánto cuesta ser socio?", a: "El alta es gratis y vale en Logroño, Calahorra y Arnedo." },
    { q: "¿Puedo compartir el Club?", a: "Sí. Los beneficiarios de la familia entran gratis y, según lo publicado, tienen un cheque de 20 € de bienvenida. Si recomiendas a alguien y viene al centro, el cheque de 20 € es también para ti y para esa persona." },
    { q: "¿Cómo consigo la Tarjeta Oro?", a: "Se explica en el centro. Las condiciones de esa tarjeta aún no están cerradas en esta web." },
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

/** Cortes horizontales del bucket público. Al acabar uno pasa el siguiente; el último vuelve al primero. */
export const lonasMarca = [
  { nombre: "Guess", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/guess/Guess.mov" },
  { nombre: "Isabel Marant", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/Isabel/Isabel.mov" },
  { nombre: "Max Mara", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/max-mara/MM_SW_FW26_16_9_horizontal_10.mov" },
  { nombre: "Tom Ford", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/tom-ford/FT_MAN_FW26_16_9_horizontal_6.mov" },
  { nombre: "BOSS", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/boss/Man_Optical_16.9.mov" },
  { nombre: "Marc Jacobs", src: "https://blsvbpqspklyehinkirk.supabase.co/storage/v1/object/public/marcas/marc%20jacobs/FA26_Campaign_Eyewear_Motion_Cutdown_Female_A_10s_16x9.mov" },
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
  "Isabel Marant",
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

/**
 * Cada persona del equipo. La foto es una ruta de `public`, por ejemplo `/img/equipo/nombre.jpg`.
 * Vacío hasta que pasen nombres y fotos: no se inventan.
 */
export type Miembro = {
  nombre: string;
  oficio: string;
  centro: string;
  texto?: string;
  foto?: string;
};

export const miembros: Miembro[] = [];

/** Oficios del equipo. La ficha de cada persona vive en `miembros`. */
export const equipo = [
  {
    titulo: "Óptica y optometría",
    texto: "Ópticos-optometristas colegiados. Graduación, lentes y seguimiento, con formación continua.",
    icono: "vision" as const,
  },
  {
    titulo: "Audiología",
    texto: "Revisión auditiva y adaptación de audífonos en los tres centros de primera Ópticos.",
    icono: "audicion" as const,
  },
  {
    titulo: "Asesoramiento",
    texto: "Más de 3.000 monturas de sol y graduado: el surtido más amplio de La Rioja.",
    icono: "sol" as const,
  },
];

/** Preguntas que la web ya puede responder. El horario no entra: aún no está confirmado. */
export const preguntas = [
  {
    q: "¿Dónde está primera Ópticos?",
    a: "En tres centros de La Rioja: Logroño, en el C.C. Parque Rioja (C/ Tejeras, s/n); Calahorra, en la C/ Mártires, 22; y Arnedo, en la C/ Juan Carlos I, 10.",
  },
  {
    q: "¿Desde cuándo?",
    a: "Desde 1996. El primero de los tres centros abrió ese año en La Rioja.",
  },
  {
    q: "¿Qué se puede hacer en el centro?",
    a: "Revisión visual, gafas graduadas, gafas de sol, lentes de contacto, control de miopía infantil y audiología. Los tres centros ofrecen esos servicios.",
  },
  {
    q: "¿Cómo pido cita?",
    a: "Desde la web, en Pide cita, o por teléfono: Logroño 941 519 264, Calahorra 941 136 610 y Arnedo 941 384 990.",
  },
  {
    q: "¿Cada cuánto conviene revisar la vista?",
    a: "Al menos una vez al año. Para los clientes, la revisión es gratuita en los tres centros.",
  },
  {
    q: "¿Puedo probar las lentillas antes?",
    a: "Sí. Hay una prueba gratuita. Si es la primera vez, en la visita se enseña a ponerlas.",
  },
  {
    q: "¿El Club Primera es de pago?",
    a: "No. El alta es gratis y vale en los tres centros. Puedes sumar beneficiarios y hay garantías de rotura, adaptación y satisfacción.",
  },
];

export const nav = [
  { label: "Servicios", href: "/servicios" },
  { label: "Equipo", href: "/equipo" },
  { label: "Marcas", href: "/marcas" },
  { label: "Centros", href: "/centros" },
  { label: "Club Primera", href: "/club" },
  { label: "Sorteos", href: "/sorteos" },
  { label: "Comunidad", href: "/comunidad" },
];

export const contacto = {
  email: "gestion@primeraopticoslarioja.es",
  telefonoPrincipal: centros[0],
  redes: [
    { nombre: "Instagram", href: "https://www.instagram.com/primera_opticos_la_rioja/", icono: "instagram" as const },
    { nombre: "Facebook", href: "https://www.facebook.com/Primera-%C3%93pticos-918059775011018/", icono: "facebook" as const },
  ],
};
