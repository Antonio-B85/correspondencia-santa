import { NextResponse } from "next/server";
import { obtenerCartasFirestore } from "@/lib/firestore";

export const dynamic = "force-dynamic";

const LIMITE_CARTAS = 20;

export async function GET() {
  try {
    const cartas = await obtenerCartasFirestore(LIMITE_CARTAS);
    return NextResponse.json({ cartas }, { status: 200 });
  } catch (err) {
    console.error("Error obteniendo cartas recientes desde Firestore:", err);
    return NextResponse.json(
      { error: "No se pudieron obtener las cartas recientes." },
      { status: 500 }
    );
  }
}
