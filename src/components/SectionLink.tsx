"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Enlace a una sección del inicio, desde cualquier página. */
export default function SectionLink({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  // En el inicio se usa el ancla del navegador: Link no vuelve a
  // desplazar si la dirección ya termina en ese mismo #id.
  return usePathname() === "/" ? (
    <a href={`#${id}`}>{children}</a>
  ) : (
    <Link href={`/#${id}`}>{children}</Link>
  );
}
