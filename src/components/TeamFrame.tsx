"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { runCanvas, type Frame } from "./aboutCanvas";
import styles from "./About.module.css";

export type TeamPhoto = { src: string; alt: string };

const TAU = Math.PI * 2;

// Órbitas bajas: con la foto puesta cruzan a la altura
// del cuerpo y no pasan por encima de las caras.
const ORBITS = [
  {
    radius: 0.605,
    flat: 0.2,
    roll: -0.2,
    speed: 0.5,
    phase: 0.6,
    cyber: "#65baff",
    editorial: "#94869e",
  },
  {
    radius: 0.565,
    flat: 0.27,
    roll: 0.17,
    speed: -0.36,
    phase: 3.4,
    cyber: "#b68aff",
    editorial: "#b0a497",
  },
];

// El lienzo sobresale del marco: deben coincidir con .orbit en el CSS.
const OVERSCAN = 1.5;

function drawOrbits(frame: Frame, front: boolean) {
  const { ctx, width, height, time, reveal, editorial } = frame;
  const frameWidth = width / OVERSCAN;
  const cx = width / 2;
  const cy = height * 0.655;

  for (const orbit of ORBITS) {
    const color = editorial ? orbit.editorial : orbit.cyber;
    const rx = frameWidth * orbit.radius;
    const ry = rx * (orbit.flat + Math.sin(time * 0.35 + orbit.phase) * 0.045);
    const roll = orbit.roll + Math.sin(time * 0.22 + orbit.phase) * 0.05;

    // De 0 a π es la mitad que queda más cerca.
    const start = front ? 0 : Math.PI;

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = color;

    const stroke = (alpha: number, lineWidth: number) => {
      ctx.globalAlpha = alpha;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, roll, start, start + Math.PI * reveal);
      ctx.stroke();
    };

    if (!editorial) stroke(front ? 0.16 : 0.07, 9);
    stroke(front ? 0.95 : 0.45, front ? 2.2 : 1.4);

    const angle = (((time * orbit.speed + orbit.phase) % TAU) + TAU) % TAU;

    if (angle < Math.PI === front && reveal > 0.95) {
      const ex = Math.cos(angle) * rx;
      const ey = Math.sin(angle) * ry;
      const x = cx + ex * Math.cos(roll) - ey * Math.sin(roll);
      const y = cy + ex * Math.sin(roll) + ey * Math.cos(roll);
      const size = 8 + Math.sin(angle) * 2.5;

      const ball = ctx.createRadialGradient(
        x - size * 0.35,
        y - size * 0.45,
        size * 0.05,
        x,
        y,
        size
      );
      ball.addColorStop(0, editorial ? "#fffef8" : "#effaff");
      ball.addColorStop(0.2, editorial ? "#ece7dd" : "#84caff");
      ball.addColorStop(0.5, editorial ? "#b9adc0" : "#143d8b");
      ball.addColorStop(1, color);

      ctx.globalAlpha = 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = editorial ? 3 : 18;
      ctx.fillStyle = ball;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, TAU);
      ctx.fill();
    }

    ctx.restore();
  }
}

export default function TeamFrame({ photo }: { photo: TeamPhoto | null }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;

    if (!back || !front) return;

    return runCanvas({
      canvases: [back, front],
      draw([behind, ahead]) {
        drawOrbits(behind, false);
        drawOrbits(ahead, true);
      },
    });
  }, []);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    const stage = stageRef.current;

    if (!stage || event.pointerType === "touch") return;

    const box = stage.getBoundingClientRect();

    stage.style.setProperty(
      "--px",
      ((event.clientX - box.left) / box.width - 0.5).toFixed(3)
    );
    stage.style.setProperty(
      "--py",
      ((event.clientY - box.top) / box.height - 0.5).toFixed(3)
    );
  }

  function settle() {
    stageRef.current?.style.removeProperty("--px");
    stageRef.current?.style.removeProperty("--py");
  }

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-lines="foto"
      onPointerMove={tilt}
      onPointerLeave={settle}
    >
      <svg
        className={styles.ghosts}
        viewBox="0 0 400 500"
        fill="none"
        aria-hidden="true"
      >
        {/* Esquinas cortadas en Cyber, rectas en Editorial. */}
        {["ghostFar", "ghostNear"].map((depth) => (
          <g key={depth} className={styles[depth]}>
            <polygon points="0,20 20,0 380,0 400,20 400,480 380,500 20,500 0,480" />
            <rect width="400" height="500" />
          </g>
        ))}
      </svg>

      <canvas ref={backRef} className={styles.orbit} aria-hidden="true" />

      <div className={styles.photo}>
        <div className={styles.photoInner}>
          {photo ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 900px) 90vw, 520px"
              className={styles.photoImage}
            />
          ) : (
            <div className={styles.photoEmpty} aria-hidden="true">
              <Image
                src="/images/logomientras.png"
                alt=""
                width={400}
                height={500}
                className={styles.photoLogo}
              />
            </div>
          )}

          <span className={styles.sheen} aria-hidden="true" />

          <div
            className={`${styles.photoCaption} ${
              photo ? styles.onPhoto : ""
            }`}
            aria-hidden="true"
          >
            <span>LUDEN LABS</span>
            <span>SANTIAGO — CHILE</span>
          </div>
        </div>
      </div>

      <canvas
        ref={frontRef}
        className={`${styles.orbit} ${styles.orbitFront}`}
        aria-hidden="true"
      />
    </div>
  );
}
