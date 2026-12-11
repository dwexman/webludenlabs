"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { HeroTheme } from "./ScreenGlitch";
import styles from "./ThemeSwitch.module.css";

/* =========================================
   SELECTOR FLOTANTE
   ========================================= */

export default function ThemeSwitch({
  theme,
  onChange,
}: {
  theme: HeroTheme;
  onChange: (theme: HeroTheme) => void;
}) {
  const [portalTarget, setPortalTarget] =
    useState<HTMLElement | null>(null);

  const editorial = theme === "editorial";

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  if (!portalTarget) return null;

  return createPortal(
    <div data-theme={theme}>
      <div
        className={styles.themeSwitch}
        role="group"
        aria-label="Estilo visual de la página"
        style={{
          position: "fixed",
          zIndex: 1000,

          top: "auto",
          left: "auto",

          right:
            "max(16px, env(safe-area-inset-right))",

          bottom:
            "max(16px, env(safe-area-inset-bottom))",

          width: "max-content",
          maxWidth: "calc(100vw - 32px)",
          boxSizing: "border-box",

          margin: 0,
          padding: "10px 12px",

          transform: "none",
          pointerEvents: "auto",

          border: editorial
            ? "1px solid rgba(96, 76, 108, 0.28)"
            : "1px solid rgba(142, 122, 255, 0.42)",

          borderRadius: editorial ? 4 : 18,

          background: editorial
            ? "rgba(245, 241, 233, 0.96)"
            : "rgba(5, 7, 15, 0.93)",

          boxShadow: editorial
            ? "0 8px 30px rgba(58, 43, 68, 0.14)"
            : "0 8px 30px rgba(0, 0, 0, 0.45), 0 0 22px rgba(102, 82, 230, 0.12)",

          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <span className={styles.switchLabel}>
          Explora nuestros estilos
        </span>

        {(["cyber", "editorial"] as const).map(
          (value) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => onChange(value)}
              style={{ minHeight: 44 }}
            >
              {value === "cyber"
                ? "Cyber"
                : "Editorial"}
            </button>
          ),
        )}
      </div>
    </div>,
    portalTarget,
  );
}
