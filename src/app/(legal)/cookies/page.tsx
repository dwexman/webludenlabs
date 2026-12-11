import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/config/contact";

export const metadata: Metadata = {
  title: "Política de cookies | Luden Labs",
  description:
    "El sitio de Luden Labs no usa cookies ni herramientas de seguimiento. Aquí te explicamos qué significa.",
};

// IMPORTANTE: si agregas Google Analytics, Meta Pixel, videos
// incrustados, mapas u otro servicio externo, este texto deja de ser
// cierto. Actualízalo y pide consentimiento antes de activarlos.

export default function CookiesPage() {
  return (
    <LegalPage
      path="/cookies"
      title="Política de cookies"
      intro="Este sitio no usa cookies. Puedes recorrerlo completo sin que guardemos información en tu navegador."
      summary={[
        {
          icon: "noCookie",
          title: "Cero cookies",
          text: "No instalamos cookies propias ni de terceros.",
        },
        {
          icon: "eye",
          title: "Sin seguimiento",
          text: "No usamos analítica ni píxeles publicitarios.",
        },
        {
          icon: "link",
          title: "Cuidado al salir",
          text: "Los sitios que enlazamos pueden usar sus propias cookies.",
        },
      ]}
      sections={[
        {
          id: "que-es",
          title: "Qué es una cookie",
          body: (
            <>
            <p>
              Es un archivo pequeño que un sitio guarda en tu navegador para
              recordar algo, como tu sesión o tus preferencias. Algunas también
              se usan para medir visitas o mostrar publicidad.
            </p>
            </>
          ),
        },
        {
          id: "este-sitio",
          title: "Qué pasa en este sitio",
          body: (
            <>
            <ul>
              <li>No instalamos cookies propias ni de terceros.</li>
              <li>No usamos herramientas de analítica ni píxeles publicitarios.</li>
              <li>
                No recordamos si elegiste el estilo Cyber o Editorial: al volver
                a cargar la página, parte de nuevo en Cyber.
              </li>
            </ul>
            <p>Por eso no te mostramos un aviso para aceptar cookies.</p>
            </>
          ),
        },
        {
          id: "enlaces",
          title: "Enlaces a otros sitios",
          body: (
            <>
            <p>
              Si abres WhatsApp o visitas la web de alguno de nuestros proyectos,
              sales de este sitio. Esas páginas pueden usar sus propias cookies,
              según sus políticas.
            </p>
            </>
          ),
        },
        {
          id: "borrar",
          title: "Cómo borrar cookies de tu navegador",
          body: (
            <>
            <p>
              Puedes ver, bloquear o borrar las cookies de cualquier sitio desde
              la configuración de privacidad de tu navegador.
            </p>
            </>
          ),
        },
        {
          id: "cambios",
          title: "Si esto cambia",
          body: (
            <>
            <p>
              Si más adelante incorporamos cookies que no sean indispensables,
              actualizaremos esta página y te pediremos permiso antes de usarlas.
            </p>
            </>
          ),
        },
        {
          id: "dudas",
          title: "Dudas",
          body: (
            <>
            <p>
              Escríbenos a{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>. También
              puedes leer nuestra{" "}
              <Link href="/privacidad">política de privacidad</Link>.
            </p>
            </>
          ),
        },
      ]}
    />
  );
}
