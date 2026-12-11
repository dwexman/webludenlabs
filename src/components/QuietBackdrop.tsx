import type { CSSProperties } from "react";
import styles from "./QuietBackdrop.module.css";

// Fondo tranquilo, en la misma línea de "Lo que creamos":
// puntos tenues, estrellas y circuitos finos con pulsos de luz.
// El padre debe tener position: relative e isolation: isolate.

const CIRCUITS = [
  "M0 92H210L246 128H452L486 94H640",
  "M1440 70H1232L1198 104H996L960 140H842",
  "M0 452H300L338 414H548L580 446H700",
  "M1440 420H1180L1142 458H940L908 426H790",
];

const NODES = [
  [640, 94],
  [842, 140],
  [700, 446],
  [790, 426],
];

export default function QuietBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.dots} />

      <svg
        className={styles.circuit}
        viewBox="0 0 1440 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path className={styles.trace} d={CIRCUITS.join("")} />

        {CIRCUITS.map((d, i) => (
          <path
            key={d}
            className={styles.pulse}
            pathLength="100"
            d={d}
            style={{ animationDelay: `${-i * 2.6}s` }}
          />
        ))}

        {NODES.map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            className={styles.node}
            cx={cx}
            cy={cy}
            r="2.6"
          />
        ))}
      </svg>

      {Array.from({ length: 26 }, (_, i) => (
        <i
          key={i}
          className={styles.star}
          style={
            {
              left: `${(i * 61.8034 + 4) % 100}%`,
              top: `${(i * 37.719 + 6) % 100}%`,
              "--size": `${i % 6 === 0 ? 2.6 : 1.4}px`,
              "--delay": `${-i * 0.63}s`,
              "--duration": `${4 + (i % 5)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
