"use client";

import { useEffect, useRef } from "react";
import { runCanvas, type Frame } from "./aboutCanvas";
import styles from "./About.module.css";

// Cintas de líneas que recorren Nosotros por detrás:
// nacen detrás de la foto y terminan en el bloque de contacto.

type Point = { x: number; y: number };
type Sample = Point & { nx: number; ny: number };

type Ribbon = {
  lines: number;
  /** Ancho de la cinta respecto del ancho de la sección. */
  spread: number;
  turns: number;
  speed: number;
  phase: number;
  cyber: string[];
  editorial: string[];
};

const SAMPLES = 96;

const RIBBONS: Ribbon[] = [
  {
    lines: 30,
    spread: 0.15,
    turns: 5.2,
    speed: 0.26,
    phase: 0.4,
    cyber: ["#39d5ff", "#2b7bff", "#7a4dff", "#d07bff"],
    editorial: ["#b7aca0", "#8f809b", "#6f6579", "#b7aca0"],
  },
  {
    lines: 24,
    spread: 0.12,
    turns: 4.4,
    speed: -0.21,
    phase: 2.1,
    cyber: ["#a45aff", "#5c5bff", "#2589ff", "#62cfff"],
    editorial: ["#a394ad", "#c0b5a8", "#8f809b", "#b7aca0"],
  },
  {
    lines: 16,
    spread: 0.075,
    turns: 4.8,
    speed: 0.3,
    phase: 1.2,
    cyber: ["#2589ff", "#39d5ff", "#7a4dff", "#d07bff"],
    editorial: ["#b7aca0", "#8f809b", "#a394ad", "#c0b5a8"],
  },
];

// Pulsos que viajan por una línea concreta de cada cinta.
const PULSES = [
  { ribbon: 0, line: -0.82, speed: 0.07, phase: 0.05 },
  { ribbon: 0, line: -0.2, speed: 0.055, phase: 0.42 },
  { ribbon: 0, line: 0.45, speed: 0.08, phase: 0.71 },
  { ribbon: 0, line: 0.92, speed: 0.06, phase: 0.24 },
  { ribbon: 1, line: -0.7, speed: 0.062, phase: 0.3 },
  { ribbon: 1, line: 0.1, speed: 0.075, phase: 0.62 },
  { ribbon: 1, line: 0.8, speed: 0.05, phase: 0.9 },
  { ribbon: 2, line: -0.5, speed: 0.08, phase: 0.15 },
  { ribbon: 2, line: 0.6, speed: 0.065, phase: 0.65 },
];

/** Curva suave que pasa por todos los puntos (Catmull-Rom). */
function buildSpine(points: Point[]): Sample[] {
  const last = points.length - 1;

  const at = (u: number): Point => {
    const position = Math.min(u * last, last - 0.0001);
    const i = Math.floor(position);
    const f = position - i;

    const a = points[Math.max(0, i - 1)];
    const b = points[i];
    const c = points[i + 1];
    const d = points[Math.min(last, i + 2)];

    const mix = (k: "x" | "y") =>
      0.5 *
      (2 * b[k] +
        (c[k] - a[k]) * f +
        (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f +
        (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f);

    return { x: mix("x"), y: mix("y") };
  };

  return Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const u = i / SAMPLES;
    const point = at(u);
    const before = at(Math.max(0, u - 0.01));
    const after = at(Math.min(1, u + 0.01));
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    const length = Math.hypot(dx, dy) || 1;

    return { ...point, nx: -dy / length, ny: dx / length };
  });
}

