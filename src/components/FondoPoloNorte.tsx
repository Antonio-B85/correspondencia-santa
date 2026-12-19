interface CasaConfig {
  x: number;
  y: number;
  scale?: number;
  pared: string;
  techo: string;
  chimeneaDerecha?: boolean;
}

const CASAS: CasaConfig[] = [
  { x: 45, y: 126, scale: 0.94, pared: "#1E3A5F", techo: "#7A1C24", chimeneaDerecha: true },
  { x: 185, y: 134, scale: 0.86, pared: "#1B4332", techo: "#5C3A21", chimeneaDerecha: false },
  { x: 350, y: 124, scale: 1.0, pared: "#4A2C2A", techo: "#1B4332", chimeneaDerecha: true },
  { x: 515, y: 132, scale: 0.88, pared: "#2D3142", techo: "#8C2F39", chimeneaDerecha: false },
  { x: 675, y: 126, scale: 0.96, pared: "#3B4D3B", techo: "#6B3E26", chimeneaDerecha: true },
  { x: 845, y: 134, scale: 0.85, pared: "#5A3E2B", techo: "#233D4D", chimeneaDerecha: false },
  { x: 1005, y: 124, scale: 0.98, pared: "#1A3B40", techo: "#9B1C26", chimeneaDerecha: true },
  { x: 1170, y: 132, scale: 0.88, pared: "#462A3E", techo: "#4A3525", chimeneaDerecha: false },
  { x: 1325, y: 126, scale: 0.95, pared: "#2C4251", techo: "#5E1914", chimeneaDerecha: true },
];

const PINOS: Array<{ x: number; y: number; s: number }> = [
  { x: 15, y: 146, s: 0.95 },
  { x: 108, y: 152, s: 0.78 },
  { x: 215, y: 144, s: 1.05 },
  { x: 342, y: 148, s: 0.9 },
  { x: 448, y: 150, s: 0.85 },
  { x: 582, y: 142, s: 1.05 },
  { x: 615, y: 152, s: 0.75 },
  { x: 730, y: 148, s: 0.92 },
  { x: 868, y: 144, s: 1.0 },
  { x: 985, y: 150, s: 0.88 },
  { x: 1118, y: 142, s: 1.08 },
  { x: 1144, y: 154, s: 0.76 },
  { x: 1246, y: 148, s: 0.88 },
  { x: 1352, y: 144, s: 0.95 },
];

/**
 * Horizonte decorativo nocturno del Polo Norte con estrellas, colinas nevadas,
 * bosque de pinos y un pueblito navideño sin deformación de proporción.
 */
