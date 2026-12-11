// =============================================
// DATOS LEGALES
// Completa estos campos cuando los tengas: aparecen solos en la
// política de privacidad. Mientras estén en null, no se muestran.
// =============================================

export const legal: {
  razonSocial: string | null;
  rut: string | null;
  representante: string | null;
  domicilio: string | null;
} = {
  razonSocial: null,
  rut: null,
  representante: null,
  domicilio: null,
};

// Cambia la fecha cada vez que modifiques alguno de los textos legales.
export const legalUpdated = "10 de diciembre de 2026";

export const legalPages = [
  { href: "/privacidad", label: "Política de privacidad", short: "Privacidad" },
  { href: "/cookies", label: "Política de cookies", short: "Cookies" },
  { href: "/terminos", label: "Términos de uso", short: "Términos" },
];
