"use client";

import Link from "next/link";
import { useRef } from "react";
import { legalPages, legalUpdated } from "@/config/legal";
import HeroSphere from "./HeroSphere";
import QuietBackdrop from "./QuietBackdrop";
import ScreenGlitch, {
  type HeroTheme,
  type ScreenGlitchHandle,
} from "./ScreenGlitch";
import ThemeSwitch from "./ThemeSwitch";
import { useLudenTheme } from "./useLudenTheme";
import styles from "./LegalPage.module.css";

type Props = { path: string; title: string; intro: string };

export default function LegalHeader({ path, title, intro }: Props) {
  const [theme, setTheme] = useLudenTheme();
  const glitchRef = useRef<ScreenGlitchHandle>(null);

  const changeTheme = (next: HeroTheme) => {
    if (next !== theme) glitchRef.current?.transitionTo(next);
  };

  return (
    <header className={styles.header}>
      <QuietBackdrop />

      <div className={styles.headerInner}>
        <div className={styles.headline}>
          <h1>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <p className={styles.updated}>
            Última actualización: {legalUpdated}
          </p>
        </div>

        <div className={styles.sphere} aria-hidden="true">
          <HeroSphere theme={theme} />
        </div>

        <nav className={styles.tabs} aria-label="Documentos legales">
          {legalPages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === path ? "page" : undefined}
            >
              {item.short}
            </Link>
          ))}
        </nav>
      </div>

      <ThemeSwitch theme={theme} onChange={changeTheme} />

      {/* Aquí se viene a leer: solo cambia si la persona lo pide. */}
      <ScreenGlitch
        ref={glitchRef}
        theme={theme}
        onThemeChange={setTheme}
        hostId="documento-legal"
        auto={false}
      />
    </header>
  );
}
