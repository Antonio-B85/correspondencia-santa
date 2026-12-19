interface CopoConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  soloDesktop?: boolean;
}

const COPOS: CopoConfig[] = [
  { left: "4%", size: 8, duration: "12s", delay: "-2s", opacity: 0.9 },
  { left: "9%", size: 6, duration: "15s", delay: "-9s", opacity: 0.8, soloDesktop: true },
  { left: "14%", size: 10, duration: "13s", delay: "-5s", opacity: 0.92 },
  { left: "19%", size: 7, duration: "17s", delay: "-11s", opacity: 0.82, soloDesktop: true },
  { left: "25%", size: 9, duration: "14s", delay: "-3s", opacity: 0.88 },
  { left: "30%", size: 6, duration: "16s", delay: "-13s", opacity: 0.8, soloDesktop: true },
  { left: "36%", size: 11, duration: "13.5s", delay: "-7s", opacity: 0.92 },
  { left: "42%", size: 7, duration: "18s", delay: "-1s", opacity: 0.82, soloDesktop: true },
  { left: "48%", size: 9, duration: "14.5s", delay: "-8s", opacity: 0.9 },
  { left: "54%", size: 6, duration: "15.5s", delay: "-4s", opacity: 0.8, soloDesktop: true },
  { left: "60%", size: 10, duration: "12.5s", delay: "-10s", opacity: 0.92 },
  { left: "66%", size: 7, duration: "17.5s", delay: "-6s", opacity: 0.85, soloDesktop: true },
  { left: "72%", size: 9, duration: "13.8s", delay: "-12s", opacity: 0.9 },
  { left: "78%", size: 6, duration: "16.2s", delay: "-2.5s", opacity: 0.8, soloDesktop: true },
  { left: "84%", size: 10, duration: "14.2s", delay: "-7.5s", opacity: 0.92 },
  { left: "90%", size: 7, duration: "15.8s", delay: "-14s", opacity: 0.84, soloDesktop: true },
  { left: "95%", size: 8, duration: "13.2s", delay: "-4.5s", opacity: 0.88 },
];

/**
 * Capa decorativa sutil de nieve animada solo con CSS (transform GPU).
 * En pantallas móviles reduce la cantidad de copos a la mitad para cuidar
 * la batería y el rendimiento, y respeta `prefers-reduced-motion`.
 */
export function NieveSutil() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo, idx) => (
        <span
          key={idx}
          className={`copo-nieve ${copo.soloDesktop ? "hidden sm:block" : ""}`}
          style={{
            left: copo.left,
            width: `${copo.size}px`,
            height: `${copo.size}px`,
            opacity: copo.opacity,
            animationDuration: copo.duration,
            animationDelay: copo.delay,
          }}
        />
      ))}
    </div>
  );
}
