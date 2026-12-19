import type { TipoSanta } from "@/lib/santa";

export type EstadoAnimacionEnvio = "enviando" | "completado";

function calcularFaltaParaNavidad(ahora: Date): {
  anios: number;
  meses: number;
  dias: number;
  esHoy: boolean;
} {
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  let anioNavidad = hoy.getFullYear();
  let navidad = new Date(anioNavidad, 11, 25);

  if (hoy.getTime() === navidad.getTime()) {
    return { anios: 0, meses: 0, dias: 0, esHoy: true };
  }

  if (hoy > navidad) {
    anioNavidad += 1;
    navidad = new Date(anioNavidad, 11, 25);
  }

  let anios = navidad.getFullYear() - hoy.getFullYear();
  let meses = navidad.getMonth() - hoy.getMonth();
  let dias = navidad.getDate() - hoy.getDate();

  if (dias < 0) {
    const diasMesAnterior = new Date(
      navidad.getFullYear(),
      navidad.getMonth(),
      0
    ).getDate();
    dias += diasMesAnterior;
    meses -= 1;
  }

  if (meses < 0) {
    meses += 12;
    anios -= 1;
  }

  return { anios, meses, dias, esHoy: false };
}

/**
 * Overlay centrado en pantalla sincronizado con Gemini:
 * - "enviando": repite en bucle la secuencia completa (carta al sobre, sellado,
 *   viaje e ingreso al buzón rojo) mientras dice "Enviando Carta al Polo Norte...".
 * - "completado": ya sin sobre en camino, deja el buzón rojo con la banderita
 *   arriba y a Rodolfo celebrando (con atuendo según `tipoSanta`) junto al
 *   mensaje "Carta Enviada Exitosamente!!!" y el botón "Aceptar".
 */
