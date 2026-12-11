"use client";

import { useEffect, useState } from "react";
import type { HeroTheme } from "./ScreenGlitch";

/** Estilo activo. Se mantiene al pasar de una página a otra. */
export function useLudenTheme() {
  const [theme, setTheme] = useState<HeroTheme>(() =>
    typeof document !== "undefined" &&
    document.documentElement.dataset.ludenTheme === "editorial"
      ? "editorial"
      : "cyber"
  );

  useEffect(() => {
    document.documentElement.dataset.ludenTheme = theme;

    window.dispatchEvent(
      new CustomEvent("luden:theme-change", { detail: theme })
    );
  }, [theme]);

  return [theme, setTheme] as const;
}
