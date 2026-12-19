import { FieldValue, Firestore, type Timestamp } from "@google-cloud/firestore";
import type { TipoSanta } from "./santa";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-hr6cm5";
const COLECCION_CARTAS = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreSanta?: Firestore;
};

function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreSanta) {
    globalForFirestore.__firestoreSanta = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalForFirestore.__firestoreSanta;
}

export interface CartaFirestoreInput {
  nombre: string;
  ciudad: string;
  pais: string;
  carta: string;
  tipoSanta: TipoSanta;
  respuesta: string;
}

export interface CartaFirestoreItem {
  id: string;
  nombre: string;
  ciudad: string;
  pais: string;
  carta: string;
  tipoSanta: TipoSanta;
  respuesta: string;
  createdAt: string;
}

function serializarCreatedAt(valor: unknown): string {
  if (valor && typeof valor === "object" && "toDate" in valor) {
    const fecha = (valor as Timestamp).toDate();
    return fecha.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date(0).toISOString();
}

/**
 * Guarda una carta en la colección `cartas` de Firestore usando ADC
 * y timestamp del servidor.
 */
export async function guardarCartaFirestore(
  datos: CartaFirestoreInput
): Promise<string> {
  const db = getFirestoreClient();
  const docRef = await db.collection(COLECCION_CARTAS).add({
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    pais: datos.pais,
    carta: datos.carta,
    tipoSanta: datos.tipoSanta,
    respuesta: datos.respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Obtiene las cartas más recientes ordenadas por `createdAt` descendente,
 * devolviendo únicamente id, nombre, ciudad, pais, carta, tipoSanta, respuesta y createdAt.
 */
export async function obtenerCartasFirestore(
  limite = 20
): Promise<CartaFirestoreItem[]> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      pais: typeof data.pais === "string" ? data.pais : "",
      carta: typeof data.carta === "string" ? data.carta : "",
      tipoSanta:
        typeof data.tipoSanta === "string"
          ? (data.tipoSanta as TipoSanta)
          : "clasico",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: serializarCreatedAt(data.createdAt),
    };
  });
}
