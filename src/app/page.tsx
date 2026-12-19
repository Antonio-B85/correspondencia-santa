"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Globe,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Stamp,
  User,
} from "lucide-react";
import type { CartaRegistro, TipoSanta } from "@/lib/santa";
import {
  AnimacionEnvioCarta,
  type EstadoAnimacionEnvio,
} from "@/components/AnimacionEnvioCarta";
import { FondoPoloNorte } from "@/components/FondoPoloNorte";
import { NieveSutil } from "@/components/NieveSutil";
import { TrineoSanta } from "@/components/TrineoSanta";

type TabBuzon = "postal" | "recientes";

const MAX_CARACTERES = 500;

interface TemaSanta {
  nombre: string;
  insignia: string;
  titulo: string;
  subtitulo: string;
  tituloFormulario: string;
  subtituloFormulario: string;
  textoBoton: string;
  textoCargando: string;
  selloLinea1: string;
  selloLinea2: string;
  selloSub: string;
  firma: string;
  sugerencias: string[];
  colorAcento: string;
  colorAcentoHover: string;
  colorSecundario: string;
  colorSecundarioHover: string;
  colorTextoAcento: string;
}

const TEMAS_SANTA: Record<TipoSanta, TemaSanta> = {
  clasico: {
    nombre: "Santa Clásico",
    insignia: "Servicio Postal del Polo Norte",
    titulo: "La Correspondencia de Santa",
    subtitulo:
      "Escribe tus deseos navideños y los elfos llevarán tu carta directamente al escritorio de Santa para responderte con una postal festiva.",
    tituloFormulario: "Escribe tu carta",
    subtituloFormulario: "Completa los datos para enviarla al Polo Norte",
    textoBoton: "Enviar carta al Polo Norte",
    textoCargando: "Los elfos están entregando tu carta...",
    selloLinea1: "Polo",
    selloLinea2: "Norte",
    selloSub: "OFICIAL",
    firma: "Santa Claus, Polo Norte",
    sugerencias: [
      "Este año me esforcé mucho y deseo salud, alegría y momentos inolvidables para mi familia.",
      "Querido Santa, quiero agradecer por todo lo vivido este año y pedir un abrazo lleno de paz para mi hogar.",
      "¿Cómo están Rodolfo y los elfos en el taller? Me encantaría que pasaran por mi ciudad esta Nochebuena.",
      "Mi mayor deseo esta Navidad es compartir tiempo bonito con las personas que quiero.",
    ],
    colorAcento: "#6E1118",
    colorAcentoHover: "#550C12",
    colorSecundario: "#133828",
    colorSecundarioHover: "#0D281C",
    colorTextoAcento: "#6E1118",
  },
  gamer: {
    nombre: "Santa Gamer",
    insignia: "Servidor Postal del Polo Norte • GG",
    titulo: "La Correspondencia de Santa Gamer",
    subtitulo:
      "Envía tu wishlist al Polo Norte y el team de elfos devs te responderá con una postal épica.",
    tituloFormulario: "Escribe tu wishlist",
    subtituloFormulario: "Completa los datos para enviarla al servidor del Polo Norte",
    textoBoton: "Enviar carta al Polo Norte (Press Start)",
    textoCargando: "Cargando loot navideño...",
    selloLinea1: "Polo",
    selloLinea2: "Norte",
    selloSub: "LVL 99",
    firma: "Santa Gamer, Polo Norte",
    sugerencias: [
      "Este año subí de nivel en amabilidad y deseo salud, alegría y buenas partidas para mi familia.",
      "Querido Santa Gamer, gracias por las aventuras de este año. ¿Cómo van los FPS del trineo?",
      "¿Rodolfo sigue con su nariz RGB al máximo? Espero que pasen por mi ciudad esta Nochebuena.",
      "Mi mayor deseo esta Navidad es compartir tiempo épico con las personas que quiero.",
      "¡Feliz Navidad, Santa Gamer! ¿Qué juego cooperativo me recomiendas para jugar en familia estas fiestas?",
      "Te mando un power-up de energía para ti y los elfos devs en esta maratón de Nochebuena.",
    ],
    colorAcento: "#4338CA",
    colorAcentoHover: "#312E81",
    colorSecundario: "#0F766E",
    colorSecundarioHover: "#115E59",
    colorTextoAcento: "#3730A3",
  },
  pirata: {
    nombre: "Santa Pirata",
    insignia: "Flota Postal de los Siete Mares",
    titulo: "El Correo del Capitán Santa Pirata",
    subtitulo:
      "Lanza tu mensaje en botella rumbo al Polo Norte y el Capitán Santa te responderá desde su galeón.",
    tituloFormulario: "Mensaje en botella",
    subtituloFormulario: "Escribe tus deseos antes de zarpar hacia el Polo Norte",
    textoBoton: "Zarpar carta al Polo Norte",
    textoCargando: "Los elfos bucaneros están navegando...",
    selloLinea1: "Alta",
    selloLinea2: "Mar",
    selloSub: "TESORO",
    firma: "Capitán Santa Pirata, Polo Norte",
    sugerencias: [
      "¡Ahoy Capitán Santa! Este año navegué con buen rumbo y deseo salud y tesoros de alegría.",
      "Querido Santa Pirata, agradezco todas las aventuras vividas y pido paz para mi tripulación.",
      "¿Cómo están los elfos bucaneros y Rodolfo el vigía? Los esperamos en nuestro puerto.",
      "Mi mayor tesoro esta Navidad es compartir risas con mi familia.",
      "¡A toda vela hacia la Nochebuena! Ojalá el galeón-trineo fondee cerca de mi casa este año.",
      "Te dejo un mapa secreto con galletas recién horneadas junto a la chimenea, Capitán.",
    ],
    colorAcento: "#7F1D1D",
    colorAcentoHover: "#5C1212",
    colorSecundario: "#0F4C5C",
    colorSecundarioHover: "#0B3945",
    colorTextoAcento: "#7F1D1D",
  },
  chef: {
    nombre: "Santa Chef",
    insignia: "Horno Oficial del Polo Norte",
    titulo: "La Cocina Postal de Santa Chef",
    subtitulo:
      "Manda tu pedido recién salido del corazón y Santa Chef te responderá entre galletas de jengibre.",
    tituloFormulario: "Tu pedido navideño",
    subtituloFormulario: "Prepara tu carta con los mejores ingredientes de ilusión",
    textoBoton: "Hornear y enviar al Polo Norte",
    textoCargando: "Los elfos pasteleros están horneando tu respuesta...",
    selloLinea1: "Polo",
    selloLinea2: "Norte",
    selloSub: "5 ★",
    firma: "Santa Chef, Polo Norte",
    sugerencias: [
      "Querido Santa Chef, deseo una receta llena de salud, abrazos y momentos dulces para mi familia.",
      "Quiero agradecer por todo lo vivido este año y pedir una mesa llena de paz en mi hogar.",
      "¿Cómo están los elfos pasteleros y Rodolfo? Me encantaría que probaran galletas en mi ciudad.",
      "Mi plato favorito esta Navidad es compartir tiempo bonito con quienes más quiero.",
      "¿Cuál es el ingrediente secreto de tu chocolate caliente del Polo Norte, Santa Chef?",
      "Te dejaremos leche tibia y galletas caseras junto al árbol para recargar energías.",
    ],
    colorAcento: "#881337",
    colorAcentoHover: "#6B0F2B",
    colorSecundario: "#14532D",
    colorSecundarioHover: "#0F3E21",
    colorTextoAcento: "#881337",
  },
  malvado: {
    nombre: "Santa Malvado",
    insignia: "Correo Oscuro del Polo Norte",
    titulo: "La Correspondencia de Santa Malvado",
    subtitulo:
      "¿Te atreves a escribirle al Santa más travieso? Cuidado con pedir carbón por error...",
    tituloFormulario: "Carta bajo tu riesgo",
    subtituloFormulario: "Convence a Santa Malvado de no enviarte carbón VIP",
    textoBoton: "Enviar carta bajo tu propio riesgo",
    textoCargando: "Los elfos rebeldes están evaluando tu destino...",
    selloLinea1: "Polo",
    selloLinea2: "Norte",
    selloSub: "CARBÓN",
    firma: "Santa Malvado, Polo Norte",
    sugerencias: [
      "Querido Santa Malvado, prometo que me porté bien (casi todo el año) y merezco un regalo épico.",
      "¡No me dejes carbón! Este año ayudé mucho en casa y deseo alegría para mi familia.",
      "¿Tus elfos traviesos y Rodolfo ya planearon su ruta oscura por mi ciudad?",
      "Aunque seas malvado, sé que en el fondo te encanta repartir sonrisas en Navidad.",
      "Si me dejas carbón VIP, al menos que sirva para hacer un buen asado navideño en familia.",
      "Prometo no contarle a nadie que en secreto disfrutas los villancicos, Santa Malvado.",
    ],
    colorAcento: "#2E1065",
    colorAcentoHover: "#1E0A45",
    colorSecundario: "#991B1B",
    colorSecundarioHover: "#7F1D1D",
    colorTextoAcento: "#4C1D95",
  },
};

