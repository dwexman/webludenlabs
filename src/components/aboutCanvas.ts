// Ciclo de dibujo compartido por las animaciones de Nosotros.
// Se detiene fuera de pantalla, con la pestaña oculta y cuando
// la persona pide menos movimiento (queda un cuadro fijo).

export type Frame = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Segundos de animación acumulados. */
  time: number;
  /** Entrada: pasa de 0 a 1 la primera vez que se ve. */
  reveal: number;
  editorial: boolean;
};

type Options = {
  canvases: HTMLCanvasElement[];
  measure?: (width: number, height: number) => void;
  draw: (frames: Frame[]) => void;
  revealSeconds?: number;
};

const FPS = 30;
const MAX_RATIO = 1.5;

export function runCanvas({
  canvases,
  measure,
  draw,
  revealSeconds = 2.4,
}: Options) {
  const main = canvases[0];
  const contexts = canvases.map((canvas) => canvas.getContext("2d"));

  if (!main || contexts.some((ctx) => !ctx)) return () => {};

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Arranca avanzado para que el primer cuadro ya tenga forma.
  let time = 8;
  let shown = 0;
  let frame = 0;
  let previous = 0;
  let visible = false;
  let width = 0;
  let height = 0;

  function render() {
    if (!width || !height) return;

    const progress = motion.matches
      ? 1
      : Math.min(1, shown / revealSeconds);

    const editorial =
      document.documentElement.dataset.ludenTheme === "editorial";

    draw(
      contexts.map((ctx) => {
        ctx!.clearRect(0, 0, width, height);

        return {
          ctx: ctx!,
          width,
          height,
          time,
          reveal: 1 - Math.pow(1 - progress, 3),
          editorial,
        };
      })
    );
  }

  const active = () =>
    visible && !document.hidden && !motion.matches;

  function tick(now: number) {
    if (!active()) return;

    const elapsed = (now - previous) / 1000;

    if (elapsed >= 1 / FPS - 0.002) {
      const step = Math.min(elapsed, 0.08);

      time += step;
      shown += step;
      previous = now;
      render();
    }

    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = performance.now();
    render();

    if (active()) frame = requestAnimationFrame(tick);
  }

  function resize() {
    width = main.clientWidth;
    height = main.clientHeight;

    const ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);

    canvases.forEach((canvas, index) => {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      contexts[index]!.setTransform(ratio, 0, 0, ratio, 0, 0);
    });

    measure?.(width, height);
    render();
  }

  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(main);

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(main);

  // Cada estilo tiene otras medidas, así que se vuelve a medir.
  const theme = new MutationObserver(() => {
    resize();
    sync();
  });
  theme.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-luden-theme"],
  });

  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    intersection.disconnect();
    theme.disconnect();
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
  };
}
