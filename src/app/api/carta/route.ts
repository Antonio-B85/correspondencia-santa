import { randomUUID } from "node:crypto";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  TIPOS_SANTA_VALIDOS,
  type CartaRegistro,
  type TipoSanta,
} from "@/lib/santa";
import { guardarCartaFirestore } from "@/lib/firestore";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";

const MODELO_GEMINI = "gemini-3.8-flash";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-hr6cm5";

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: "global",
});

const MAX_CARTA_CARACTERES = 500;
const MAX_NOMBRE_CARACTERES = 80;
const MAX_CIUDAD_CARACTERES = 80;
const MAX_PAIS_CARACTERES = 80;

const INSTRUCCION_PERSONALIDAD: Record<TipoSanta, string> = {
  clasico:
    "Eres el Santa Claus clásico, cálido, entrañable y festivo del Polo Norte.",
  gamer:
    "Eres Santa Gamer: hablas con humor gamer amigable (GG, power-up, loot, FPS, RGB), mencionando a los elfos devs y a Rodolfo con su nariz RGB.",
  pirata:
    "Eres el Capitán Santa Pirata: hablas como un alegre pirata navideño (¡Ahoy!, grumete, galeón-trineo, cofres del tesoro) junto a tus elfos bucaneros y Rodolfo el vigía.",
  chef:
    "Eres Santa Chef: hablas con pasión culinaria navideña (galletas de jengibre, chocolate caliente, cocina del Polo Norte, cinco estrellas) junto a tus elfos pasteleros y Rodolfo.",
  malvado:
    "Eres Santa Malvado: tienes un tono pícaro, dramático y juguetón de villano navideño (¡Muajaja!, carbón VIP, elfos rebeldes), pero igual agradeces la carta con humor.",
};

function construirPrompt({
  nombre,
  ciudad,
  pais,
  carta,
  tipoSanta,
}: {
  nombre: string;
  ciudad: string;
  pais: string;
  carta: string;
  tipoSanta: TipoSanta;
}): string {
  const personalidad =
    INSTRUCCION_PERSONALIDAD[tipoSanta] ?? INSTRUCCION_PERSONALIDAD.clasico;

  return `${personalidad}

Responde en español a la siguiente carta enviada a tu buzón del Polo Norte:
- Remitente: ${nombre}
- Ciudad: ${ciudad}
- País: ${pais}
- Carta: "${carta}"

Requisitos de la respuesta:
1. Usa el nombre (${nombre}) y menciona su ciudad (${ciudad}) y país (${pais}).
2. Agradece explícitamente su carta y responde de forma cálida y personalizada a lo que escribió.
3. Menciona a los elfos, a Rodolfo o al trineo de forma natural.
4. Escribe entre 2 y 3 párrafos breves (máximo ~140 palabras), sin incluir firma al final porque la postal ya la muestra aparte.`;
}

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Formato de datos inválido." },
      { status: 400 }
    );
  }

  const { nombre, ciudad, pais, carta, tipoSanta } = body as Record<
    string,
    unknown
  >;

  if (
    typeof nombre !== "string" ||
    typeof ciudad !== "string" ||
    typeof pais !== "string" ||
    typeof carta !== "string"
  ) {
    return NextResponse.json(
      { error: "Los campos nombre, ciudad, país y carta son obligatorios." },
      { status: 400 }
    );
  }

  const tipoElegido: TipoSanta =
    typeof tipoSanta === "string" &&
    (TIPOS_SANTA_VALIDOS as readonly string[]).includes(tipoSanta)
      ? (tipoSanta as TipoSanta)
      : "clasico";

  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const paisLimpio = pais.trim();
  const cartaLimpia = carta.trim();

  if (!nombreLimpio || !ciudadLimpia || !paisLimpio || !cartaLimpia) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, ciudad, país y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (nombreLimpio.length > MAX_NOMBRE_CARACTERES) {
    return NextResponse.json(
      {
        error: `El nombre no puede superar los ${MAX_NOMBRE_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  if (ciudadLimpia.length > MAX_CIUDAD_CARACTERES) {
    return NextResponse.json(
      {
        error: `La ciudad no puede superar los ${MAX_CIUDAD_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  if (paisLimpio.length > MAX_PAIS_CARACTERES) {
    return NextResponse.json(
      {
        error: `El país no puede superar los ${MAX_PAIS_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  try {
    const prompt = construirPrompt({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      pais: paisLimpio,
      carta: cartaLimpia,
      tipoSanta: tipoElegido,
    });

    const result = await ai.models.generateContent({
      model: MODELO_GEMINI,
      contents: prompt,
    });

    const respuesta = result.text?.trim();
    if (!respuesta) {
      return NextResponse.json(
        { error: "Santa no pudo redactar la postal en este momento." },
        { status: 502 }
      );
    }

    const ahoraIso = new Date().toISOString();
    let cartaId: string = randomUUID();

    try {
      cartaId = await guardarCartaFirestore({
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        pais: paisLimpio,
        carta: cartaLimpia,
        tipoSanta: tipoElegido,
        respuesta,
      });
    } catch (firestoreError) {
      console.error("Error guardando la carta en Firestore:", firestoreError);
    }

    const registro: CartaRegistro = {
      id: cartaId,
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      pais: paisLimpio,
      carta: cartaLimpia,
      tipoSanta: tipoElegido,
      respuesta,
      creadaEn: ahoraIso,
      createdAt: ahoraIso,
    };

    guardarCarta(registro);

    return NextResponse.json({ respuesta, carta: registro }, { status: 201 });
  } catch (err) {
    console.error("Error llamando a Vertex AI (@google/genai):", err);
    return NextResponse.json(
      {
        error:
          "No se pudo generar la respuesta de Santa con Vertex AI. Verifica que la API de Vertex AI y los permisos estén activos.",
      },
      { status: 502 }
    );
  }
}
