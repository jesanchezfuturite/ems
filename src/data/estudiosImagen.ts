// Estudios de imagenología con página propia en /servicios/imagenologia/{slug}.
// Para agregar un estudio (por ejemplo mastografía) basta con sumar una entrada a ESTUDIOS.

export interface Estudio {
  slug: string;
  nombre: string;
  /** Con artículo, para frases: "la resonancia magnética", "los rayos X". */
  conArticulo: string;
  queEs: string;
  icon: string;
  resumen: string;
  description: string;
  definition: string;
  usos: { icon: string; name: string; desc: string }[];
  preparacion: string[];
  datos: { icon: string; label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export const ESTUDIOS: Estudio[] = [
  {
    slug: "resonancia-magnetica",
    nombre: "Resonancia Magnética",
    conArticulo: "la resonancia magnética",
    queEs: "¿Qué es la resonancia magnética?",
    icon: "ph-magnet",
    resumen: "Imágenes detalladas de cerebro, columna, articulaciones y órganos, sin radiación.",
    description: "Resonancia magnética en Monterrey para estudiar cerebro, columna, articulaciones y órganos internos con gran detalle y sin radiación. Agenda tu estudio.",
    definition: "La resonancia magnética (RM) es un estudio de imagen que usa un campo magnético y ondas de radio para obtener imágenes muy detalladas del interior del cuerpo. No utiliza radiación, por lo que es especialmente útil para estudiar tejidos blandos como el cerebro, la médula espinal, los ligamentos, los músculos y algunos órganos. Lo indica tu médico cuando necesita más detalle del que ofrecen otros estudios.",
    usos: [
      { icon: "ph-brain", name: "Cerebro y sistema nervioso", desc: "Valoración de dolores de cabeza persistentes, mareos, crisis convulsivas o seguimiento neurológico." },
      { icon: "ph-person-simple", name: "Columna vertebral", desc: "Estudio de hernias de disco, compresión de nervios y dolor de espalda o cuello." },
      { icon: "ph-bone", name: "Articulaciones", desc: "Lesiones de rodilla, hombro, cadera o tobillo: ligamentos, meniscos y tendones." },
      { icon: "ph-heartbeat", name: "Abdomen y pelvis", desc: "Estudio de órganos como hígado, páncreas, riñones, útero o próstata, según indicación médica." },
    ],
    preparacion: [
      "Retira joyas, relojes y cualquier objeto metálico antes del estudio.",
      "Avisa si tienes marcapasos, implantes, prótesis, clips o fragmentos metálicos en el cuerpo.",
      "Informa si estás embarazada o crees que podrías estarlo.",
      "Si el estudio lleva contraste, te indicaremos si necesitas ayuno y te preguntaremos por alergias y función renal.",
      "Avisa si sientes ansiedad en espacios cerrados para preparar tu estudio con anticipación.",
    ],
    datos: [
      { icon: "ph-clock", label: "Duración aproximada", value: "De 20 a 60 minutos, según la zona a estudiar." },
      { icon: "ph-radioactive", label: "Radiación", value: "No utiliza radiación." },
      { icon: "ph-drop", label: "Contraste", value: "Solo en algunos estudios, cuando tu médico lo indica." },
    ],
    faqs: [
      { q: "¿La resonancia magnética duele?", a: "No. Es un estudio indoloro; solo debes permanecer quieto mientras se toman las imágenes. El equipo hace ruidos fuertes, por lo que se te dará protección para los oídos." },
      { q: "¿Qué diferencia hay entre una resonancia y una tomografía?", a: "La resonancia usa un campo magnético y no emite radiación; ofrece más detalle en tejidos blandos. La tomografía usa rayos X, es más rápida y es muy útil en urgencias, tórax y huesos. Tu médico elige el estudio según lo que necesita ver." },
      { q: "¿Puedo hacerme una resonancia si tengo un implante metálico?", a: "Depende del tipo de implante. Antes del estudio se revisa tu caso; avísanos siempre si tienes marcapasos, prótesis, clips quirúrgicos u otro implante." },
    ],
  },
  {
    slug: "tomografia",
    nombre: "Tomografía Computarizada",
    conArticulo: "la tomografía computarizada",
    queEs: "¿Qué es la tomografía computarizada?",
    icon: "ph-disc",
    resumen: "Cortes del cuerpo en minutos para urgencias, tórax, abdomen y huesos.",
    description: "Tomografía computarizada (TAC) en Monterrey: estudio rápido para valorar tórax, abdomen, cabeza y huesos, con apoyo a urgencias. Agenda tu estudio.",
    definition: "La tomografía computarizada (TAC o TC) es un estudio que usa rayos X y una computadora para obtener imágenes del cuerpo en cortes, como si fueran rebanadas. Es rápida y muestra con claridad huesos, pulmones, vasos sanguíneos y órganos del abdomen, por lo que se usa con frecuencia en urgencias y en el diagnóstico de muchas enfermedades.",
    usos: [
      { icon: "ph-first-aid-kit", name: "Urgencias y traumatismos", desc: "Valoración rápida de golpes en la cabeza, accidentes y dolor abdominal agudo." },
      { icon: "ph-wind", name: "Tórax y pulmones", desc: "Estudio de infecciones, nódulos pulmonares y otras enfermedades respiratorias." },
      { icon: "ph-heartbeat", name: "Abdomen y pelvis", desc: "Detección de piedras en el riñón, apendicitis y otros padecimientos abdominales." },
      { icon: "ph-bone", name: "Huesos y columna", desc: "Fracturas complejas y planeación de cirugías ortopédicas." },
    ],
    preparacion: [
      "Si el estudio lleva contraste, puede requerir ayuno de algunas horas; te daremos las indicaciones al agendar.",
      "Informa si tienes alergia a medios de contraste, diabetes o problemas en los riñones.",
      "Avisa si estás embarazada o crees que podrías estarlo.",
      "Retira objetos metálicos de la zona a estudiar.",
    ],
    datos: [
      { icon: "ph-clock", label: "Duración aproximada", value: "Unos minutos en el equipo; más tiempo si lleva contraste." },
      { icon: "ph-radioactive", label: "Radiación", value: "Usa rayos X en la dosis necesaria para el estudio." },
      { icon: "ph-drop", label: "Contraste", value: "En algunos estudios, oral o intravenoso, según indicación médica." },
    ],
    faqs: [
      { q: "¿Es peligrosa la radiación de una tomografía?", a: "La tomografía usa radiación, pero en la dosis necesaria para obtener el diagnóstico. Se realiza solo cuando el beneficio para tu salud lo justifica. Si estás embarazada, avísanos antes del estudio." },
      { q: "¿Qué es el medio de contraste?", a: "Es una sustancia que se toma o se aplica en la vena para que algunos órganos y vasos sanguíneos se vean mejor. Antes de aplicarlo se te pregunta por alergias y por tu función renal." },
      { q: "¿Cuánto tarda la tomografía?", a: "El estudio en el equipo dura solo unos minutos. Si lleva contraste, considera tiempo adicional para la preparación." },
    ],
  },
  {
    slug: "ultrasonido",
    nombre: "Ultrasonido",
    conArticulo: "el ultrasonido",
    queEs: "¿Qué es el ultrasonido?",
    icon: "ph-waves",
    resumen: "Estudio sin radiación para abdomen, embarazo, tiroides y circulación.",
    description: "Ultrasonido en Monterrey: abdominal, obstétrico, de tiroides, de mama y Doppler vascular. Estudio rápido y sin radiación. Agenda tu cita.",
    definition: "El ultrasonido (o ecografía) es un estudio que usa ondas de sonido para formar imágenes de órganos y tejidos en tiempo real. No utiliza radiación, por lo que es seguro durante el embarazo y puede repetirse las veces que sea necesario. El ultrasonido Doppler permite además ver cómo circula la sangre por arterias y venas.",
    usos: [
      { icon: "ph-heartbeat", name: "Abdominal", desc: "Hígado, vesícula, riñones, páncreas y bazo; por ejemplo, para detectar piedras en la vesícula." },
      { icon: "ph-baby", name: "Obstétrico", desc: "Seguimiento del embarazo y del desarrollo del bebé." },
      { icon: "ph-user-focus", name: "Tiroides, cuello y mama", desc: "Valoración de nódulos y otras alteraciones de tejidos blandos." },
      { icon: "ph-drop", name: "Doppler vascular", desc: "Circulación en arterias y venas: várices, trombosis y otros problemas vasculares." },
    ],
    preparacion: [
      "Para ultrasonido abdominal suele pedirse ayuno de algunas horas.",
      "Para ultrasonido pélvico puede indicarse llegar con la vejiga llena.",
      "Usa ropa cómoda que permita descubrir la zona a estudiar.",
      "Te daremos las indicaciones exactas según el tipo de ultrasonido al agendar.",
    ],
    datos: [
      { icon: "ph-clock", label: "Duración aproximada", value: "De 15 a 45 minutos, según el tipo de estudio." },
      { icon: "ph-radioactive", label: "Radiación", value: "No utiliza radiación." },
      { icon: "ph-drop", label: "Contraste", value: "No lo requiere." },
    ],
    faqs: [
      { q: "¿El ultrasonido es seguro durante el embarazo?", a: "Sí. No utiliza radiación, por lo que es el estudio de imagen habitual para el seguimiento del embarazo." },
      { q: "¿Necesito ayuno para un ultrasonido?", a: "Depende del tipo. El abdominal suele requerir ayuno y el pélvico, vejiga llena. Al agendar te diremos la preparación exacta." },
      { q: "¿Qué es un ultrasonido Doppler?", a: "Es un ultrasonido que, además de la imagen, mide el flujo de la sangre en arterias y venas. Se usa para estudiar várices, trombosis y otros problemas de circulación." },
    ],
  },
  {
    slug: "rayos-x",
    nombre: "Rayos X",
    conArticulo: "los rayos X",
    queEs: "¿Qué son los rayos X?",
    icon: "ph-skeleton",
    resumen: "Radiografía digital para huesos, tórax y articulaciones, con resultados rápidos.",
    description: "Rayos X en Monterrey: radiografía digital de tórax, huesos y articulaciones para diagnóstico rápido de fracturas e infecciones. Agenda tu estudio.",
    definition: "La radiografía o estudio de rayos X es el estudio de imagen más común. Usa una pequeña cantidad de radiación para obtener imágenes de huesos, pulmones y algunas estructuras del cuerpo. Es rápido, sencillo y muy útil para diagnosticar fracturas, infecciones pulmonares y problemas en las articulaciones.",
    usos: [
      { icon: "ph-bone", name: "Fracturas y lesiones", desc: "Valoración de golpes, caídas y lesiones deportivas." },
      { icon: "ph-wind", name: "Tórax", desc: "Estudio de pulmones y corazón: neumonía, tos persistente y valoraciones preoperatorias." },
      { icon: "ph-person-simple", name: "Columna y articulaciones", desc: "Dolor de espalda, desgaste articular y seguimiento de padecimientos ortopédicos." },
      { icon: "ph-tooth", name: "Senos paranasales y otras regiones", desc: "Otros estudios simples según la indicación de tu médico." },
    ],
    preparacion: [
      "En la mayoría de los casos no se necesita preparación especial.",
      "Retira joyas y objetos metálicos de la zona a estudiar.",
      "Avisa si estás embarazada o crees que podrías estarlo.",
    ],
    datos: [
      { icon: "ph-clock", label: "Duración aproximada", value: "Unos minutos." },
      { icon: "ph-radioactive", label: "Radiación", value: "Dosis baja, la necesaria para el estudio." },
      { icon: "ph-drop", label: "Contraste", value: "No en la radiografía simple." },
    ],
    faqs: [
      { q: "¿Necesito cita para una radiografía?", a: "Te recomendamos agendar para reducir tu tiempo de espera. Lleva la orden de tu médico si la tienes." },
      { q: "¿Los rayos X son peligrosos?", a: "Una radiografía usa una dosis baja de radiación y se realiza cuando tu médico la considera necesaria. Si estás embarazada, avísanos antes del estudio." },
      { q: "¿Cuándo es mejor una radiografía y cuándo una tomografía?", a: "La radiografía es el primer estudio para fracturas y pulmones por ser rápida y sencilla. La tomografía se usa cuando se necesita más detalle. Tu médico decide cuál es el adecuado." },
    ],
  },
];
