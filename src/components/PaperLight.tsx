"use client";

import { useEffect, useRef } from "react";
import styles from "./PaperLight.module.css";

// Fondo único de todo el estilo Editorial: luz de ventana y sombra de hojas.
// Vive en la esquina derecha y acompaña a la persona de sección en sección:
// al bajar se queda un poco atrás y enseguida se desliza de vuelta a su esquina.

const LEAVES = [
  [64, 388, -62, 1],
  [128, 356, 28, 1.05],
  [132, 296, -70, 1.15],
  [206, 282, 22, 1.2],
  [204, 212, -76, 1.2],
  [284, 214, 14, 1.15],
  [286, 146, -80, 1.05],
  [358, 158, 6, 1],
  [372, 96, -58, 0.95],
];

/** Cuánto se retrasa al hacer scroll, su máximo en px y lo que tarda en volver. */
const FOLLOW = 0.22;
const MAX_LAG = 90;
const RETURN_MS = 320;

export default function PaperLight() {
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slide = slideRef.current;
    if (!slide) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    let lastTime = 0;
    let lag = 0;
    let frame = 0;

    const draw = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      const y = window.scrollY;

      lag = (lag - (y - lastY) * FOLLOW) * Math.exp(-elapsed / RETURN_MS);
      lag = Math.max(-MAX_LAG, Math.min(MAX_LAG, lag));
      if (reduced.matches || Math.abs(lag) < 0.1) lag = 0;

      lastY = y;
      lastTime = lag ? time : 0;
      slide.style.transform = `translate3d(0, ${lag}px, 0)`;
      frame = lag ? requestAnimationFrame(draw) : 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className={styles.light} aria-hidden="true">
      <div ref={slideRef} className={styles.slide}>
        <div className={styles.window} />

        <svg className={styles.branch} viewBox="0 0 460 440">
          <path
            d="M10 430C120 390 250 250 400 96"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
          />
          {LEAVES.map(([x, y, angle, scale]) => (
            <path
              key={`${x}-${y}`}
              d="M0 0C22-26 66-30 104 0 66 30 22 26 0 0Z"
              fill="currentColor"
              transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
