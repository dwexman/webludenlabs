import Image from "next/image";
import Link from "next/link";
import { contact } from "@/config/contact";
import { legalPages } from "@/config/legal";
import QuietBackdrop from "./QuietBackdrop";
import SectionLink from "./SectionLink";
import SiteIcon from "./SiteIcon";
import styles from "./Footer.module.css";

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "servicios", label: "Servicios" },
  { id: "proyectos", label: "Proyectos" },
  { id: "nosotros", label: "Nosotros" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <QuietBackdrop />

      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.lockup}>
            <Image
              src="/images/logomientras.png"
              alt=""
              width={72}
              height={72}
              className={styles.logo}
            />
            <p className={styles.name}>
              Luden <span>Labs</span>
            </p>
          </div>

          <p className={styles.intro}>
            Diseñamos y desarrollamos sitios web, tiendas online,
            plataformas y apps desde Santiago de Chile.
          </p>
        </div>

        <nav className={styles.panel} aria-labelledby="footer-sitio">
          <h2 id="footer-sitio">
            <SiteIcon name="compass" />
            Sitio
          </h2>
          <ul>
            {sections.map((item) => (
              <li key={item.id}>
                <SectionLink id={item.id}>
                  {item.label}
                  <SiteIcon name="arrow" />
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.panel}>
          <h2>
            <SiteIcon name="chat" />
            Contacto
          </h2>
          <ul>
            <li>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
                <SiteIcon name="arrow" />
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                {contact.email}
                <SiteIcon name="arrow" />
              </a>
            </li>
          </ul>
        </div>

        <nav className={styles.panel} aria-labelledby="footer-legal">
          <h2 id="footer-legal">
            <SiteIcon name="shield" />
            Legal
          </h2>
          <ul>
            {legalPages.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  {item.label}
                  <SiteIcon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className={styles.rights}>
          © {new Date().getFullYear()} Luden Labs. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