function formatearFecha(iso?: string): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [pais, setPais] = useState("");
  const [carta, setCarta] = useState("");
  const [esSugerencia, setEsSugerencia] = useState(false);
  const [tipoSanta, setTipoSanta] = useState<TipoSanta>("clasico");

  const [tabActiva, setTabActiva] = useState<TabBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [estadoAnimacionEnvio, setEstadoAnimacionEnvio] =
    useState<EstadoAnimacionEnvio | null>(null);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [postalActiva, setPostalActiva] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);

  const temaActual = TEMAS_SANTA[tipoSanta];
  const temaPostal = postalActiva
    ? TEMAS_SANTA[postalActiva.tipoSanta] ?? temaActual
    : temaActual;

  async function cargarCartasRecientes() {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaRegistro[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintenta al enviar
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    cargarCartasRecientes();
  }, []);

  function aplicarSugerencia(texto: string) {
    setError(null);
    setCarta(texto.slice(0, MAX_CARACTERES));
    setEsSugerencia(true);
  }

  function cambiarTipoSanta(nuevoTipo: TipoSanta) {
    setTipoSanta(nuevoTipo);
    if (esSugerencia) {
      setCarta("");
      setEsSugerencia(false);
    }
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const paisLimpio = pais.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !paisLimpio || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, ciudad, país y tu carta para Santa antes de enviarla."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARACTERES) {
      setError(`Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`);
      return;
    }

    setEnviando(true);
    setEstadoAnimacionEnvio("enviando");
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          pais: paisLimpio,
          carta: cartaLimpia,
          tipoSanta,
        }),
      });

      const data = (await res.json()) as {
        respuesta?: string;
        carta?: CartaRegistro;
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;
      if (!res.ok || !respuestaTexto) {
        setError(
          data.error ?? "No pudimos entregar tu carta al Polo Norte. Intenta de nuevo."
        );
        setEstadoAnimacionEnvio(null);
        setEnviando(false);
        return;
      }

      const registroPostal: CartaRegistro = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        pais: paisLimpio,
        carta: cartaLimpia,
        tipoSanta,
        respuesta: respuestaTexto,
        creadaEn: new Date().toISOString(),
      };

      setPostalActiva({ ...registroPostal, respuesta: respuestaTexto });
      setCartasRecientes((prev) => [
        registroPostal,
        ...prev.filter((item) => item.id !== registroPostal.id),
      ]);
      setCarta("");
      setEsSugerencia(false);
      setEstadoAnimacionEnvio("completado");
    } catch {
      setError("Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo.");
      setEstadoAnimacionEnvio(null);
      setEnviando(false);
    }
  }

  function cerrarAnimacionEnvio() {
    setEstadoAnimacionEnvio(null);
    setEnviando(false);
  }

  return (
    <div className="cielo-polo-norte relative min-h-screen overflow-x-hidden text-[#261813]">
      <FondoPoloNorte />
      <NieveSutil />
      <TrineoSanta tipoSanta={tipoSanta} />
      {estadoAnimacionEnvio && (
        <AnimacionEnvioCarta
          estado={estadoAnimacionEnvio}
          tipoSanta={tipoSanta}
          onAceptar={cerrarAnimacionEnvio}
        />
      )}

      <header className="relative z-10 border-b border-[#C59B38]/40 bg-[#091529]/80 shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#FBF5E8] uppercase transition-colors"
              style={{ backgroundColor: temaActual.colorSecundario }}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E5C158]" aria-hidden="true" />
              {temaActual.insignia}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#FFFDF8] sm:text-4xl">
              {temaActual.titulo}
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E6D7BE]">
            {temaActual.subtitulo}
          </p>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="rounded-2xl border border-[#C59B38]/75 bg-[#FBF5E8] p-6 shadow-md ring-1 ring-[#6E1118]/10 sm:p-7 lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-2.5 border-b border-[#D5BC8E] pb-4">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C59B38] text-[#FBF5E8] transition-colors"
                style={{ backgroundColor: temaActual.colorAcento }}
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="titulo-formulario"
                  className="font-serif text-xl font-bold text-[#261813]"
                >
                  {temaActual.tituloFormulario}
                </h2>
                <p className="text-xs text-[#5A4236]">
                  {temaActual.subtituloFormulario}
                </p>
              </div>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-sm font-semibold text-[#261813]"
                >
                  Tu nombre
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C5812]"
                    aria-hidden="true"
                  />
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Sofía Martínez"
                    className="w-full rounded-xl border border-[#C59B38]/80 bg-[#FFFDF8] py-2.5 pr-3.5 pl-10 text-sm text-[#261813] placeholder:text-[#7B6456] focus:border-[#6E1118] focus:ring-2 focus:ring-[#6E1118]/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ciudad"
                  className="mb-1.5 block text-sm font-semibold text-[#261813]"
                >
                  Tu ciudad
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C5812]"
                    aria-hidden="true"
                  />
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ej. Santiago, Madrid, Bogotá..."
                    className="w-full rounded-xl border border-[#C59B38]/80 bg-[#FFFDF8] py-2.5 pr-3.5 pl-10 text-sm text-[#261813] placeholder:text-[#7B6456] focus:border-[#6E1118] focus:ring-2 focus:ring-[#6E1118]/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pais"
                  className="mb-1.5 block text-sm font-semibold text-[#261813]"
                >
                  Tu país
                </label>
                <div className="relative">
                  <Globe
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C5812]"
                    aria-hidden="true"
                  />
                  <input
                    id="pais"
                    name="pais"
                    type="text"
                    required
                    maxLength={80}
                    value={pais}
                    onChange={(e) => setPais(e.target.value)}
                    placeholder="Ej. Chile, España, México..."
                    className="w-full rounded-xl border border-[#C59B38]/80 bg-[#FFFDF8] py-2.5 pr-3.5 pl-10 text-sm text-[#261813] placeholder:text-[#7B6456] focus:border-[#6E1118] focus:ring-2 focus:ring-[#6E1118]/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-[#261813]"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-semibold ${
                      carta.length >= MAX_CARACTERES
                        ? "text-[#6E1118]"
                        : "text-[#5A4236]"
                    }`}
                  >
                    {carta.length} / {MAX_CARACTERES}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  required
                  rows={5}
                  maxLength={MAX_CARACTERES}
                  value={carta}
                  onChange={(e) => {
                    setCarta(e.target.value);
                    setEsSugerencia(false);
                  }}
                  placeholder="Querido Santa, este año..."
                  className="w-full resize-y rounded-xl border border-[#C59B38]/80 bg-[#FFFDF8] px-3.5 py-2.5 text-sm leading-relaxed text-[#261813] placeholder:text-[#7B6456] focus:border-[#6E1118] focus:ring-2 focus:ring-[#6E1118]/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tipoSanta"
                  className="mb-1.5 block text-sm font-semibold text-[#261813]"
                >
                  Tipo de Santa
                </label>
                <select
                  id="tipoSanta"
                  name="tipoSanta"
                  value={tipoSanta}
                  onChange={(e) => cambiarTipoSanta(e.target.value as TipoSanta)}
                  className="w-full cursor-pointer rounded-xl border border-[#C59B38]/80 bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-medium text-[#261813] focus:border-[#6E1118] focus:ring-2 focus:ring-[#6E1118]/20 focus:outline-none"
                >
                  <option value="clasico">Santa Clásico</option>
                  <option value="gamer">Santa Gamer</option>
                  <option value="pirata">Santa Pirata</option>
                  <option value="chef">Santa Chef</option>
                  <option value="malvado">Santa Malvado</option>
                </select>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold tracking-wide text-[#7C5812] uppercase">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {temaActual.sugerencias.slice(0, 4).map((sugerencia, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => aplicarSugerencia(sugerencia)}
                      className="cursor-pointer rounded-full border border-[#C59B38]/80 bg-[#F4E8D1] px-3 py-1.5 text-left text-xs font-medium text-[#261813] transition hover:border-[#133828] hover:bg-[#133828] hover:text-[#FBF5E8]"
                    >
                      {sugerencia.slice(0, 42)}…
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#6E1118]/40 bg-[#6E1118]/10 px-4 py-3 text-sm font-semibold text-[#6E1118]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                style={{ backgroundColor: temaActual.colorAcento }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C59B38]/80 px-5 py-3 text-sm font-semibold text-[#FFFDF8] shadow-sm transition hover:opacity-90 focus:ring-2 focus:ring-[#C59B38] focus:outline-none disabled:cursor-not-allowed disabled:opacity-75"
              >
                {enviando ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    {temaActual.textoCargando}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />
                    {temaActual.textoBoton}
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-label="Buzón postal navideño"
            className="rounded-2xl border border-[#C59B38]/75 bg-[#FBF5E8] p-6 shadow-md ring-1 ring-[#133828]/10 sm:p-7 lg:col-span-7"
          >
            <div
              role="tablist"
              aria-label="Vistas del buzón"
              className="mb-6 flex flex-wrap gap-2 border-b border-[#D5BC8E] pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tabActiva === "postal"}
                onClick={() => setTabActiva("postal")}
                style={
                  tabActiva === "postal"
                    ? { backgroundColor: temaActual.colorSecundario }
                    : undefined
                }
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  tabActiva === "postal"
                    ? "border border-[#C59B38]/70 text-[#FFFDF8] shadow-xs"
                    : "border border-[#D5BC8E] bg-[#F4E8D1] text-[#261813] hover:border-[#C59B38] hover:bg-[#EAD9BA]"
                }`}
              >
                <Stamp
                  className={`h-4 w-4 ${
                    tabActiva === "postal" ? "text-[#E5C158]" : "text-[#6E1118]"
                  }`}
                  aria-hidden="true"
                />
                Postal de Santa
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tabActiva === "recientes"}
                onClick={() => {
                  setTabActiva("recientes");
                  cargarCartasRecientes();
                }}
                style={
                  tabActiva === "recientes"
                    ? { backgroundColor: temaActual.colorSecundario }
                    : undefined
                }
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  tabActiva === "recientes"
                    ? "border border-[#C59B38]/70 text-[#FFFDF8] shadow-xs"
                    : "border border-[#D5BC8E] bg-[#F4E8D1] text-[#261813] hover:border-[#C59B38] hover:bg-[#EAD9BA]"
                }`}
              >
                <Mail
                  className={`h-4 w-4 ${
                    tabActiva === "recientes" ? "text-[#E5C158]" : "text-[#6E1118]"
                  }`}
                  aria-hidden="true"
                />
                Cartas recientes
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    tabActiva === "recientes"
                      ? "bg-[#C59B38]/30 text-[#FFFDF8]"
                      : "bg-[#D5BC8E]/70 text-[#261813]"
                  }`}
                >
                  {cartasRecientes.length}
                </span>
              </button>
            </div>

            {tabActiva === "postal" ? (
              enviando ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C59B38] bg-[#F4E8D1]/70 p-8 text-center">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C59B38] bg-[#FBF5E8]"
                    style={{ color: temaActual.colorTextoAcento }}
                  >
                    <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
                  </div>
                  <p
                    className="mt-4 font-serif text-xl font-bold"
                    style={{ color: temaActual.colorTextoAcento }}
                  >
                    {temaActual.textoCargando}
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-[#4D382E]">
                    Rodolfo prepara el trineo mientras {temaActual.nombre} sella tu postal
                    desde el Polo Norte.
                  </p>
                </div>
              ) : postalActiva ? (
                <article className="postal-perforada overflow-hidden rounded-2xl border-2 border-[#C59B38] shadow-md">
                  <div className="borde-postal h-3 w-full" aria-hidden="true" />
                  <div className="p-6 sm:p-9">
                    <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-[#D5BC8E] pb-5">
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.2em] text-[#133828] uppercase">
                          Tarjeta Postal • {temaPostal.nombre}
                        </p>
                        <h3
                          className="mt-1 font-serif text-2xl font-bold"
                          style={{ color: temaPostal.colorTextoAcento }}
                        >
                          Para: {postalActiva.nombre}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#4D382E]">
                          Destino: {postalActiva.ciudad}
                          {postalActiva.pais ? `, ${postalActiva.pais}` : ""} •{" "}
                          {formatearFecha(postalActiva.createdAt ?? postalActiva.creadaEn)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border border-[#6E1118]/45 text-[9px] font-bold tracking-wider text-[#6E1118]/75 uppercase sm:flex"
                        >
                          <span>Polo</span>
                          <span>Norte</span>
                          <span>25 Dic</span>
                        </div>
                        <div className="sello-postal flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-sm bg-[#FBF5E8] p-1 text-center text-[#6E1118]">
                          <Stamp className="h-5 w-5 text-[#7C5812]" aria-hidden="true" />
                          <span className="mt-1 text-[9px] font-bold leading-tight tracking-wide uppercase">
                            {temaPostal.selloLinea1}
                            <br />
                            {temaPostal.selloLinea2}
                          </span>
                          <span className="mt-0.5 text-[8px] font-semibold text-[#133828]">
                            {temaPostal.selloSub}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="fuente-manuscrita space-y-4 text-base leading-8 whitespace-pre-line text-[#261813] sm:text-[17px]">
                      {postalActiva.respuesta}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5BC8E] pt-4">
                      <button
                        type="button"
                        onClick={() => setPostalActiva(null)}
                        style={{ backgroundColor: temaActual.colorSecundario }}
                        className="cursor-pointer rounded-xl border border-[#C59B38]/70 px-4 py-2 text-xs font-semibold text-[#FFFDF8] shadow-xs transition hover:opacity-90 focus:ring-2 focus:ring-[#C59B38] focus:outline-none"
                      >
                        Cerrar Postal
                      </button>
                      <p
                        className="fuente-manuscrita ml-auto text-xl font-bold"
                        style={{ color: temaPostal.colorTextoAcento }}
                      >
                        {temaPostal.firma}
                      </p>
                    </div>
                  </div>
                  <div className="borde-postal h-3 w-full" aria-hidden="true" />
                </article>
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C59B38] bg-[#F4E8D1]/65 p-8 text-center">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C59B38] text-[#E5C158]"
                    style={{ backgroundColor: temaActual.colorSecundario }}
                  >
                    <Stamp className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#261813]">
                    Tu buzón navideño está listo
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4D382E]">
                    Completa el formulario de la izquierda, elige a{" "}
                    <strong
                      className="font-semibold"
                      style={{ color: temaActual.colorTextoAcento }}
                    >
                      {temaActual.nombre}
                    </strong>{" "}
                    y presiona{" "}
                    <strong className="font-semibold text-[#6E1118]">
                      &ldquo;{temaActual.textoBoton}&rdquo;
                    </strong>{" "}
                    para recibir tu postal aquí.
                  </p>
                </div>
              )
            ) : cargandoRecientes ? (
              <div className="flex min-h-[280px] items-center justify-center text-sm text-[#4D382E]">
                <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#6E1118]" aria-hidden="true" />
                Cargando cartas recientes...
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C59B38] bg-[#F4E8D1]/65 p-8 text-center">
                <p className="font-serif text-lg font-bold text-[#261813]">
                  Aún no hay cartas en el buzón
                </p>
                <p className="mt-1 text-sm text-[#4D382E]">
                  Sé la primera persona en enviar una carta a Santa hoy.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {cartasRecientes.map((item) => {
                  const temaItem = TEMAS_SANTA[item.tipoSanta] ?? TEMAS_SANTA.clasico;
                  return (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#C59B38]/75 bg-[#FFFDF8] p-4 transition hover:border-[#6E1118]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-[#261813]">
                              {item.nombre}{" "}
                              <span className="font-normal text-[#4D382E]">
                                desde {item.ciudad}
                                {item.pais ? `, ${item.pais}` : ""}
                              </span>
                            </p>
                            <span
                              className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-[#FFFDF8]"
                              style={{ backgroundColor: temaItem.colorSecundario }}
                            >
                              {temaItem.nombre}
                            </span>
                          </div>
                          <p className="text-xs text-[#5A4236]">
                            {formatearFecha(item.createdAt ?? item.creadaEn)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPostalActiva(item);
                            setTabActiva("postal");
                          }}
                          style={{ backgroundColor: temaItem.colorSecundario }}
                          className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-[#FFFDF8] transition hover:opacity-90"
                        >
                          Ver postal
                        </button>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-[#3A2821]">
                        &ldquo;{item.carta}&rdquo;
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
