import type { ReactNode } from "react";
import LegalHeader from "./LegalHeader";
import SiteIcon, { type SiteIconName } from "./SiteIcon";
import styles from "./LegalPage.module.css";

type Props = {
  path: string;
  title: string;
  intro: string;
  /** Lo esencial, para quien no va a leer todo. */
  summary: { icon: SiteIconName; title: string; text: string }[];
  sections: { id: string; title: string; body: ReactNode }[];
};

export default function LegalPage({
  path,
  title,
  intro,
  summary,
  sections,
}: Props) {
  return (
    <article id="documento-legal" className={styles.page}>
      <LegalHeader path={path} title={title} intro={intro} />

      <div className={styles.container}>
        <ul className={styles.summary} aria-label="Lo esencial">
          {summary.map((item) => (
            <li key={item.title} className={styles.card}>
              <span className={styles.cardIcon}>
                <SiteIcon name={item.icon} />
              </span>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.layout}>
          <nav className={styles.index} aria-labelledby="indice-legal">
            <p id="indice-legal">En esta página</p>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.sections}>
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.panel}
                aria-labelledby={`${section.id}-titulo`}
              >
                <h2 id={`${section.id}-titulo`}>{section.title}</h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
