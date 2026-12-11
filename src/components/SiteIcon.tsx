// Íconos de trazo para el footer y las páginas legales.

const paths = {
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.6 5.4-2 5.2-5.2 2 2-5.2 5.2-2Z",
  chat: "M20.5 11.6a8.1 8.1 0 0 1-12 7.1L4 20l1.3-4.3a8.1 8.1 0 1 1 15.2-4.1ZM8.8 11.7h.01M12.4 11.7h.01M16 11.7h.01",
  shield: "M12 3 5 5.8v5.4c0 4.4 2.9 7.9 7 9.8 4.1-1.9 7-5.4 7-9.8V5.8L12 3Zm-3 9 2.2 2.2L15.4 10",
  mail: "M4 6h16v12H4V6Zm0 1.2 8 6 8-6",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7M10.4 10.5v5.5M13.6 10.5v5.5",
  noCookie: "M7.1 5.1A9 9 0 0 0 18.9 16.9M9.6 3.5A9 9 0 0 0 10 8a4 4 0 0 0 4 4 9 9 0 0 0 6.6 1.6M3.5 3.5l17 17M9 13h.01M12.5 16h.01",
  eye: "M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Zm9.2-2.7a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Z",
  link: "M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1",
  document: "M6 3h8.5L18 6.5V21H6V3Zm8 0v4h4M9 12h6M9 15.5h6",
  badge: "M12 3.2a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM8.6 14.2 7.4 21l4.6-2.5 4.6 2.5-1.2-6.8",
  arrow: "M5 12h14m-6-6 6 6-6 6",
} as const;

export type SiteIconName = keyof typeof paths;

export default function SiteIcon({ name }: { name: SiteIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
