export type TipoSanta = "clasico" | "gamer" | "pirata" | "chef" | "malvado";

export const TIPOS_SANTA_VALIDOS: readonly TipoSanta[] = [
  "clasico",
  "gamer",
  "pirata",
  "chef",
  "malvado",
];

export interface CartaInput {
  nombre: string;
  ciudad: string;
  pais: string;
  carta: string;
  tipoSanta?: TipoSanta;
}

export interface CartaRegistro extends CartaInput {
  id: string;
  tipoSanta: TipoSanta;
  respuesta: string;
  creadaEn?: string;
  createdAt?: string;
}

type PlantillaRespuesta = (datos: {
  nombre: string;
  ciudad: string;
  extracto: string;
}) => string;

const PLANTILLAS_POR_TIPO: Record<TipoSanta, PlantillaRespuesta[]> = {
  clasico: [
    ({ nombre, ciudad, extracto }) =>
      `¡Jo, jo, jo! Querido/a ${nombre}:\n\n` +
      `Muchas gracias por tu hermosa carta enviada desde ${ciudad}. Los elfos del taller la recibieron entre canciones navideñas y la pusieron enseguida sobre mi escritorio junto a una taza de chocolate caliente.\n\n` +
      `Leí con mucha alegría tus palabras («${extracto}»). Rodolfo ya está practicando su mejor brillo de nariz para iluminar el camino hacia ${ciudad}, mientras revisamos los últimos detalles del trineo.\n\n` +
      `Sigue compartiendo tu luz y amabilidad en esta Navidad. ¡Nos vemos muy pronto bajo el cielo estrellado!`,

    ({ nombre, ciudad, extracto }) =>
      `¡Feliz Navidad, ${nombre}!\n\n` +
      `Desde nuestro rincón nevado en el Polo Norte, te agradezco de corazón por tomarte el tiempo de escribirme desde ${ciudad}. Tus líneas («${extracto}») llenaron de sonrisas a todo el equipo del taller.\n\n` +
      `Los elfos ya están preparando los paquetes con mucho esmero y Rodolfo no deja de repasar el mapa para asegurarse de que el trineo sobrevuele ${ciudad} con puntualidad mágica.\n\n` +
      `Deseo que tu hogar se llene de paz, abrazos y momentos inolvidables en estas fiestas.`,
  ],
  gamer: [
    ({ nombre, ciudad, extracto }) =>
      `¡GG, ${nombre}! ¡Jo, jo, jo!\n\n` +
      `Acabo de recibir tu carta desde el servidor de ${ciudad}. Los elfos devs hicieron pausa en su partida para leer tu mensaje («${extracto}») y nos pareció épico.\n\n` +
      `Rodolfo ya calibró su nariz con RGB al máximo para iluminar la ruta hacia ${ciudad}, mientras cargamos el trineo a 120 FPS con loot navideño.\n\n` +
      `¡Sigue subiendo de nivel en amabilidad y nos vemos en el evento de Nochebuena!`,

    ({ nombre, ciudad, extracto }) =>
      `¡Hola, jugador/a ${nombre}!\n\n` +
      `Tu mensaje desde ${ciudad} («${extracto}») llegó directo al lobby del Polo Norte. ¡Gracias por enviarme tu wishlist!\n\n` +
      `El squad de elfos ya está crafteando los paquetes y Rodolfo tiene listo el trineo con turbo nitro para hacer un speedrun por ${ciudad} esta Navidad.\n\n` +
      `¡Feliz Navidad y muchas partidas legendarias!`,
  ],
  pirata: [
    ({ nombre, ciudad, extracto }) =>
      `¡Ahoy, grumete ${nombre}!\n\n` +
      `Tu carta en botella arribó desde el puerto de ${ciudad}. Mis elfos bucaneros y yo leímos tus palabras («${extracto}») en la cubierta y soltamos un gran ¡Jo, jo, jo!\n\n` +
      `Rodolfo ya vigila el horizonte con su nariz de faro rojo mientras izamos las velas del galeón-trineo rumbo a ${ciudad}.\n\n` +
      `¡Gracias por escribirme, y que los vientos navideños llenen tu hogar de tesoros y alegría!`,

    ({ nombre, ciudad, extracto }) =>
      `¡Saludos marineros, ${nombre} en ${ciudad}!\n\n` +
      `¡Por las barbas de Neptuno! Qué alegría recibir tu mensaje («${extracto}») en el cofre postal del Polo Norte.\n\n` +
      `Los elfos piratas ya amarraron los cofres de regalos al trineo y Rodolfo nos guiará sin perder el rumbo hasta ${ciudad}.\n\n` +
      `¡Brindemos con chocolate caliente por una Navidad aventurera!`,
  ],
  chef: [
    ({ nombre, ciudad, extracto }) =>
      `¡Bon appétit y Feliz Navidad, ${nombre}!\n\n` +
      `Tu carta desde ${ciudad} llegó con un aroma delicioso a ilusión («${extracto}»). ¡Muchas gracias por enviarla a nuestra cocina del Polo Norte!\n\n` +
      `Los elfos pasteleros están horneando galletas de jengibre mientras Rodolfo cata unas zanahorias glaseadas antes de enganchar el trineo rumbo a ${ciudad}.\n\n` +
      `¡Que tu mesa se llene de abrazos, risas y los mejores sabores estas fiestas!`,

    ({ nombre, ciudad, extracto }) =>
      `¡Querido/a comensal ${nombre}!\n\n` +
      `Recibimos tu pedido especial desde ${ciudad} («${extracto}») y lo pusimos en la pizarra principal de nuestro taller gourmet.\n\n` +
      `Entre el batir de los elfos y el brillo de Rodolfo iluminando la despensa, ya tenemos el trineo listo para servir alegría en ${ciudad}.\n\n` +
      `¡Gracias por tu carta y felices fiestas cinco estrellas!`,
  ],
  malvado: [
    ({ nombre, ciudad, extracto }) =>
      `¡Muajaja! ¡Hola, ${nombre}!\n\n` +
      `Así que te atreviste a escribirme desde ${ciudad}... Leí tu cartita («${extracto}») junto a mis elfos rebeldes y debo admitir que casi me convences de no dejarte carbón.\n\n` +
      `Rodolfo ya afila su mirada luminosa y el trineo oscuro sobrevolará ${ciudad} a medianoche. Por esta vez te agradezco la carta... ¡pero pórtate bien o el próximo año habrá doble ración de carbón VIP!\n\n` +
      `¡Jo, jo, jo... o algo así!`,

    ({ nombre, ciudad, extracto }) =>
      `Vaya, vaya... ${nombre} de ${ciudad}.\n\n` +
      `Tu mensaje («${extracto}») interrumpió mi siesta malévola en el Polo Norte. Mis elfos traviesos querían envolverte un calcetín vacío, pero gracias a tu carta decidí perdonarte.\n\n` +
      `Rodolfo y el trineo pasarán sigilosamente por ${ciudad} esta Nochebuena. ¡Disfruta tu Navidad antes de que cambie de opinión!`,
  ],
};

