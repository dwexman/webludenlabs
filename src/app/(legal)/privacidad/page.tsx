import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { contact } from "@/config/contact";
import { legal } from "@/config/legal";

export const metadata: Metadata = {
  title: "Política de privacidad | Luden Labs",
  description:
    "Qué datos recibe Luden Labs cuando visitas el sitio o nos escribes, para qué los usamos y cómo ejercer tus derechos.",
};

export default function PrivacidadPage() {
  const email = <a href={`mailto:${contact.email}`}>{contact.email}</a>;

  const details = [
    ["Razón social", legal.razonSocial],
    ["RUT", legal.rut],
    ["Representante legal", legal.representante],
    ["Domicilio", legal.domicilio],
  ].filter(([, value]) => value);

  return (
    <LegalPage
      path="/privacidad"
      title="Política de privacidad"
      intro="Aquí te contamos qué datos tuyos recibimos cuando visitas este sitio o nos escribes, para qué los usamos y cómo pedir que los corrijamos o eliminemos."
      summary={[
        {
          icon: "mail",
          title: "Solo lo que nos escribes",
          text: "No hay formularios ni cuentas. Recibimos tus datos cuando nos contactas.",
        },
        {
          icon: "shield",
          title: "No vendemos tus datos",
          text: "Los usamos para responderte y trabajar en tu proyecto.",
        },
        {
          icon: "trash",
          title: "Puedes pedir que los borremos",
          text: "Nos escribes y respondemos dentro de dos días hábiles.",
        },
      ]}
      sections={[
        {
          id: "responsable",
          title: "Quién es responsable de tus datos",
          body: (
            <>
            <p>
              Luden Labs, estudio digital de Santiago de Chile. Para cualquier
              tema relacionado con tus datos, escríbenos a {email}.
            </p>
            {details.length > 0 && (
              <ul>
                {details.map(([label, value]) => (
                  <li key={label}>
                    <strong>{label}:</strong> {value}
                  </li>
                ))}
              </ul>
            )}
            </>
          ),
        },
        {
          id: "datos",
          title: "Qué datos recibimos",
          body: (
            <>
            <ul>
              <li>
                <strong>Cuando nos escribes</strong> por WhatsApp o correo: tu
                nombre, tu número o dirección de correo y lo que nos cuentes en
                el mensaje.
              </li>
              <li>
                <strong>Cuando visitas el sitio:</strong> el servidor que lo
                aloja puede registrar datos técnicos, como tu dirección IP, el
                navegador, la página visitada y la hora.
              </li>
            </ul>
            <p>
              Este sitio no tiene formularios, cuentas de usuario ni pagos, y no
              usa cookies. Puedes ver el detalle en la{" "}
              <Link href="/cookies">política de cookies</Link>. Tampoco obtenemos
              datos tuyos de otras fuentes.
            </p>
            </>
          ),
        },
        {
          id: "usos",
          title: "Para qué los usamos",
          body: (
            <>
            <ul>
              <li>Responder tu mensaje y preparar una propuesta si la pides.</li>
              <li>Coordinar y desarrollar el proyecto, si trabajamos juntos.</li>
              <li>Mantener el sitio funcionando y protegerlo de abusos.</li>
            </ul>
            <p>
              Usamos los datos de tus mensajes porque tú decides entregárnoslos
              para esos fines. Puedes retirar esa autorización cuando quieras.
              No los usamos para enviarte publicidad ni para tomar decisiones
              automatizadas sobre ti.
            </p>
            </>
          ),
        },
        {
          id: "terceros",
          title: "Con quién se comparten",
          body: (
            <>
            <p>
              No vendemos ni arrendamos tus datos. Los servicios que usamos para
              comunicarnos y publicar el sitio sí los procesan: WhatsApp (Meta),
              Gmail (Google) y nuestro proveedor de alojamiento web. Estas
              empresas pueden guardar información fuera de Chile y tienen sus
              propias políticas de privacidad. También entregaremos datos si una
              autoridad los exige conforme a la ley.
            </p>
            </>
          ),
        },
        {
          id: "plazos",
          title: "Cuánto tiempo los guardamos",
          body: (
            <>
            <p>
              Guardamos tus mensajes mientras dure la conversación o el proyecto.
              Después conservamos solo lo necesario para cumplir obligaciones
              legales, tributarias o del contrato. Puedes pedirnos que los
              eliminemos antes.
            </p>
            </>
          ),
        },
        {
          id: "seguridad",
          title: "Cómo los protegemos",
          body: (
            <>
            <p>
              Solo el equipo de Luden Labs accede a los mensajes que nos envías.
              Te recomendamos no mandarnos claves ni datos sensibles por
              WhatsApp o correo.
            </p>
            </>
          ),
        },
        {
          id: "derechos",
          title: "Tus derechos",
          body: (
            <>
            <p>
              La Ley N° 19.628 sobre protección de la vida privada te permite
              pedirnos, sin costo:
            </p>
            <ul>
              <li>
                saber qué datos tuyos tenemos, de dónde vienen, para qué los
                usamos y a quién se entregan;
              </li>
              <li>corregirlos si están equivocados o incompletos;</li>
              <li>eliminarlos o bloquearlos.</li>
            </ul>
            <p>
              Escríbenos a {email} e indícanos qué necesitas. Te responderemos
              dentro de dos días hábiles. Si no lo hacemos o rechazamos tu
              solicitud, puedes reclamar ante el juzgado civil que corresponda a
              nuestro domicilio.
            </p>
            <p>
              El 15 de octubre de 2027 entra en vigencia la Ley N° 21.719, que
              agrega otros derechos, como la oposición y la portabilidad, y crea
              la Agencia de Protección de Datos Personales. Actualizaremos esta
              política cuando corresponda.
            </p>
            </>
          ),
        },
        {
          id: "cambios",
          title: "Cambios en esta política",
          body: (
            <>
            <p>
              Si cambiamos algo, publicaremos la nueva versión en esta página con
              su fecha de actualización.
            </p>
            </>
          ),
        },
      ]}
    />
  );
}
