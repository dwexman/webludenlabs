import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/config/contact";

export const metadata: Metadata = {
  title: "Términos de uso | Luden Labs",
  description:
    "Condiciones para usar el sitio de Luden Labs: contenidos, propiedad intelectual y enlaces externos.",
};

export default function TerminosPage() {
  return (
    <LegalPage
      path="/terminos"
      title="Términos de uso"
      intro="Estas son las condiciones para usar este sitio, donde Luden Labs presenta sus servicios y proyectos."
      summary={[
        {
          icon: "document",
          title: "Información general",
          text: "Precios y plazos se acuerdan aparte, en una propuesta o contrato.",
        },
        {
          icon: "badge",
          title: "Contenido protegido",
          text: "Puedes compartir enlaces. Para copiar contenido, pídenos permiso.",
        },
        {
          icon: "link",
          title: "Enlaces externos",
          text: "No controlamos los sitios de terceros que enlazamos.",
        },
      ]}
      sections={[
        {
          id: "informacion",
          title: "Información del sitio",
          body: (
            <>
            <p>
              El contenido de este sitio es informativo. Los precios, plazos y
              alcances de cada trabajo se acuerdan por separado en una propuesta
              o contrato, y esas condiciones son las que valen para el proyecto.
            </p>
            </>
          ),
        },
        {
          id: "propiedad",
          title: "Propiedad intelectual",
          body: (
            <>
            <p>
              La marca Luden Labs, el diseño, los textos y el código de este
              sitio pertenecen a Luden Labs. Puedes compartir enlaces al sitio,
              pero necesitas nuestra autorización para copiar o reutilizar su
              contenido.
            </p>
            <p>
              Los nombres, logos e imágenes de los proyectos pertenecen a sus
              respectivos dueños y se muestran como parte de nuestro portafolio.
              Si eres titular de alguno y quieres pedir un cambio, escríbenos.
            </p>
            </>
          ),
        },
        {
          id: "uso",
          title: "Uso permitido",
          body: (
            <>
            <p>
              Puedes navegar el sitio libremente. No está permitido intentar
              dañarlo, vulnerar su seguridad ni usarlo para fines ilegales.
            </p>
            </>
          ),
        },
        {
          id: "enlaces",
          title: "Enlaces externos",
          body: (
            <>
            <p>
              Algunos enlaces llevan a sitios de terceros, como WhatsApp o las
              webs de los proyectos. No controlamos su contenido ni sus
              políticas.
            </p>
            </>
          ),
        },
        {
          id: "disponibilidad",
          title: "Disponibilidad",
          body: (
            <>
            <p>
              Procuramos que el sitio esté siempre disponible y al día, pero
              puede tener interrupciones o errores. Si encuentras uno, te
              agradecemos que nos avises.
            </p>
            </>
          ),
        },
        {
          id: "datos",
          title: "Datos personales",
          body: (
            <>
            <p>
              El uso de tus datos se explica en la{" "}
              <Link href="/privacidad">política de privacidad</Link>.
            </p>
            </>
          ),
        },
        {
          id: "ley",
          title: "Ley aplicable",
          body: (
            <>
            <p>
              Estos términos se rigen por las leyes de Chile. Nada de lo que
              dicen limita los derechos que la ley te reconoce como consumidor.
            </p>
            </>
          ),
        },
        {
          id: "contacto-legal",
          title: "Contacto",
          body: (
            <>
            <p>
              Escríbenos a{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </p>
            </>
          ),
        },
      ]}
    />
  );
}