function crearExtracto(carta: string, max = 72): string {
  const limpia = carta.trim().replace(/\s+/g, " ");
  if (limpia.length <= max) return limpia;
  return `${limpia.slice(0, max - 1).trimEnd()}…`;
}

function seleccionarIndice(
  nombre: string,
  ciudad: string,
  carta: string,
  total: number
): number {
  const semilla = `${nombre}|${ciudad}|${carta}`;
  let hash = 0;
  for (let i = 0; i < semilla.length; i++) {
    hash = (hash * 31 + semilla.charCodeAt(i)) >>> 0;
  }
  return hash % total;
}

/**
 * Genera una respuesta cálida y festiva de Santa Claus adaptada al estilo
 * elegido (Gamer, Pirata, Chef o Malvado).
 *
 * Punto de extensión: esta función está aislada intencionalmente para poder
 * reemplazarse en el futuro por una llamada a un modelo de IA (p. ej. Gemini)
 * sin modificar los componentes de UI ni el contrato de la API.
 */
export function generarRespuesta({
  nombre,
  ciudad,
  carta,
  tipoSanta = "clasico",
}: CartaInput): string {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const extracto = crearExtracto(carta);
  const plantillas = PLANTILLAS_POR_TIPO[tipoSanta] ?? PLANTILLAS_POR_TIPO.clasico;
  const indice = seleccionarIndice(nombreLimpio, ciudadLimpia, carta, plantillas.length);
  const plantilla = plantillas[indice];

  return plantilla({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    extracto,
  });
}
