import { contact } from "@/config/contact";
import AboutLines from "./AboutLines";
import TeamFrame, { type TeamPhoto } from "./TeamFrame";
import styles from "./About.module.css";

// =============================================
// FOTO DEL EQUIPO
// 1. Guarda la foto en /public/images/equipo.jpg
// 2. Cambia null por:
//    { src: "/images/equipo.jpg", alt: "El equipo de Luden Labs" }
// Formato ideal: vertical 4:5, por ejemplo 1200 × 1500 px.
// =============================================

const teamPhoto: TeamPhoto | null = null;

const principles = [
  {
    title: "Trato directo",
    text: "Conversas con las mismas personas que diseñan y programan tu proyecto.",
  },
  {
    title: "Hecho a tu medida",
    text: "Partimos por lo que tu negocio necesita y desde ahí elegimos el diseño y la tecnología.",
  },
  {
    title: "Listo para usar",
    text: "Te entregamos algo que puedes manejar en el día a día, en el computador y en el celular.",
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className={styles.section}
      aria-labelledby="nosotros-titulo"
    >
      <AboutLines />

      <div className={styles.container}>
        <div className={styles.kicker}>
          <span>NOSOTROS</span>
          <span className={styles.signature}>ESTUDIO DIGITAL</span>
        </div>

        <div className={styles.layout}>
          <TeamFrame photo={teamPhoto} />

          <div className={styles.copy}>
            <h2 id="nosotros-titulo" className={styles.heading}>
              Quiénes somos.
            </h2>

            <p className={styles.lead}>
              Somos un estudio digital de Santiago de Chile. Diseñamos y
              desarrollamos sitios web, tiendas online, plataformas y apps.
            </p>

            <p className={styles.text}>
              Trabajamos con marcas, profesionales y empresas, dentro y
              fuera de Chile, desde la primera idea hasta que el proyecto
              está en línea.
            </p>

            <ul className={styles.principles}>
              {principles.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          id="contacto"
          className={styles.contact}
          data-lines="contacto"
        >
          <div>
            <h2 className={styles.contactTitle}>
              ¿Tienes un proyecto en mente?
            </h2>
            <p className={styles.contactText}>
              Cuéntanos qué necesitas y lo conversamos.
            </p>
          </div>

          <div className={styles.contactActions}>
            <a
              className={`${styles.action} ${styles.primary}`}
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>WhatsApp</span>
            </a>

            <a
              className={styles.action}
              href={`mailto:${contact.email}`}
            >
              <small>Correo</small>
              <span>{contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