export function AnimacionEnvioCarta({
  estado,
  tipoSanta = "clasico",
  onAceptar,
}: {
  estado: EstadoAnimacionEnvio;
  tipoSanta?: TipoSanta;
  onAceptar?: () => void;
}) {
  const esCompletado = estado === "completado";
  const esMalvado = tipoSanta === "malvado";
  const colorPiel = esMalvado ? "#4C1D95" : "#C67D3B";
  const colorPanza = esMalvado ? "#DDD6FE" : "#F7E8CC";
  const colorPezuna = esMalvado ? "#18181B" : "#4A2511";
  const colorAstas = esMalvado ? "#1F1726" : "#5C3419";
  const cuentaRegresiva = calcularFaltaParaNavidad(new Date());

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#071122]/85 p-4"
    >
      {/* Contador hacia Navidad arriba de la animación */}
      <div className="mb-8 rounded-2xl border border-[#C59B38]/85 bg-[#091529]/95 px-6 py-3.5 text-center shadow-lg sm:mb-10">
        <p className="text-base font-bold tracking-wide text-[#E5C158] uppercase">
          {cuentaRegresiva.esHoy ? "¡Hoy es Navidad!" : "Falta para Navidad"}
        </p>
        <div className="mt-2.5 flex items-center justify-center gap-3.5">
          <div className="rounded-xl border border-[#C59B38]/60 bg-[#6E1118] px-4 py-2 text-[#FFFDF8]">
            <span className="block font-serif text-2xl font-bold leading-none">
              {cuentaRegresiva.anios}
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#F4E8D1]">
              {cuentaRegresiva.anios === 1 ? "Año" : "Años"}
            </span>
          </div>
          <div className="rounded-xl border border-[#C59B38]/60 bg-[#133828] px-4 py-2 text-[#FFFDF8]">
            <span className="block font-serif text-2xl font-bold leading-none">
              {cuentaRegresiva.meses}
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#F4E8D1]">
              {cuentaRegresiva.meses === 1 ? "Mes" : "Meses"}
            </span>
          </div>
          <div className="rounded-xl border border-[#C59B38]/60 bg-[#6E1118] px-4 py-2 text-[#FFFDF8]">
            <span className="block font-serif text-2xl font-bold leading-none">
              {cuentaRegresiva.dias}
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#F4E8D1]">
              {cuentaRegresiva.dias === 1 ? "Día" : "Días"}
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-56 w-80 overflow-visible sm:h-64 sm:w-[440px]">
        <svg
          viewBox="0 0 320 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="brillo-nariz-rodolfo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#DC2626" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Suelo nevado bajo el buzón */}
          <ellipse cx="236" cy="144" rx="54" ry="8" fill="#E2E8F0" opacity="0.9" />

          {/* Buzón rojo navideño (derecha) */}
          <g transform="translate(184, 34)">
            {/* Poste de madera/dorado */}
            <rect x="46" y="72" width="12" height="38" rx="2" fill="#5A3619" />
            <rect x="44" y="72" width="16" height="4" rx="1" fill="#C59B38" />

            {/* Cuerpo del buzón */}
            <path
              d="M14 34 C14 14 30 6 52 6 C74 6 90 14 90 34 V74 H14 Z"
              fill="#8A1620"
              stroke="#580D13"
              strokeWidth="2"
            />
            {/* Nieve sobre el techo del buzón */}
            <path
              d="M14 32 C16 14 32 6 52 6 C72 6 88 14 90 32 C82 28 74 33 65 29 C56 26 48 32 38 28 C29 25 21 31 14 32 Z"
              fill="#FFFDF8"
              opacity="0.95"
            />
            {/* Banderita dorada */}
            <g className={esCompletado ? "bandera-buzon-arriba" : "bandera-buzon-loop"}>
              <rect x="88" y="24" width="3" height="24" rx="1" fill="#C59B38" />
              <polygon points="91,24 106,29 91,34" fill="#E5C158" />
            </g>
            {/* Ranura frontal del buzón */}
            <rect
              x="26"
              y="40"
              width="52"
              height="9"
              rx="3"
              fill="#261813"
              stroke="#C59B38"
              strokeWidth="1.5"
            />
            {/* Placa dorada */}
            <rect x="33" y="55" width="38" height="10" rx="2" fill="#133828" />
            <path
              d="M39 60 H65"
              stroke="#E5C158"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {esCompletado ? (
            /* Rodolfo celebrando de pie, saltando feliz junto al buzón */
            <g transform="translate(56, 36)">
              <g className="rodolfo-saltando">
                {/* Estrellitas doradas alrededor */}
                <polygon
                  points="10,24 12,28 16,28 13,31 14,35 10,33 6,35 7,31 4,28 8,28"
                  fill="#FACC15"
                  opacity="0.95"
                />
                <polygon
                  points="82,22 83.8,25.5 87.5,25.5 84.5,28 85.5,31.5 82,29.5 78.5,31.5 79.5,28 76.5,25.5 80.2,25.5"
                  fill="#FACC15"
                  opacity="0.95"
                />
                <polygon
                  points="8,76 9.5,79 13,79 10.2,81 11.2,84.5 8,82.5 4.8,84.5 5.8,81 3,79 6.5,79"
                  fill="#E5C158"
                  opacity="0.88"
                />
                <polygon
                  points="78,78 79.5,81 83,81 80.2,83 81.2,86.5 78,84.5 74.8,86.5 75.8,83 73,81 76.5,81"
                  fill="#E5C158"
                  opacity="0.88"
                />

                {/* Pierna izquierda saltando y pierna derecha levantada */}
                <path
                  d="M37 82 L31 101"
                  stroke={colorPiel}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <circle cx="30" cy="102" r="4.8" fill={colorPezuna} />

                <path
                  d="M52 80 Q61 88 67 80"
                  stroke={colorPiel}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="68" cy="79" r="4.6" fill={colorPezuna} />

                {/* Brazo izquierdo levantado celebrando y brazo derecho abierto */}
                <path
                  d="M32 62 L18 44"
                  stroke={colorPiel}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                <circle cx="17" cy="43" r="4.3" fill={colorPezuna} />

                <path
                  d="M57 62 L71 57"
                  stroke={colorPiel}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                {tipoSanta === "pirata" ? (
                  <g>
                    {/* Cúpula gris oscura en la muñeca y garfio metálico curvo */}
                    <path
                      d="M71.5 53 L73.5 49 C78 51.5 84.5 50 85.5 44.5 C86.5 39 81.5 34.5 76 36 C80.5 37.5 82.5 41 81.2 44.5 C80 47.8 76 48.2 73 46.2 L70.5 52.5 Z"
                      fill="#94A3B8"
                      stroke="#334155"
                      strokeWidth="1"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M65.5 57.5 C66 51.5 72.5 49.5 76.5 54 L73.5 59.5 C70.5 60.5 67 59.5 65.5 57.5 Z"
                      fill="#475569"
                      stroke="#1E293B"
                      strokeWidth="1"
                    />
                  </g>
                ) : (
                  <circle cx="72" cy="57" r="4.2" fill={colorPezuna} />
                )}

                {/* Cuerpo gordito y pancita */}
                <ellipse cx="45" cy="70" rx="17" ry="18" fill={colorPiel} />
                <ellipse cx="45" cy="72" rx="11.5" ry="13.5" fill={colorPanza} />

                {/* Bufanda navideña */}
                <path
                  d="M30 52 Q45 61 60 52 L59 59 Q45 67 31 59 Z"
                  fill={esMalvado ? "#7F1D1D" : "#9B1C26"}
                  stroke="#450A0A"
                  strokeWidth="0.9"
                />
                <path
                  d="M47 58 L56 60 L54 71 L45 69 Z"
                  fill={esMalvado ? "#991B1B" : "#B91C1C"}
                  stroke="#450A0A"
                  strokeWidth="0.8"
                />

                {/* Orejas */}
                <path d="M27 28 L16 22 L22 34 Z" fill={colorPiel} />
                <path d="M25 28 L19 24.5 L22.5 32 Z" fill={colorPanza} />
                <path d="M63 28 L74 22 L68 34 Z" fill={colorPiel} />
                <path d="M65 28 L71 24.5 L67.5 32 Z" fill={colorPanza} />

                {/* Astas redondeadas */}
                <path
                  d="M36 22 C33 13 30 8 31 4 M33 15 C28 14 25 11 25 8 M34 14 C37 10 40 8 41 6"
                  stroke={colorAstas}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M54 22 C57 13 60 8 59 4 M57 15 C62 14 65 11 65 8 M56 14 C53 10 50 8 49 6"
                  stroke={colorAstas}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Cabeza y hocico */}
                <ellipse cx="45" cy="36" rx="20" ry="18" fill={colorPiel} />
                <ellipse cx="45" cy="43" rx="15" ry="10.5" fill={colorPanza} />

                {/* Ojos felices o pícaros (malvado) y parche (pirata) */}
                {esMalvado ? (
                  <>
                    <path
                      d="M32 28 L40 31.5 M58 28 L50 31.5"
                      stroke="#18181B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <circle cx="36.5" cy="32.5" r="2.2" fill="#FACC15" stroke="#18181B" strokeWidth="0.8" />
                    <circle cx="53.5" cy="32.5" r="2.2" fill="#FACC15" stroke="#18181B" strokeWidth="0.8" />
                  </>
                ) : (
                  <>
                    <path
                      d="M33 31 Q36.5 27 40 31"
                      stroke="#4A2511"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {tipoSanta === "pirata" ? (
                      <>
                        <path d="M47 29 L62 27" stroke="#18181B" strokeWidth="1.8" />
                        <circle cx="53.5" cy="31" r="4.2" fill="#18181B" />
                      </>
                    ) : (
                      <path
                        d="M50 31 Q53.5 27 57 31"
                        stroke="#4A2511"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                  </>
                )}

                {/* Sonrisa */}
                <path
                  d="M41.5 45 Q45 48.5 48.5 45"
                  stroke={esMalvado ? "#18181B" : "#4A2511"}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Nariz roja brillante de Rodolfo */}
                <circle cx="45" cy="38" r="10.5" fill="url(#brillo-nariz-rodolfo)" />
                <ellipse cx="45" cy="38" rx="5" ry="4" fill="#DC2626" />
                <ellipse cx="43.5" cy="36.5" rx="1.6" ry="1" fill="#FCA5A5" opacity="0.7" />

                {/* Accesorios según Tipo de Santa */}
                {tipoSanta === "pirata" && (
                  <g>
                    {/* Pluma roja saliendo por la derecha */}
                    <path
                      d="M55 13 C61 3 70 -2 76 -2 C75 4 72 10 66 15 L63 13 L65 10 L61 12 L58 17 Z"
                      fill="#DC2626"
                      stroke="#7F1D1D"
                      strokeWidth="0.7"
                    />
                    {/* Sombrero pirata con alas curvadas y borde dorado */}
                    <path
                      d="M17 23 C17 18 23 16 29 13 C34 6 40 3 45 3 C50 3 56 6 61 13 C67 16 73 18 73 23 C66 27 56 26 45 24 C34 26 24 27 17 23 Z"
                      fill="#0F2936"
                      stroke="#091922"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M17.5 22 C20 17.5 24 16 29 13 C34 6.5 40 3.5 45 3.5 C50 3.5 56 6.5 61 13 C66 16 70 17.5 72.5 22"
                      stroke="#E5C158"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Calavera y huesos cruzados al centro */}
                    <circle cx="45" cy="11.5" r="3" fill="#FFFDF8" />
                    <rect x="43.5" y="13.5" width="3" height="1.8" rx="0.5" fill="#FFFDF8" />
                    <circle cx="43.9" cy="11.4" r="0.65" fill="#0F2936" />
                    <circle cx="46.1" cy="11.4" r="0.65" fill="#0F2936" />
                    <path
                      d="M40.5 19.5 L49.5 16.5 M40.5 16.5 L49.5 19.5"
                      stroke="#FFFDF8"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {tipoSanta === "gamer" && (
                  <g>
                    {/* Audífonos gamer */}
                    <path
                      d="M24 33 C24 15 66 15 66 33"
                      stroke="#38BDF8"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect
                      x="19.5"
                      y="27"
                      width="7"
                      height="13"
                      rx="3.2"
                      fill="#1E293B"
                      stroke="#22D3EE"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="63.5"
                      y="27"
                      width="7"
                      height="13"
                      rx="3.2"
                      fill="#1E293B"
                      stroke="#22D3EE"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M65 38 Q60 44 52 44"
                      stroke="#94A3B8"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                )}

                {tipoSanta === "chef" && (
                  <g>
                    {/* Gorro alto de chef blanco */}
                    <path
                      d="M32 18 C25 10 27 0 36 -2 C41 -5 49 -5 54 -2 C63 0 65 10 58 18 Z"
                      fill="#FFFDF8"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M37 2 L38 16 M45 0 L45 16 M53 2 L52 16"
                      stroke="#CBD5E1"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <rect
                      x="32"
                      y="16.5"
                      width="26"
                      height="8"
                      rx="1.5"
                      fill="#F8FAFC"
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />
                  </g>
                )}
              </g>
            </g>
          ) : (
            /* Grupo animado del sobre + carta viajando en bucle al buzón */
            <g className="sobre-viajando-loop">
              <g className="carta-entrando-loop">
                <rect
                  x="32"
                  y="24"
                  width="64"
                  height="48"
                  rx="3"
                  fill="#FFFDF8"
                  stroke="#C59B38"
                  strokeWidth="1.5"
                />
                <path
                  d="M42 36 H86 M42 44 H82 M42 52 H74"
                  stroke="#6E1118"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </g>

              <rect
                x="24"
                y="60"
                width="80"
                height="52"
                rx="4"
                fill="#FBF5E8"
                stroke="#B0832B"
                strokeWidth="2"
              />
              <polygon points="24,60 64,90 24,112" fill="#F4E8D1" />
              <polygon points="104,60 64,90 104,112" fill="#EFE0C4" />
              <polygon points="24,112 64,84 104,112" fill="#E8D5B2" />
              <path
                d="M24 60 L64 90 L104 60"
                stroke="#B0832B"
                strokeWidth="1.6"
                fill="none"
              />

              <g className="solapa-sobre-loop">
                <polygon
                  points="24,60 64,88 104,60"
                  fill="#F7EBD4"
                  stroke="#B0832B"
                  strokeWidth="1.8"
                />
                <circle cx="64" cy="84" r="6" fill="#6E1118" />
                <circle cx="64" cy="84" r="2.2" fill="#E5C158" />
              </g>
            </g>
          )}
        </svg>
      </div>

      <p
        className={`mt-2 rounded-full border px-5 py-2 text-base font-bold tracking-wide text-[#FFFDF8] shadow-lg transition-colors duration-300 ${
          esCompletado
            ? "border-[#C59B38] bg-[#133828]"
            : "border-[#C59B38]/80 bg-[#6E1118]"
        }`}
      >
        {esCompletado
          ? "Carta Enviada Exitosamente!!!"
          : "Enviando Carta al Polo Norte..."}
      </p>

      {esCompletado && onAceptar && (
        <button
          type="button"
          onClick={onAceptar}
          autoFocus
          className="mt-4 cursor-pointer rounded-xl border border-[#E5C158] bg-[#6E1118] px-7 py-2.5 text-sm font-bold tracking-wide text-[#FFFDF8] shadow-lg transition hover:bg-[#550C12] focus:ring-2 focus:ring-[#E5C158] focus:outline-none"
        >
          Aceptar
        </button>
      )}
    </div>
  );
}
