import type { CartaRegistro } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalStore = globalThis as typeof globalThis & {
  __cartasSanta?: CartaRegistro[];
};

function obtenerLista(): CartaRegistro[] {
  if (!globalStore.__cartasSanta) {
    globalStore.__cartasSanta = [];
  }
  return globalStore.__cartasSanta;
}

export function guardarCarta(registro: CartaRegistro): CartaRegistro {
  const lista = obtenerLista();
  lista.unshift(registro);
  if (lista.length > MAX_CARTAS_EN_MEMORIA) {
    lista.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...obtenerLista()];
}