export default function AboutLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;

    if (!canvas || !section) return;

    let spines: Sample[][] = [];

    const pointer = { x: 0, y: 0, strength: 0, target: 0 };

    function measure(width: number, height: number) {
      const base = canvas!.getBoundingClientRect();

      const box = (name: string) => {
        const rect = section!
          .querySelector(`[data-lines="${name}"]`)
          ?.getBoundingClientRect();

        return rect
          ? {
              left: rect.left - base.left,
              top: rect.top - base.top,
              width: rect.width,
              height: rect.height,
            }
          : { left: 0, top: 0, width, height: height / 2 };
      };

      const photo = box("foto");
      const contact = box("contacto");
      const photoBottom = photo.top + photo.height;
      const wide = width > 900;

      spines = [
        buildSpine([
          { x: -width * 0.12, y: photo.top + photo.height * 0.82 },
          {
            x: photo.left + photo.width * 0.42,
            y: photo.top + photo.height * 0.42,
          },
          {
            x: photo.left + photo.width * (wide ? 1.22 : 0.9),
            y: photo.top + photo.height * 0.1,
          },
          { x: width * 0.84, y: photo.top + photo.height * 0.2 },
          { x: width * 1.12, y: photo.top - photo.height * 0.12 },
        ]),
        buildSpine([
          { x: width * 1.1, y: photo.top + photo.height * 0.5 },
          { x: width * 0.93, y: photo.top + photo.height * 0.95 },
          {
            x: width * 0.5,
            y: (photoBottom + (wide ? contact.top : photoBottom)) / 2,
          },
          {
            x: width * 0.14,
            y: contact.top + contact.height * 0.45,
          },
          { x: -width * 0.12, y: contact.top + contact.height * 1.1 },
        ]),
        buildSpine([
          { x: -width * 0.1, y: contact.top + contact.height * 1.25 },
          { x: width * 0.3, y: contact.top + contact.height * 1.12 },
          { x: width * 0.72, y: contact.top + contact.height * 0.62 },
          { x: width * 1.1, y: contact.top + contact.height * 0.3 },
        ]),
      ];
    }

    function place(
      ribbon: Ribbon,
      spine: Sample[],
      line: number,
      u: number,
      time: number,
      width: number
    ): Point {
      const exact = Math.min(Math.max(u, 0), 1) * SAMPLES;
      const i = Math.min(Math.floor(exact), SAMPLES - 1);
      const f = exact - i;
      const a = spine[i];
      const b = spine[i + 1];

      // La cinta se tuerce: en cada giro las líneas se cruzan.
      const twist =
        u * ribbon.turns + time * ribbon.speed + ribbon.phase;

      const half = Math.max(width, 620) * ribbon.spread;

      const offset =
        line * half * Math.cos(twist + line * 0.55) +
        Math.sin(u * 8 + time * 0.55 + line * 1.7) * half * 0.13;

      let x = a.x + (b.x - a.x) * f + (a.nx + (b.nx - a.nx) * f) * offset;
      let y = a.y + (b.y - a.y) * f + (a.ny + (b.ny - a.ny) * f) * offset;

      // Se apartan al pasar el cursor.
      if (pointer.strength > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const push =
          Math.exp(-(distance * distance) / 17000) *
          46 *
          pointer.strength;

        x += (dx / distance) * push;
        y += (dy / distance) * push;
      }

      return { x, y };
    }

    function drawRibbon(
      { ctx, width, time, reveal, editorial }: Frame,
      ribbon: Ribbon,
      spine: Sample[]
    ) {
      const colors = editorial ? ribbon.editorial : ribbon.cyber;
      const gradient = ctx.createLinearGradient(0, 0, width, 0);

      colors.forEach((color, i) =>
        gradient.addColorStop(i / (colors.length - 1), color)
      );

      ctx.strokeStyle = gradient;

      const end = Math.max(2, Math.round(SAMPLES * reveal));

      for (let j = 0; j < ribbon.lines; j++) {
        const line = (j / (ribbon.lines - 1)) * 2 - 1;
        const accent = j % 7 === 3;

        ctx.beginPath();

        let previous = place(ribbon, spine, line, 0, time, width);
        ctx.moveTo(previous.x, previous.y);

        for (let i = 1; i <= end; i++) {
          const point = place(
            ribbon,
            spine,
            line,
            i / SAMPLES,
            time,
            width
          );

          ctx.quadraticCurveTo(
            previous.x,
            previous.y,
            (previous.x + point.x) / 2,
            (previous.y + point.y) / 2
          );
          previous = point;
        }

        // Brillo ancho solo en las líneas principales.
        if (accent && !editorial) {
          ctx.globalAlpha = 0.1;
          ctx.lineWidth = 8;
          ctx.stroke();
        }

        ctx.globalAlpha = editorial
          ? accent
            ? 0.72
            : 0.34
          : accent
            ? 0.85
            : 0.3;
        ctx.lineWidth = accent ? 1.35 : 0.8;
        ctx.stroke();
      }
    }

    function drawPulse(
      { ctx, width, time, reveal, editorial }: Frame,
      pulse: (typeof PULSES)[number]
    ) {
      const ribbon = RIBBONS[pulse.ribbon];
      const spine = spines[pulse.ribbon];
      const u = (time * pulse.speed + pulse.phase) % 1;

      if (u > reveal) return;

      const head = place(ribbon, spine, pulse.line, u, time, width);

      if (editorial) {
        // Perla, igual que los satélites del inicio.
        const pearl = ctx.createRadialGradient(
          head.x - 2,
          head.y - 2.4,
          0.4,
          head.x,
          head.y,
          6
        );
        pearl.addColorStop(0, "#fffef8");
        pearl.addColorStop(0.35, "#d9d0dc");
        pearl.addColorStop(1, "#83768a");

        ctx.globalAlpha = 1;
        ctx.fillStyle = pearl;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      // Sin remate redondo: los tramos sumados dejarían puntos.
      ctx.lineCap = "butt";
      ctx.strokeStyle = "#bfe9ff";
      ctx.lineWidth = 2;

      let previous = head;

      for (let k = 1; k <= 16; k++) {
        const point = place(
          ribbon,
          spine,
          pulse.line,
          u - k * 0.005,
          time,
          width
        );

        ctx.globalAlpha = 0.9 * Math.pow(1 - k / 17, 1.6);
        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
        previous = point;
      }

      const glow = ctx.createRadialGradient(
        head.x,
        head.y,
        0,
        head.x,
        head.y,
        20
      );
      glow.addColorStop(0, "#ffffff");
      glow.addColorStop(0.14, "#bfe9ff");
      glow.addColorStop(0.4, "rgba(70, 130, 255, 0.35)");
      glow.addColorStop(1, "rgba(70, 90, 255, 0)");

      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      const base = canvas!.getBoundingClientRect();

      pointer.x = event.clientX - base.left;
      pointer.y = event.clientY - base.top;
      pointer.target = 1;
    }

    function onLeave() {
      pointer.target = 0;
    }

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    const stop = runCanvas({
      canvases: [canvas],
      measure,
      draw([frame]) {
        pointer.strength +=
          (pointer.target - pointer.strength) * 0.09;

        frame.ctx.lineCap = "round";
        frame.ctx.globalCompositeOperation = frame.editorial
          ? "source-over"
          : "lighter";

        RIBBONS.forEach((ribbon, i) =>
          drawRibbon(frame, ribbon, spines[i])
        );
        PULSES.forEach((pulse) => drawPulse(frame, pulse));

        frame.ctx.globalAlpha = 1;
      },
    });

    return () => {
      stop();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className={styles.lines} aria-hidden="true" />
  );
}
