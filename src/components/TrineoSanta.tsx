import type { TipoSanta } from "@/lib/santa";

function ObjetosCayendo({ tipoSanta }: { tipoSanta: TipoSanta }) {
  if (tipoSanta === "gamer") {
    return (
      <>
        {/* Audífonos gamer */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-1 pointer-events-none absolute top-14 left-12 h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <path
            d="M4 13 C4 7.5 7.5 4 12 4 C16.5 4 20 7.5 20 13"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="2.5" y="11" width="4.5" height="8" rx="2" fill="#1E293B" stroke="#22D3EE" strokeWidth="1.2" />
          <rect x="17" y="11" width="4.5" height="8" rx="2" fill="#1E293B" stroke="#22D3EE" strokeWidth="1.2" />
          <path d="M18.5 18 Q17 21 13 21" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </svg>
        {/* Control gamer */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-2 pointer-events-none absolute top-14 left-16 h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path
            d="M5 10 C3 10 2 14 3 17 C4 19 6 19 8 16 H16 C18 19 20 19 21 17 C22 14 21 10 19 10 Z"
            fill="#312E81"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          <path d="M7 13 H10 M8.5 11.5 V14.5" stroke="#FFFDF8" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="15.5" cy="12.5" r="1.1" fill="#22D3EE" />
          <circle cx="17.5" cy="14" r="1.1" fill="#E5C158" />
        </svg>
        {/* Consola de videojuegos */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-3 pointer-events-none absolute top-14 left-10 h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <rect x="6" y="3" width="12" height="18" rx="2" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M9 3 V21" stroke="#38BDF8" strokeWidth="1.6" />
          <rect x="11.5" y="7" width="4.5" height="1.6" rx="0.8" fill="#E2E8F0" />
          <circle cx="13.8" cy="16.5" r="1.4" fill="#22D3EE" />
        </svg>
      </>
    );
  }

  if (tipoSanta === "pirata") {
    return (
      <>
        {/* Cofre del tesoro */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-1 pointer-events-none absolute top-14 left-12 h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path d="M3 10 C3 6 7 4 12 4 C17 4 21 6 21 10 Z" fill="#7C2D12" stroke="#E5C158" strokeWidth="1.3" />
          <rect x="3" y="10" width="18" height="10" rx="1.5" fill="#5A2A10" stroke="#E5C158" strokeWidth="1.3" />
          <rect x="10" y="9" width="4" height="5" rx="0.8" fill="#FACC15" />
        </svg>
        {/* Moneda de oro */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-2 pointer-events-none absolute top-14 left-16 h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" fill="#E5C158" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="6" fill="none" stroke="#FEF08A" strokeWidth="1" />
          <path d="M12 8 V16 M9.5 10.5 H14.5" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {/* Bolsa de doblones */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-3 pointer-events-none absolute top-14 left-10 h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path d="M8 7 L16 7 L14 4 H10 Z" fill="#92400E" />
          <path d="M6 10 C4 14 5 20 12 20 C19 20 20 14 18 10 Z" fill="#B45309" stroke="#FDE047" strokeWidth="1.2" />
          <path d="M8 8 H16" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </>
    );
  }

  if (tipoSanta === "chef") {
    return (
      <>
        {/* Torta pequeña con 3 velitas encendidas */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-1 pointer-events-none absolute top-14 left-12 h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          {/* Velitas */}
          <rect x="7" y="5" width="1.8" height="5" rx="0.5" fill="#E5C158" />
          <rect x="11.1" y="4" width="1.8" height="6" rx="0.5" fill="#DC2626" />
          <rect x="15.2" y="5" width="1.8" height="5" rx="0.5" fill="#14532D" />
          <circle cx="7.9" cy="3.8" r="1.1" fill="#FDE047" />
          <circle cx="12" cy="2.8" r="1.1" fill="#FDE047" />
          <circle cx="16.1" cy="3.8" r="1.1" fill="#FDE047" />
          {/* Base y glaseado de la torta */}
          <rect x="4" y="10" width="16" height="10" rx="2" fill="#881337" stroke="#E5C158" strokeWidth="1" />
          <path d="M4 12 Q8 15 12 12 Q16 15 20 12 V10 H4 Z" fill="#FFFDF8" />
        </svg>
        {/* Hombre de jengibre */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-2 pointer-events-none absolute top-14 left-16 h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <circle cx="12" cy="6" r="3.4" fill="#B45309" stroke="#FDE68A" strokeWidth="0.9" />
          <path
            d="M5 11.5 H19 M12 9.5 V15.5 M12 15.5 L8 21 M12 15.5 L16 21"
            stroke="#B45309"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.8" cy="5.5" r="0.7" fill="#FFFDF8" />
          <circle cx="13.2" cy="5.5" r="0.7" fill="#FFFDF8" />
          <circle cx="12" cy="11.8" r="0.9" fill="#DC2626" />
          <circle cx="12" cy="14.2" r="0.9" fill="#14532D" />
        </svg>
        {/* Dona glaseada */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-3 pointer-events-none absolute top-14 left-10 h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.5" fill="#D97706" />
          <circle cx="12" cy="12" r="7" fill="#FFFDF8" />
          <circle cx="12" cy="12" r="3" fill="#0F2342" />
          <circle cx="9" cy="8.5" r="1" fill="#DC2626" />
          <circle cx="15" cy="9.5" r="1" fill="#14532D" />
        </svg>
      </>
    );
  }

  if (tipoSanta === "malvado") {
    return (
      <>
        {/* Bomba negra 1 */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-1 pointer-events-none absolute top-14 left-12 h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <circle cx="11" cy="14" r="7" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
          <rect x="9.5" y="5.5" width="3" height="3" rx="0.6" fill="#71717A" />
          <path d="M11 5.5 Q13 2 17 3" stroke="#E5C158" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="3" r="2.2" fill="#EF4444" />
          <circle cx="18" cy="3" r="1.1" fill="#FDE047" />
        </svg>
        {/* Dinamita roja (cartucho único encendido) */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-2 pointer-events-none absolute top-14 left-16 h-6 w-6 sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          {/* Cuerpo cilíndrico rojo */}
          <rect x="8.5" y="9" width="6" height="12.5" rx="2.5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.8" />
          <ellipse cx="11.5" cy="9.6" rx="3" ry="1.1" fill="#B91C1C" stroke="#EF4444" strokeWidth="0.6" />
          <line x1="10" y1="11.5" x2="10" y2="20" stroke="#FCA5A5" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
          {/* Mecha curva */}
          <path d="M11.5 9.4 Q12 5 16 3.6" stroke="#B0832B" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          {/* Chispa estrella */}
          <polygon
            points="16.5,1 17.4,2.8 19.3,2.4 18,3.9 19.2,5.6 17.3,4.8 16.2,6.5 16,4.6 14.2,4.4 15.8,3.3"
            fill="#F97316"
          />
          <circle cx="16.6" cy="3.8" r="1.1" fill="#FEF08A" />
        </svg>
        {/* Calavera con gorro navideño y huesos cruzados */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo regalo-3 pointer-events-none absolute top-14 left-10 h-7 w-7 sm:h-8 sm:w-8"
          aria-hidden="true"
        >
          {/* Huesos cruzados separados debajo de la cabeza */}
          <path
            d="M4.5 16.5 L19.5 22 M19.5 16.5 L4.5 22"
            stroke="#FFFDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="3.8" cy="15.8" r="1.15" fill="#FFFDF8" />
          <circle cx="4.8" cy="17.5" r="1.15" fill="#FFFDF8" />
          <circle cx="20.2" cy="15.8" r="1.15" fill="#FFFDF8" />
          <circle cx="19.2" cy="17.5" r="1.15" fill="#FFFDF8" />
          <circle cx="3.8" cy="21.8" r="1.15" fill="#FFFDF8" />
          <circle cx="5.2" cy="22.8" r="1.15" fill="#FFFDF8" />
          <circle cx="20.2" cy="21.8" r="1.15" fill="#FFFDF8" />
          <circle cx="18.8" cy="22.8" r="1.15" fill="#FFFDF8" />

          {/* Cráneo blanco más grande */}
          <path
            d="M6.5 9.8 C6.5 5.2 17.5 5.2 17.5 9.8 C17.5 12.4 16 13.5 15 14.1 V15.4 H9 V14.1 C8 13.5 6.5 12.4 6.5 9.8 Z"
            fill="#FFFDF8"
          />
          {/* Ojos y nariz */}
          <circle cx="9.8" cy="10.4" r="1.5" fill="#18181B" />
          <circle cx="14.2" cy="10.4" r="1.5" fill="#18181B" />
          <polygon points="12,12 11.2,13.4 12.8,13.4" fill="#18181B" />

          {/* Gorro rojo de Santa inclinado a la derecha */}
          <g transform="translate(0, -1.2) rotate(14, 13, 7)">
            <path
              d="M7.5 7.5 C9 2.2 14.2 1.2 17.5 4.2 C18.8 5.5 19.2 7 19.5 8.6 L17.2 8.6 C16.8 7.2 16 6.2 14.8 6 L16.2 7.5 Z"
              fill="#EF4444"
            />
            <rect x="7" y="6.8" width="10.6" height="2.4" rx="1.2" fill="#E2E8F0" />
            <circle cx="19.6" cy="9" r="1.5" fill="#FFFDF8" />
          </g>
        </svg>
        {/* Dinamita roja extra (cartucho único encendido) */}
        <svg
          viewBox="0 0 24 24"
          className="regalo-cayendo pointer-events-none absolute top-14 left-14 h-5 w-5 sm:h-6 sm:w-6"
          style={{ animationDelay: "1.9s" }}
          aria-hidden="true"
        >
          <rect x="8.5" y="9" width="6" height="12.5" rx="2.5" fill="#DC2626" stroke="#991B1B" strokeWidth="0.8" />
          <ellipse cx="11.5" cy="9.6" rx="3" ry="1.1" fill="#B91C1C" stroke="#EF4444" strokeWidth="0.6" />
          <line x1="10" y1="11.5" x2="10" y2="20" stroke="#FCA5A5" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
          <path d="M11.5 9.4 Q12 5 16 3.6" stroke="#B0832B" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <polygon
            points="16.5,1 17.4,2.8 19.3,2.4 18,3.9 19.2,5.6 17.3,4.8 16.2,6.5 16,4.6 14.2,4.4 15.8,3.3"
            fill="#F97316"
          />
          <circle cx="16.6" cy="3.8" r="1.1" fill="#FEF08A" />
        </svg>
      </>
    );
  }

  return (
    <>
      <svg
        viewBox="0 0 24 24"
        className="regalo-cayendo regalo-1 pointer-events-none absolute top-14 left-12 h-5 w-5 sm:h-6 sm:w-6"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="15" rx="2" fill="#6E1118" />
        <rect x="2" y="4" width="20" height="4" rx="1" fill="#8A1620" />
        <path d="M12 4 V21 M3 13 H21" stroke="#E5C158" strokeWidth="2.4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="regalo-cayendo regalo-2 pointer-events-none absolute top-14 left-16 h-4 w-4 sm:h-5 sm:w-5"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="15" rx="2" fill="#133828" />
        <rect x="2" y="4" width="20" height="4" rx="1" fill="#1B4D38" />
        <path d="M12 4 V21 M3 13 H21" stroke="#E5C158" strokeWidth="2.4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="regalo-cayendo regalo-3 pointer-events-none absolute top-14 left-10 h-4 w-4 sm:h-5 sm:w-5"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="15" rx="2" fill="#C59B38" />
        <rect x="2" y="4" width="20" height="4" rx="1" fill="#D9B14C" />
        <path d="M12 4 V21 M3 13 H21" stroke="#6E1118" strokeWidth="2.4" />
      </svg>
    </>
  );
}

/**
 * Ilustración SVG detallada de Santa Claus en su trineo navideño tirado por
 * renos (con Rodolfo al frente), animada con CSS puro (GPU).
 * Adapta el atuendo de Santa y los objetos que caen según `tipoSanta`.
 */
export function TrineoSanta({ tipoSanta = "clasico" }: { tipoSanta?: TipoSanta }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-32 bottom-4 z-0 overflow-hidden sm:top-36"
    >
      <div className="trineo-volador relative w-64 opacity-85 sm:w-80">
        {/* Objetos temáticos cayendo suavemente desde el trineo */}
        <ObjetosCayendo tipoSanta={tipoSanta} />

        <svg
          viewBox="0 0 420 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-[0_0_10px_rgba(229,193,88,0.32)]"
        >
          <defs>
            <radialGradient id="brillo-rodolfo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#DC2626" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cuerpo-trineo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8A1620" />
              <stop offset="100%" stopColor="#580D13" />
            </linearGradient>
          </defs>

          {/* Estela de polvo mágico dorado */}
          <path
            d="M4 86 Q28 78 52 84"
            stroke="#C59B38"
            strokeWidth="1.6"
            strokeDasharray="3 5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M12 74 Q32 70 48 75"
            stroke="#E5C158"
            strokeWidth="1.2"
            strokeDasharray="2 4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="14" cy="82" r="1.8" fill="#E5C158" opacity="0.8" />
          <circle cx="28" cy="73" r="1.4" fill="#FFFDF8" opacity="0.85" />
          <circle cx="40" cy="89" r="1.6" fill="#C59B38" opacity="0.75" />

          {/* Patines dorados del trineo */}
          <path
            d="M44 92 C66 94 110 94 134 90 C145 88 153 80 154 71 C154 66 149 64 146 67"
            stroke="#B0832B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M66 93 L70 80 M118 92 L120 80"
            stroke="#7C5812"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Bolsa de regalos y cajas asomando */}
          <g>
            <rect x="64" y="45" width="14" height="14" rx="2" fill="#133828" />
            <path d="M71 45 V59 M64 52 H78" stroke="#E5C158" strokeWidth="1.8" />
            <rect x="76" y="49" width="11" height="11" rx="1.5" fill="#C59B38" />
            <path d="M81.5 49 V60" stroke="#6E1118" strokeWidth="1.5" />
            <path
              d="M54 68 C52 54 60 46 72 48 C83 49 88 58 86 70 Z"
              fill="#133828"
            />
            <path
              d="M62 50 C67 52 74 52 78 49"
              stroke="#E5C158"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Santa Claus */}
          <g>
            {/* Brazo saludando con guante blanco (o bomba si es malvado) */}
            <path
              d="M98 54 C94 44 88 38 84 34"
              stroke={tipoSanta === "malvado" ? "#2E1065" : "#6E1118"}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {tipoSanta === "malvado" ? (
              <g>
                {/* Bomba negra redonda con mecha encendida en la mano */}
                <circle cx="80" cy="28" r="6" fill="#18181B" stroke="#3F3F46" strokeWidth="1" />
                <rect x="78.5" y="20.5" width="3" height="3" rx="0.6" fill="#71717A" />
                <path
                  d="M80 20.5 Q82 16 85 16"
                  stroke="#D9B14C"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <circle cx="86" cy="16" r="2.2" fill="#EF4444" />
                <circle cx="86" cy="16" r="1.1" fill="#FDE047" />
              </g>
            ) : (
              <circle cx="83" cy="33" r="3.4" fill="#FFFDF8" />
            )}

            {/* Torso y abrigo */}
            <path
              d="M89 50 C88 64 90 74 104 75 C115 75 120 67 118 53 C116 46 95 45 89 50 Z"
              fill={tipoSanta === "malvado" ? "#3B0764" : "#8A1620"}
            />
            {/* Cinturón negro con hebilla dorada */}
            <path d="M90 64 Q104 66 118 63" stroke="#261813" strokeWidth="3.2" />
            <rect
              x="102"
              y="62"
              width="5"
              height="4.5"
              rx="0.8"
              fill="#E5C158"
              stroke="#7C5812"
              strokeWidth="0.6"
            />

            {/* Brazo delantero sujetando riendas (o notebook si es gamer) */}
            <path
              d="M112 53 L123 56"
              stroke={tipoSanta === "malvado" ? "#2E1065" : "#6E1118"}
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <circle cx="124" cy="56" r="3.2" fill="#FFFDF8" />

            {tipoSanta === "gamer" && (
              <g>
                {/* Notebook abierto frente a Santa Gamer */}
                <polygon
                  points="119,53 134,53 130,58 115,58"
                  fill="#334155"
                  stroke="#94A3B8"
                  strokeWidth="0.7"
                />
                <polygon
                  points="134,53 139,40 125,40 119,53"
                  fill="#0F172A"
                  stroke="#38BDF8"
                  strokeWidth="1"
                />
                <path
                  d="M124 49 L128 43 L133 47"
                  stroke="#22D3EE"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Cabeza, mejilla y ojos */}
            <circle cx="104" cy="37" r="8" fill="#F5D0B5" />
            <circle cx="109" cy="37" r="1.4" fill="#261813" />
            <circle cx="111.5" cy="39" r="1.8" fill="#E07A5F" />

            {tipoSanta === "pirata" && (
              <g>
                {/* Parche pirata */}
                <path d="M98 34 L111 36" stroke="#18181B" strokeWidth="1.1" />
                <circle cx="109" cy="37" r="2.2" fill="#18181B" />
              </g>
            )}

            {tipoSanta === "malvado" && (
              <path
                d="M106 34.5 L111 36"
                stroke="#261813"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            )}

            {/* Barba tupida y bigote */}
            <path
              d="M97 39 C96 47 101 54 107 53 C113 52 115 45 113 40 C110 41 103 41 97 39 Z"
              fill="#FFFDF8"
            />
            <path
              d="M104 41 C107 43 111 43 113 41"
              stroke="#F3ECE1"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Sombrero/accesorio según tipoSanta */}
            {tipoSanta === "pirata" ? (
              <g>
                {/* Sombrero de pirata más grande y reconocible */}
                <path
                  d="M84 34 C87 24 96 15 104 16 C112 15 121 24 124 34 C114 36 94 36 84 34 Z"
                  fill="#18181B"
                  stroke="#3F3F46"
                  strokeWidth="0.9"
                />
                <path
                  d="M85 33 Q104 26 123 33"
                  stroke="#E5C158"
                  strokeWidth="1.7"
                  fill="none"
                />
                {/* Calavera pequeña */}
                <circle cx="104" cy="24" r="2.6" fill="#F8FAFC" />
                <path
                  d="M101 28 L107 26 M101 26 L107 28"
                  stroke="#F8FAFC"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>
            ) : tipoSanta === "chef" ? (
              <g>
                {/* Gorro alto de chef con pliegues (estilo toque clásico) */}
                <path
                  d="M95 27 C89 20 89 10 96 8 C100 5 108 5 112 8 C119 10 119 20 113 27 Z"
                  fill="#FFFDF8"
                  stroke="#94A3B8"
                  strokeWidth="1"
                />
                {/* Pliegues verticales del gorro */}
                <path
                  d="M98 11 L99 25 M104 9 L104 25 M110 11 L109 25"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Banda inferior firme */}
                <rect
                  x="95"
                  y="26"
                  width="18"
                  height="7.5"
                  rx="1.2"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1"
                />
              </g>
            ) : (
              <g>
                {/* Gorro clásico (o púrpura oscuro si es malvado) */}
                <path
                  d="M95 34 C97 23 108 20 114 27 C110 29 102 32 95 34 Z"
                  fill={tipoSanta === "malvado" ? "#3B0764" : "#8A1620"}
                />
                <path
                  d="M95 34 C91 31 87 33 85 37 C89 37 93 36 95 34 Z"
                  fill={tipoSanta === "malvado" ? "#2E1065" : "#6E1118"}
                />
                <rect x="94" y="32.5" width="18" height="4.2" rx="2.1" fill="#FFFDF8" />
                <circle cx="84" cy="37.5" r="3" fill="#FFFDF8" />
                {tipoSanta === "gamer" && (
                  <g>
                    {/* Audífonos gamer */}
                    <path
                      d="M96 36 C96 26 111 26 111 35"
                      stroke="#38BDF8"
                      strokeWidth="2.2"
                      fill="none"
                    />
                    <rect x="94" y="34" width="4.5" height="6.5" rx="2" fill="#1E293B" stroke="#22D3EE" strokeWidth="1" />
                  </g>
                )}
              </g>
            )}
          </g>

          {/* Carrocería ornamental del trineo */}
          <path
            d="M50 58 C53 75 66 82 114 82 C131 82 142 73 144 60 C138 60 132 63 125 63 C112 63 106 58 95 58 C84 58 79 65 66 65 C59 65 54 62 50 58 Z"
            fill="url(#cuerpo-trineo)"
          />
          <path
            d="M52 60 C57 65 62 66 68 66 C80 66 85 60 96 60 C107 60 113 65 125 65 C132 65 138 62 143 61"
            stroke="#E5C158"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Riendas doradas hacia los renos */}
          <path
            d="M124 56 Q168 62 206 54"
            stroke="#B0832B"
            strokeWidth="1.3"
            opacity="0.85"
          />
          <path
            d="M124 56 Q204 60 282 50"
            stroke="#B0832B"
            strokeWidth="1.2"
            opacity="0.75"
          />
          <path
            d="M124 56 Q242 58 356 46"
            stroke="#B0832B"
            strokeWidth="1.1"
            opacity="0.65"
          />

          {/* Reno 1 (trasero) */}
          <g transform="translate(182, 26)">
            <ellipse cx="26" cy="30" rx="14" ry="7" fill="#9A683B" />
            <path d="M35 26 L43 14 L50 15 L47 22 L39 30 Z" fill="#9A683B" />
            <path d="M37 22 L41 24" stroke="#9B1C26" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="41" cy="25" r="1.5" fill="#E5C158" />
            <path
              d="M40 14 L36 6 M40 10 L43 7 M43 14 L47 6"
              stroke="#C59B38"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16 34 L10 46 M22 36 L19 48 M31 35 L37 46 M36 33 L45 42"
              stroke="#82542D"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>

          {/* Reno 2 (intermedio) */}
          <g transform="translate(256, 22)">
            <ellipse cx="26" cy="30" rx="14" ry="7" fill="#A67242" />
            <path d="M35 26 L43 14 L50 15 L47 22 L39 30 Z" fill="#A67242" />
            <path d="M37 22 L41 24" stroke="#1E5C42" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="41" cy="25" r="1.5" fill="#E5C158" />
            <path
              d="M40 14 L36 6 M40 10 L43 7 M43 14 L47 6"
              stroke="#C59B38"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16 34 L12 47 M22 36 L22 48 M31 35 L35 47 M36 33 L44 43"
              stroke="#8C5D34"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>

          {/* Reno 3: Rodolfo (guía al frente) */}
          <g transform="translate(332, 18)">
            <ellipse cx="26" cy="30" rx="14.5" ry="7.2" fill="#B27C49" />
            <path d="M36 26 L44 13 L51 15 L48 22 L40 30 Z" fill="#B27C49" />
            <path d="M38 22 L42 24" stroke="#9B1C26" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="42" cy="25" r="1.7" fill="#E5C158" />
            <path
              d="M41 13 L37 5 M41 9 L44 6 M44 13 L48 5"
              stroke="#D9B14C"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M16 34 L9 46 M22 36 L19 48 M32 35 L38 46 M37 33 L46 41"
              stroke="#966538"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Nariz roja brillante de Rodolfo */}
            <circle cx="52" cy="16" r="8.5" fill="url(#brillo-rodolfo)" />
            <circle cx="52" cy="16" r="3" fill="#EF4444" />
          </g>
        </svg>
      </div>
    </div>
  );
}