export function FondoPoloNorte() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Estrellas sutiles en el cielo */}
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-[60vh] w-full opacity-80"
      >
        <circle cx="95" cy="70" r="1.4" fill="#FFFDF8" opacity="0.8" />
        <circle cx="210" cy="120" r="1.1" fill="#E5C158" opacity="0.7" />
        <circle cx="340" cy="55" r="1.6" fill="#FFFDF8" opacity="0.85" />
        <circle cx="480" cy="145" r="1.2" fill="#FFFDF8" opacity="0.6" />
        <circle cx="620" cy="80" r="1.5" fill="#E5C158" opacity="0.8" />
        <circle cx="755" cy="130" r="1.1" fill="#FFFDF8" opacity="0.65" />
        <circle cx="890" cy="65" r="1.7" fill="#FFFDF8" opacity="0.85" />
        <circle cx="1030" cy="115" r="1.3" fill="#E5C158" opacity="0.75" />
        <circle cx="1140" cy="85" r="1.2" fill="#FFFDF8" opacity="0.7" />
        <circle cx="150" cy="240" r="1.2" fill="#FFFDF8" opacity="0.5" />
        <circle cx="410" cy="260" r="1.4" fill="#E5C158" opacity="0.55" />
        <circle cx="690" cy="220" r="1.1" fill="#FFFDF8" opacity="0.5" />
        <circle cx="965" cy="250" r="1.5" fill="#FFFDF8" opacity="0.6" />
        <circle cx="1105" cy="210" r="1.2" fill="#E5C158" opacity="0.55" />
      </svg>

      {/* Colinas nevadas de fondo (pueden adaptarse al ancho completo) */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-32 w-full sm:h-44"
      >
        <path
          d="M0 115 Q260 60 560 105 T1120 92 T1440 112 L1440 220 L0 220 Z"
          fill="#0D2238"
          opacity="0.9"
        />
        <path
          d="M0 150 Q360 118 720 148 T1440 140 L1440 220 L0 220 Z"
          fill="#132F4C"
        />
      </svg>

      {/* Pinos y casas del pueblito con proporción 1:1 (xMidYMax slice) */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-44 w-full sm:h-52"
      >
        {/* Bosque de pinos nevados */}
        {PINOS.map((p, idx) => (
          <g key={`pino-${idx}`} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
            <rect x="13" y="34" width="4" height="10" fill="#3B2314" />
            <polygon points="15,0 3,20 27,20" fill="#0B261C" />
            <polygon points="15,10 0,34 30,34" fill="#103426" />
            <polyline
              points="7,14 15,0 23,14"
              fill="none"
              stroke="#E8EEF5"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </g>
        ))}

        {/* Pueblito de casas iluminadas con chimeneas */}
        {CASAS.map((casa, idx) => {
          const cx = casa.chimeneaDerecha ? 44 : 12;
          return (
            <g
              key={`casa-${idx}`}
              transform={`translate(${casa.x}, ${casa.y}) scale(${casa.scale ?? 1})`}
            >
              {/* Chimenea + humo suave */}
              <rect x={cx} y="4" width="11" height="24" fill="#5A2326" />
              <rect
                x={cx - 2}
                y="2"
                width="15"
                height="4"
                rx="1.5"
                fill="#E8EEF5"
                opacity="0.88"
              />
              <circle cx={cx + 5} cy="-6" r="3" fill="#E2E8F0" opacity="0.26" />
              <circle cx={cx + 9} cy="-14" r="4.2" fill="#E2E8F0" opacity="0.16" />

              {/* Fachada */}
              <rect x="8" y="26" width="52" height="36" rx="1" fill={casa.pared} />

              {/* Tejado con borde de nieve */}
              <polygon points="1,28 34,5 67,28" fill={casa.techo} />
              <polyline
                points="1,28 34,5 67,28"
                fill="none"
                stroke="#F1F5F9"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />

              {/* Ventanas iluminadas cálidas y puerta */}
              <rect
                x="15"
                y="36"
                width="10"
                height="10"
                rx="1.2"
                fill="#F6D365"
                opacity="0.92"
              />
              <path d="M20 36 V46 M15 41 H25" stroke="#5A2326" strokeWidth="0.9" />
              <rect
                x="43"
                y="36"
                width="10"
                height="10"
                rx="1.2"
                fill="#F6D365"
                opacity="0.92"
              />
              <path d="M48 36 V46 M43 41 H53" stroke="#5A2326" strokeWidth="0.9" />
              <rect x="29" y="42" width="10" height="20" rx="1.5" fill="#4A2511" />
              <circle cx="37" cy="52" r="1" fill="#E5C158" />
            </g>
          );
        })}

        {/* Nieve frontal cubriendo la base de las casas */}
        <path
          d="M0 192 Q360 174 720 190 T1440 184 L1440 220 L0 220 Z"
          fill="#153554"
        />
        <path
          d="M0 192 Q360 174 720 190 T1440 184 L1440 192 Q1080 180 720 197 Q360 181 0 199 Z"
          fill="#F1F5F9"
          opacity="0.32"
        />

        {/* Pocos padres (papá y mamá) con sus niños afuera de algunas casas */}
        {/* Grupo 1 (izquierda) */}
        <g transform="translate(96, 162)">
          {/* Papá */}
          <g transform="translate(0, 0)">
            <g className="padre-animado">
              <rect x="3" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <rect x="8" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <path d="M1 10 C1 7 13 7 13 10 L14 22 H0 Z" fill="#7A1C24" />
              <rect x="2" y="9" width="10" height="2.5" rx="1" fill="#E5C158" />
              <circle cx="7" cy="5.5" r="3.2" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1 10 1 10.5 4.5 Z" fill="#133828" />
            </g>
          </g>

          {/* Mamá */}
          <g transform="translate(19, 1)">
            <g className="padre-animado" style={{ animationDelay: "-1.1s" }}>
              <rect x="3.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <rect x="7.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <path d="M2 10 C2 7 12 7 12 10 L14 21 H0 Z" fill="#133828" />
              <rect x="2.5" y="9" width="9" height="2.2" rx="1" fill="#E5C158" />
              <path d="M3 5 C3 9 2 11 2 12 H12 C12 11 11 9 11 5 Z" fill="#4A2511" />
              <circle cx="7" cy="5.5" r="3" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1.2 10 1.2 10.5 4.5 Z" fill="#9B1C26" />
            </g>
          </g>

          {/* Niño/a */}
          <g transform="translate(38, 0)">
            <g className="nino-animado">
              <rect x="2" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <rect x="6" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <path d="M1 14 C1 12 9 12 9 14 L10 23 H0 Z" fill="#1B4332" />
              <rect x="2" y="13.5" width="6.5" height="2" rx="1" fill="#9B1C26" />
              <circle cx="5" cy="10" r="2.6" fill="#F5D0B5" />
              <path d="M2.5 9 C3 6.5 7 6.5 7.5 9 Z" fill="#C59B38" />
              <circle cx="5" cy="6.2" r="1.3" fill="#FFFDF8" />
              <path
                d="M8 15 L13 9"
                stroke="#1B4332"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="brazo-saludando"
              />
            </g>
          </g>
        </g>

        {/* Grupo 2 (centro) */}
        <g transform="translate(726, 163)">
          {/* Mamá */}
          <g transform="translate(0, 1)">
            <g className="padre-animado" style={{ animationDelay: "-0.7s" }}>
              <rect x="3.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <rect x="7.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <path d="M2 10 C2 7 12 7 12 10 L14 21 H0 Z" fill="#8C2F39" />
              <rect x="2.5" y="9" width="9" height="2.2" rx="1" fill="#F1F5F9" />
              <path d="M3 5 C3 9 2 11 2 12 H12 C12 11 11 9 11 5 Z" fill="#2B1810" />
              <circle cx="7" cy="5.5" r="3" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1.2 10 1.2 10.5 4.5 Z" fill="#1B4332" />
            </g>
          </g>

          {/* Papá */}
          <g transform="translate(19, 0)">
            <g className="padre-animado" style={{ animationDelay: "-1.8s" }}>
              <rect x="3" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <rect x="8" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <path d="M1 10 C1 7 13 7 13 10 L14 22 H0 Z" fill="#133828" />
              <rect x="2" y="9" width="10" height="2.5" rx="1" fill="#9B1C26" />
              <circle cx="7" cy="5.5" r="3.2" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1 10 1 10.5 4.5 Z" fill="#7A1C24" />
            </g>
          </g>

          {/* Niño/a */}
          <g transform="translate(38, 0)">
            <g className="nino-animado" style={{ animationDelay: "-1.4s" }}>
              <rect x="2" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <rect x="6" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <path d="M1 14 C1 12 9 12 9 14 L10 23 H0 Z" fill="#9B1C26" />
              <rect x="2" y="13.5" width="6.5" height="2" rx="1" fill="#E5C158" />
              <circle cx="5" cy="10" r="2.6" fill="#F5D0B5" />
              <path d="M2.5 9 C3 6.5 7 6.5 7.5 9 Z" fill="#1B4332" />
              <circle cx="5" cy="6.2" r="1.3" fill="#FFFDF8" />
            </g>
          </g>
        </g>

        {/* Grupo 3 (derecha) */}
        <g transform="translate(1264, 161)">
          {/* Niño/a */}
          <g transform="translate(0, 0)">
            <g className="nino-animado" style={{ animationDelay: "-2.7s" }}>
              <rect x="2" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <rect x="6" y="23" width="2.4" height="6" rx="1" fill="#1E293B" />
              <path d="M1 14 C1 12 9 12 9 14 L10 23 H0 Z" fill="#C59B38" />
              <rect x="2" y="13.5" width="6.5" height="2" rx="1" fill="#7A1C24" />
              <circle cx="5" cy="10" r="2.6" fill="#F5D0B5" />
              <path d="M2.5 9 C3 6.5 7 6.5 7.5 9 Z" fill="#133828" />
              <circle cx="5" cy="6.2" r="1.3" fill="#FFFDF8" />
              <path
                d="M2 15 L-3 9"
                stroke="#C59B38"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="brazo-saludando"
                style={{ transformOrigin: "bottom right" }}
              />
            </g>
          </g>

          {/* Mamá */}
          <g transform="translate(16, 1)">
            <g className="padre-animado" style={{ animationDelay: "-2.2s" }}>
              <rect x="3.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <rect x="7.5" y="20" width="2.6" height="8" rx="1" fill="#1E293B" />
              <path d="M2 10 C2 7 12 7 12 10 L14 21 H0 Z" fill="#7A1C24" />
              <rect x="2.5" y="9" width="9" height="2.2" rx="1" fill="#E5C158" />
              <path d="M3 5 C3 9 2 11 2 12 H12 C12 11 11 9 11 5 Z" fill="#5A3619" />
              <circle cx="7" cy="5.5" r="3" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1.2 10 1.2 10.5 4.5 Z" fill="#133828" />
            </g>
          </g>

          {/* Papá */}
          <g transform="translate(35, 0)">
            <g className="padre-animado" style={{ animationDelay: "-3.1s" }}>
              <rect x="3" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <rect x="8" y="21" width="3" height="8" rx="1" fill="#1E293B" />
              <path d="M1 10 C1 7 13 7 13 10 L14 22 H0 Z" fill="#2D3142" />
              <rect x="2" y="9" width="10" height="2.5" rx="1" fill="#E5C158" />
              <circle cx="7" cy="5.5" r="3.2" fill="#F5D0B5" />
              <path d="M3.5 4.5 C4 1 10 1 10.5 4.5 Z" fill="#9B1C26" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
