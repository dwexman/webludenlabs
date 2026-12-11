"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import CyberProjectsStage, {
  type Project,
} from "./CyberProjectsStage";
import styles from "./Projects.module.css";
import motion from "./ProjectsMotion.module.css";

// =============================================
// PROYECTOS DESTACADOS
// Imágenes en /public/images/proyectos:
//   <id>-portada.webp  → vista editorial y ficha
//   <id>-tarjeta.webp  → tarjeta cyber
//   <id>-1..3.webp     → galería
// =============================================

const featuredProjects: Project[] = [
  {
    id: "imperio-fit",
    name: "Imperio Fit",
    category: "App / Plataforma",
    subtitle: "El gimnasio, en una sola app.",
    description:
      "App de entrenamiento donde cada alumno registra sus series y ve su progreso, y cada profesor planifica sus rutinas.",
    year: "2026",
    image: "/images/proyectos/imperio-fit-portada.webp",
    cardImage: "/images/proyectos/imperio-fit-tarjeta.webp",
    tags: ["App web", "Plataforma", "UX/UI"],
    highlights: [
      "Rutinas asignadas por fecha, con un calendario para cada alumno.",
      "Registro serie a serie, con el peso sugerido y el de la vez anterior.",
      "Progreso, récords personales y evolución por ejercicio.",
      "Vistas propias para alumnos, profesores y administración.",
      "Se instala en el celular y abre incluso sin señal.",
    ],
    gallery: [
      {
        src: "/images/proyectos/imperio-fit-1.webp",
        label: "Entrenar",
        alt: "Tres pantallas de la app: rutina del día, registro de series y calendario del alumno",
      },
      {
        src: "/images/proyectos/imperio-fit-2.webp",
        label: "Progreso",
        alt: "Resumen de avance del alumno y calendario de planificación del profesor",
      },
      {
        src: "/images/proyectos/imperio-fit-3.webp",
        label: "Gestión",
        alt: "Panel de administración con la actividad del gimnasio por semana",
      },
    ],
  },
  {
    id: "fluye",
    name: "Fluye",
    category: "Sitio web / Catálogo",
    subtitle: "Agua y aire, bien explicados.",
    description:
      "Sitio y catálogo para una empresa de tratamiento de agua y aire, ordenado por familia y tipo de espacio.",
    year: "2026",
    image: "/images/proyectos/fluye-portada.webp",
    cardImage: "/images/proyectos/fluye-tarjeta.webp",
    tags: ["Web", "Catálogo", "Desarrollo"],
    link: "https://fluye.cl/",
    highlights: [
      "Catálogo en seis familias de productos, con una ficha para cada uno.",
      "Recomendaciones según el espacio: hogar, restaurantes, edificios o industria.",
      "Testimonios en video de clientes reales.",
      "Cotización y WhatsApp siempre a mano.",
    ],
    gallery: [
      {
        src: "/images/proyectos/fluye-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Fluye",
      },
      {
        src: "/images/proyectos/fluye-2.webp",
        label: "Catálogo",
        alt: "Productos destacados en el sitio de Fluye",
      },
      {
        src: "/images/proyectos/fluye-3.webp",
        label: "Soluciones",
        alt: "Selector de soluciones de Fluye según el tipo de espacio",
      },
    ],
  },
  {
    id: "sistemgraf",
    name: "Sistemgraf",
    category: "Plataforma / Intranet",
    subtitle: "Su web, en sus manos.",
    description:
      "Panel de administración a medida para que el equipo actualice servicios, blog y contenidos de su web sin tocar código.",
    year: "2025",
    image: "/images/proyectos/sistemgraf-portada.webp",
    cardImage: "/images/proyectos/sistemgraf-tarjeta.webp",
    tags: ["Plataforma", "Intranet", "A medida"],
    highlights: [
      "Servicios y categorías que se editan aquí y aparecen en la web.",
      "Blog con búsqueda y filtros por sección y estado.",
      "Gestión del equipo, los usuarios y las descargas.",
      "Acceso privado con inicio de sesión.",
    ],
    gallery: [
      {
        src: "/images/proyectos/sistemgraf-1.webp",
        label: "Servicios",
        alt: "Administración de servicios en la plataforma de Sistemgraf",
      },
      {
        src: "/images/proyectos/sistemgraf-2.webp",
        label: "Blog",
        alt: "Listado de artículos y filtros en la plataforma de Sistemgraf",
      },
      {
        src: "/images/proyectos/sistemgraf-3.webp",
        label: "Equipo",
        alt: "Administración de los miembros del equipo de Sistemgraf",
      },
    ],
  },
  {
    id: "eurospec",
    name: "Eurospec",
    category: "E-commerce",
    subtitle: "Repuestos alemanes, a un clic.",
    description:
      "Tienda online de repuestos para BMW y Mercedes-Benz, con catálogo filtrable por modelo, carrito y pago en línea.",
    year: "2026",
    image: "/images/proyectos/eurospec-portada.webp",
    cardImage: "/images/proyectos/eurospec-tarjeta.webp",
    tags: ["E-commerce", "Tienda online", "Catálogo"],
    link: "https://www.eurospec.cl/",
    highlights: [
      "Filtros por marca, serie y generación para dar con el repuesto correcto.",
      "Fichas con precio, stock disponible y número de parte.",
      "Carrito y pago en línea, con despacho a todo Chile.",
      "Cotización directa para los repuestos que aún no están publicados.",
    ],
    gallery: [
      {
        src: "/images/proyectos/eurospec-1.webp",
        label: "Tienda",
        alt: "Catálogo de repuestos de Eurospec con filtros por marca y precios",
      },
      {
        src: "/images/proyectos/eurospec-2.webp",
        label: "Carrito",
        alt: "Ficha de un amortiguador y carrito de compra abierto en Eurospec",
      },
      {
        src: "/images/proyectos/eurospec-3.webp",
        label: "Pago",
        alt: "Página de pago de Eurospec con el resumen del pedido",
      },
    ],
  },
];

// =============================================
// OTROS PROYECTOS
// =============================================

const otherProjects: Project[] = [
  {
    id: "imperio-web",
    name: "Imperio Fit Web",
    category: "Web / Pago en línea",
    subtitle: "Del interés a la inscripción.",
    description:
      "Sitio de un gimnasio en Barrio Italia donde puedes elegir tu plan y pagarlo en línea.",
    image: "/images/proyectos/imperio-web-portada.webp",
    cardImage: "/images/proyectos/imperio-web-tarjeta.webp",
    tags: ["Web", "Pagos online", "Desarrollo"],
    link: "https://www.imperiofit.cl/",
    highlights: [
      "Planes mensuales con precio y condiciones a la vista.",
      "Pago con tarjeta de crédito, débito o prepago.",
      "Renovación para alumnos, sin volver a pagar la matrícula.",
    ],
    gallery: [
      {
        src: "/images/proyectos/imperio-web-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Imperio Fit",
      },
      {
        src: "/images/proyectos/imperio-web-2.webp",
        label: "Planes",
        alt: "Planes mensuales de Imperio Fit con sus precios",
      },
      {
        src: "/images/proyectos/imperio-web-3.webp",
        label: "Renovación",
        alt: "Página para renovar el plan de Imperio Fit",
      },
    ],
  },
  {
    id: "pasmanik",
    name: "Dermatología Pasmanik",
    category: "Landing / Agenda online",
    subtitle: "Tu hora, en pocos pasos.",
    description:
      "Landing para una clínica dermatológica del centro de Santiago, con reserva de horas en línea.",
    image: "/images/proyectos/pasmanik-portada.webp",
    cardImage: "/images/proyectos/pasmanik-tarjeta.webp",
    tags: ["Landing", "Agenda online", "Salud"],
    link: "https://dermatologiapasmanik.cl/",
    highlights: [
      "Agenda online para elegir servicio, fecha y hora.",
      "Tratamientos y cirugías explicados de forma simple.",
      "Teléfono, WhatsApp y reserva siempre visibles.",
    ],
    gallery: [
      {
        src: "/images/proyectos/pasmanik-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Dermatología Pasmanik",
      },
      {
        src: "/images/proyectos/pasmanik-2.webp",
        label: "Tratamientos",
        alt: "Listado de tratamientos dermatológicos",
      },
      {
        src: "/images/proyectos/pasmanik-3.webp",
        label: "Agenda",
        alt: "Sistema de reserva de horas en línea",
      },
    ],
  },
  {
    id: "carolina-fernandez",
    name: "Carolina Fernández",
    category: "Portafolio",
    subtitle: "El maquillaje detrás de la pantalla.",
    description:
      "Portafolio de una maquilladora de cine, series y publicidad, con sus trabajos en primer plano.",
    image: "/images/proyectos/carolina-fernandez-portada.webp",
    cardImage: "/images/proyectos/carolina-fernandez-tarjeta.webp",
    tags: ["Portafolio", "Cine y series", "Web"],
    link: "https://carolinafernandez.cl/",
    highlights: [
      "Trabajos separados en comerciales, películas y series, y editorial.",
      "Videos que se abren sin salir del sitio.",
      "Currículum completo y contacto directo.",
    ],
    gallery: [
      {
        src: "/images/proyectos/carolina-fernandez-1.webp",
        label: "Comerciales",
        alt: "Galería de comerciales del portafolio de Carolina Fernández",
      },
      {
        src: "/images/proyectos/carolina-fernandez-2.webp",
        label: "Películas y series",
        alt: "Galería de películas y series del portafolio",
      },
      {
        src: "/images/proyectos/carolina-fernandez-3.webp",
        label: "Editorial",
        alt: "Galería de belleza y editorial del portafolio",
      },
    ],
  },
  {
    id: "mercedes-errazuriz",
    name: "Mercedes Errázuriz",
    category: "Portafolio",
    subtitle: "Cada rostro, una historia.",
    description:
      "Portafolio de una maquilladora profesional, con una sección propia para su estudio.",
    image: "/images/proyectos/mercedes-errazuriz-portada.webp",
    cardImage: "/images/proyectos/mercedes-errazuriz-tarjeta.webp",
    tags: ["Portafolio", "Maquillaje", "Web"],
    link: "https://mercedeserrazuriz.cl/",
    highlights: [
      "Galerías de fotos y videos de sus trabajos.",
      "Espacio propio para Studio M, con sus servicios.",
      "Contacto por WhatsApp, correo y redes.",
    ],
    gallery: [
      {
        src: "/images/proyectos/mercedes-errazuriz-1.webp",
        label: "Trabajo personal",
        alt: "Galería de trabajos personales de Mercedes Errázuriz",
      },
      {
        src: "/images/proyectos/mercedes-errazuriz-2.webp",
        label: "Studio M",
        alt: "Portada de Studio M",
      },
      {
        src: "/images/proyectos/mercedes-errazuriz-3.webp",
        label: "Sobre ella",
        alt: "Página de presentación de Mercedes Errázuriz",
      },
    ],
  },
  {
    id: "lago-elizalde",
    name: "Vista Lago Elizalde",
    category: "Web / Proyecto inmobiliario",
    subtitle: "La Patagonia, parcela a parcela.",
    description:
      "Sitio para un loteo en la Región de Aysén, que muestra el lugar, el proyecto y cómo llegar.",
    image: "/images/proyectos/lago-elizalde-portada.webp",
    cardImage: "/images/proyectos/lago-elizalde-tarjeta.webp",
    tags: ["Web", "Inmobiliario", "Bilingüe"],
    link: "https://vistalagoelizalde.cl/",
    highlights: [
      "Ubicación, distancias y mapa del loteo.",
      "Parque de conservación, club ecuestre y atractivos de la zona.",
      "Versión en español e inglés.",
      "Formulario para pedir más información.",
    ],
    gallery: [
      {
        src: "/images/proyectos/lago-elizalde-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Vista Lago Elizalde",
      },
      {
        src: "/images/proyectos/lago-elizalde-2.webp",
        label: "Parque",
        alt: "Sección del parque de conservación",
      },
      {
        src: "/images/proyectos/lago-elizalde-3.webp",
        label: "Ubicación",
        alt: "Ubicación y mapa del proyecto",
      },
    ],
  },
  {
    id: "easy-germany-now",
    name: "Easy Germany Now",
    category: "Web internacional",
    subtitle: "Alemania, paso a paso.",
    description:
      "Sitio de una asesoría migratoria en Berlín, para personas que quieren vivir, estudiar o trabajar en Alemania.",
    image: "/images/proyectos/easy-germany-now-portada.webp",
    cardImage: "/images/proyectos/easy-germany-now-tarjeta.webp",
    tags: ["Web", "Internacional", "Multiidioma"],
    link: "https://easygermanynow.com/",
    highlights: [
      "Disponible en español, inglés, portugués y alemán.",
      "Visas y trámites ordenados para encontrar el propio caso.",
      "Contacto directo con un asesor por WhatsApp.",
    ],
    gallery: [
      {
        src: "/images/proyectos/easy-germany-now-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Easy Germany Now",
      },
      {
        src: "/images/proyectos/easy-germany-now-2.webp",
        label: "Visas",
        alt: "Tipos de visas y permisos de residencia",
      },
      {
        src: "/images/proyectos/easy-germany-now-3.webp",
        label: "En inglés",
        alt: "Versión en inglés del sitio",
      },
    ],
  },
  {
    id: "sistemgraf-web",
    name: "Sistemgraf Web",
    category: "Sitio web corporativo",
    subtitle: "Datos que se entienden.",
    description:
      "Sitio corporativo de una consultora de recursos humanos y análisis de datos, conectado a su propia plataforma.",
    image: "/images/proyectos/sistemgraf-web-portada.webp",
    cardImage: "/images/proyectos/sistemgraf-web-tarjeta.webp",
    tags: ["Web", "Corporativo", "Desarrollo"],
    link: "https://sistemgraf.cl/",
    highlights: [
      "Servicios ordenados por categoría.",
      "Servicios, equipo y blog se actualizan desde su intranet.",
      "Fondos animados y formulario de contacto.",
    ],
    gallery: [
      {
        src: "/images/proyectos/sistemgraf-web-1.webp",
        label: "Inicio",
        alt: "Portada del sitio de Sistemgraf",
      },
      {
        src: "/images/proyectos/sistemgraf-web-2.webp",
        label: "Servicios",
        alt: "Servicios de Sistemgraf por categoría",
      },
      {
        src: "/images/proyectos/sistemgraf-web-3.webp",
        label: "Contacto",
        alt: "Formulario de contacto de Sistemgraf",
      },
    ],
  },
];

function imageStyle(project: Project): CSSProperties {
  return {
    "--project-image": `url("${project.image}")`,
    "--project-position": project.position || "center",
  } as CSSProperties;
}

export default function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [sliderIndex, setSliderIndex] = useState(0);
  const [sliderAtEnd, setSliderAtEnd] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const editorialRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const projectListRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const projectButtons = useRef<(HTMLButtonElement | null)[]>([]);

  const [mobileEditorial, setMobileEditorial] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [detailVisible, setDetailVisible] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  const current = featuredProjects[currentProject];

  const playing =
    mobileEditorial &&
    autoplay &&
    !reducedMotion &&
    pageVisible &&
    detailVisible &&
    !selectedProject;

  // Detectar el diseño editorial móvil y las preferencias de movimiento.
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 800px)");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function sync() {
      setMobileEditorial(
        mobile.matches &&
          document.documentElement.dataset.ludenTheme === "editorial"
      );
      setReducedMotion(reduced.matches);
      setPageVisible(!document.hidden);
    }

    const observer = new MutationObserver(sync);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-luden-theme"],
    });

    mobile.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    sync();

    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // El automático funciona mientras el detalle está visible.
  useEffect(() => {
    const detail = detailRef.current;

    if (!mobileEditorial || !detail) {
      setDetailVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setDetailVisible(
          entry.isIntersecting && entry.intersectionRatio >= 0.2
        );
      },
      { threshold: [0, 0.2] }
    );

    observer.observe(detail);

    return () => observer.disconnect();
  }, [mobileEditorial, current.id]);

  // Precargar las imágenes de los proyectos destacados.
  useEffect(() => {
    if (!mobileEditorial) return;

    featuredProjects.forEach((project) => {
      const image = new window.Image();
      image.src = project.image;
    });
  }, [mobileEditorial]);

  // Avanza al siguiente proyecto destacado y vuelve al primero.
  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      setCurrentProject(
        (index) => (index + 1) % featuredProjects.length
      );
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [playing, currentProject]);

  // Mantener visible el nombre seleccionado dentro de la fila.
  useEffect(() => {
    if (!mobileEditorial) return;

    const frame = requestAnimationFrame(() => {
      const list = projectListRef.current;
      const button = projectButtons.current[currentProject];

      if (!list || !button) return;

      const viewport = list.getBoundingClientRect();
      const item = button.getBoundingClientRect();

      const left = viewport.left + 4;
      const right = viewport.right - 4;
      let delta = 0;

      if (item.left < left) {
        delta = item.left - left;
      } else if (item.right > right) {
        delta = item.right - right;
      }

      if (Math.abs(delta) > 1) {
        list.scrollTo({
          left: list.scrollLeft + delta,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [currentProject, mobileEditorial, reducedMotion]);

  function pauseEditorial() {
    if (mobileEditorial) setAutoplay(false);
  }

  function selectProject(index: number) {
    pauseEditorial();
    setCurrentProject(index);
  }

  function openProject(project: Project) {
    pauseEditorial();
    setSelectedProject(project);
  }

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  useEffect(() => {
    const checkEnd = () => {
      const el = sliderRef.current;
      if (!el) return;

      setSliderAtEnd(
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 3
      );
    };

    checkEnd();
    window.addEventListener("resize", checkEnd);

    return () => window.removeEventListener("resize", checkEnd);
  }, []);

  function scrollToSlide(index: number) {
    const slider = sliderRef.current;
    if (!slider) return;

    const bounded = Math.max(
      0,
      Math.min(otherProjects.length - 1, index)
    );

    const item = slider.children[bounded] as
      | HTMLElement
      | undefined;

    if (!item) return;

    const delta =
      item.getBoundingClientRect().left -
      slider.getBoundingClientRect().left;

    slider.scrollTo({
      left: slider.scrollLeft + delta,
      behavior: "smooth",
    });

    setSliderIndex(bounded);
  }

  function updateSlideOnScroll() {
    const slider = sliderRef.current;
    if (!slider) return;

    const left = slider.getBoundingClientRect().left;
    let nearest = 0;
    let distance = Infinity;

    Array.from(slider.children).forEach((node, index) => {
      const d = Math.abs(
        node.getBoundingClientRect().left - left
      );

      if (d < distance) {
        distance = d;
        nearest = index;
      }
    });

    setSliderIndex(nearest);
    setSliderAtEnd(
      slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 3
    );
  }

  function explore() {
    const editorial =
      document.documentElement.dataset.ludenTheme === "editorial";

    if (editorial) {
      editorialRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      document.getElementById("proyectos-cyber")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <section
      id="proyectos"
      className={styles.section}
      aria-label="Proyectos de Luden Labs"
    >
      <div className={styles.gridTexture} aria-hidden="true" />

      <div className={styles.container}>
        {/* INTRO CYBER */}
        <div className={styles.cyberIntro}>
          <div className={styles.cyberIntroMain}>
            <span className={styles.eyebrow}>
              // LUDEN LABS · PROYECTOS
            </span>

            <h2 className={styles.cyberTitle}>
              Lo que <em>creamos.</em>
            </h2>

            <p className={styles.lettered}>
              IDEAS · TECNOLOGÍA · EXPERIENCIAS
            </p>

            <p className={styles.cyberLead}>
              Un laboratorio de experiencias digitales donde
              el diseño, la estrategia y la tecnología se
              encuentran.
            </p>

            <button
              type="button"
              className={styles.exploreButton}
              onClick={explore}
            >
              <span
                className={styles.roundArrow}
                aria-hidden="true"
              >
                →
              </span>
              <span>EXPLORAR PROYECTOS</span>
            </button>
          </div>

          <div
            className={styles.cyberIntroMiddle}
            aria-hidden="true"
          >
            <span className={styles.techLabel}>
              // EXPERIMENTAL INTERFACE
            </span>
            <span>
              01 <b>ESTRATEGIA</b>
            </span>
            <span>
              02 <b>DISEÑO</b>
            </span>
            <span>
              03 <b>TECNOLOGÍA</b>
            </span>
            <span>
              04 <b>IMPACTO REAL</b>
            </span>
          </div>

          <div className={styles.cyberIntroQuote}>
            <p>“Convertimos ideas en realidades digitales.”</p>
            <span>DISEÑAR · CREAR · EVOLUCIONAR</span>
          </div>
        </div>

        {/* INTRO EDITORIAL */}
        <div className={styles.editorialIntro}>
          <div>
            <span className={styles.editorialEyebrow}>
              PORTAFOLIO / LUDEN LABS
            </span>
            <h2>
              Proyectos
              <br />
              seleccionados<span>.</span>
            </h2>
          </div>

          <p>
            Ideas que se convierten en marcas, productos y
            experiencias digitales con impacto real.
          </p>

          <div className={styles.editorialMeta}>
            <span>ESTRATEGIA / DISEÑO / TECNOLOGÍA</span>
            <i />
            <small>
              CREATIVIDAD CON DIRECCIÓN Y PROPÓSITO.
            </small>
          </div>
        </div>

        {/* PROYECTOS EDITORIALES */}
        <div
          className={styles.editorialShowcase}
          ref={editorialRef}
        >
          <div
            className={`${styles.editorialList} ${motion.list}`}
            ref={projectListRef}
            onPointerDown={pauseEditorial}
            onWheel={pauseEditorial}
            role="group"
            aria-label="Seleccionar proyecto"
          >
            {featuredProjects.map((project, index) => (
              <button
                type="button"
                key={project.id}
                ref={(node) => {
                  projectButtons.current[index] = node;
                }}
                onFocus={pauseEditorial}
                className={`${styles.editorialListItem} ${motion.listItem} ${
                  index === currentProject ? styles.isSelected : ""
                }`}
                aria-pressed={index === currentProject}
                onClick={() => selectProject(index)}
              >
                <span className={styles.editorialNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className={styles.editorialListContent}>
                  <strong>{project.name}</strong>
                  <small>{project.category}</small>
                </span>

                <span
                  className={styles.editorialListArrow}
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            ))}

            <p className={styles.editorialFootnote}>
              <span className={styles.statusDot} />
              UNA SELECCIÓN DE NUESTRO TRABAJO
            </p>
          </div>

          {/* CONTROLES VISIBLES EN EDITORIAL MÓVIL */}
          <div className={motion.controls}>
            <div className={motion.hint}>
              <span aria-hidden="true">↔</span>
              <span>Desliza para ver los 4 proyectos</span>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                className={motion.playButton}
                onClick={() => setAutoplay((value) => !value)}
                aria-label={
                  autoplay
                    ? "Pausar cambio automático"
                    : "Reanudar cambio automático"
                }
              >
                <span aria-hidden="true">
                  {autoplay ? "Ⅱ" : "▷"}
                </span>
                {autoplay ? "Pausar" : "Reanudar"}
              </button>
            )}

            <div className={motion.progressRow}>
              <span className={motion.counter}>
                {String(currentProject + 1).padStart(2, "0")} / 04
              </span>

              <div
                className={motion.indicators}
                role="group"
                aria-label="Elegir proyecto destacado"
              >
                {featuredProjects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    className={motion.indicator}
                    onClick={() => selectProject(index)}
                    aria-label={`Mostrar ${project.name}`}
                    aria-pressed={index === currentProject}
                  >
                    <span className={motion.track} aria-hidden="true">
                      {index === currentProject && (
                        <span
                          key={`${current.id}-${playing}`}
                          className={`${motion.fill} ${
                            playing ? motion.running : ""
                          }`}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* El cambio de key reinicia el fade del detalle. */}
          <div
            ref={detailRef}
            className={`${styles.editorialDetail} ${motion.detail}`}
            key={current.id}
            onPointerDown={pauseEditorial}
            onFocusCapture={pauseEditorial}
          >
            <button
              type="button"
              className={styles.editorialHero}
              style={imageStyle(current)}
              onClick={() => openProject(current)}
              aria-label={`Ver proyecto ${current.name}`}
            >
              <span className={styles.editorialHeroTop}>
                <span>
                  {String(currentProject + 1).padStart(2, "0")} / 04
                </span>
                <span>{current.category}</span>
              </span>

              {/* Las capturas reales ya muestran la marca. */}
              {!current.gallery && (
                <span className={styles.editorialHeroName}>
                  {current.name}
                </span>
              )}

              <span className={styles.editorialHeroBottom}>
                VER PROYECTO{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </button>

            <div className={styles.editorialDetailHeader}>
              <span>{current.name.toUpperCase()}</span>
              <small>
                {current.year} / {current.category}
              </small>
            </div>

            <h3>{current.subtitle}</h3>

            <p className={styles.editorialDescription}>
              {current.description}
            </p>

            <div className={styles.editorialDetailActions}>
              <div className={styles.tags}>
                {current.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openProject(current)}
              >
                VER PROYECTO{" "}
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div
              className={styles.editorialThumbnails}
              aria-hidden="true"
            >
              {current.gallery?.map((shot) => (
                <div
                  key={shot.src}
                  style={
                    {
                      "--project-image": `url("${shot.src}")`,
                      "--project-position": "center top",
                    } as CSSProperties
                  }
                >
                  <span>{shot.label.toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* OTROS PROYECTOS EDITORIALES */}
          <div
            className={styles.moreProjects}
            style={{ gridColumn: "1 / -1" }}
            data-editorial-only-carousel
          >
            <div className={styles.moreHeader}>
              <div>
                <span className={styles.moreEyebrow}>
                  // MÁS PROYECTOS
                </span>
                <h3>
                  Otros proyectos<span>.</span>
                </h3>
              </div>

              <p>MÁS IDEAS. MÁS MARCAS. MÁS EXPERIENCIAS.</p>

              <span className={styles.moreHint}>
                Explora otros trabajos de nuestro laboratorio
                digital.
              </span>
            </div>

            <div className={styles.carouselContainer}>
              <button
                type="button"
                className={styles.sliderArrow}
                aria-label="Ver proyectos anteriores"
                onClick={() => scrollToSlide(sliderIndex - 1)}
                disabled={sliderIndex === 0}
              >
                ←
              </button>

              <div
                className={styles.carouselTrack}
                ref={sliderRef}
                onScroll={updateSlideOnScroll}
                aria-label="Carrusel de otros proyectos"
                role="region"
              >
                {otherProjects.map((project, index) => (
                  <button
                    type="button"
                    className={styles.miniCard}
                    style={imageStyle({
                      ...project,
                      image: project.cardImage ?? project.image,
                    })}
                    key={project.id}
                    onClick={() => openProject(project)}
                    aria-label={`Ver proyecto ${project.name}`}
                  >
                    <span
                      className={styles.miniImage}
                      aria-hidden="true"
                    />

                    <span className={styles.miniCardBottom}>
                      <span>
                        <strong>{project.name}</strong>
                        <small>{project.category}</small>
                      </span>
                      <span
                        className={styles.miniArrow}
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </span>

                    <span
                      className={styles.miniIndex}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={styles.sliderArrow}
                aria-label="Ver proyectos siguientes"
                onClick={() => scrollToSlide(sliderIndex + 1)}
                disabled={sliderAtEnd}
              >
                →
              </button>
            </div>

            <div
              className={styles.pagination}
              aria-label="Posición del carrusel"
            >
              <span>
                {String(sliderIndex + 1).padStart(2, "0")}
              </span>

              {otherProjects.map((project, index) => (
                <button
                  type="button"
                  key={project.id}
                  className={
                    index === sliderIndex
                      ? styles.paginationActive
                      : ""
                  }
                  onClick={() => scrollToSlide(index)}
                  aria-label={`Ir a ${project.name}`}
                  aria-current={
                    index === sliderIndex ? "true" : undefined
                  }
                />
              ))}

              <span>
                {String(otherProjects.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* PROYECTOS CYBER */}
        <CyberProjectsStage
          featured={featuredProjects}
          others={otherProjects}
          onOpen={openProject}
        />

        <div className={styles.bottomLine} aria-hidden="true">
          <span>LUDEN LABS / DIGITAL CREATION STUDIO</span>
          <span>EXPERIMENT. BUILD. EVOLVE.</span>
          <span>IDEAS · PERSONAS · IMPACTO</span>
        </div>
      </div>

      {selectedProject &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <div
              className={styles.modal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
            >
              <button
                ref={closeRef}
                className={styles.modalClose}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar proyecto"
              >
                ×
              </button>

              <div
                className={`${styles.modalImage} ${
                  selectedProject.gallery ? styles.modalCover : ""
                }`}
                style={imageStyle(selectedProject)}
              />

              <div className={styles.modalContent}>
                <span className={styles.modalEyebrow}>
                  {selectedProject.gallery
                    ? [selectedProject.category, selectedProject.year]
                        .filter(Boolean)
                        .join(" / ")
                        .toUpperCase()
                    : "LUDEN LABS / PROYECTO DE EJEMPLO"}
                </span>

                <h3 id="project-detail-title">
                  {selectedProject.name}
                </h3>

                <strong>{selectedProject.subtitle}</strong>
                <p>{selectedProject.description}</p>

                <div className={styles.tags}>
                  {selectedProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {selectedProject.highlights && (
                  <ul className={styles.modalHighlights}>
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {selectedProject.link && (
                  <a
                    className={styles.modalLink}
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    VISITAR SITIO <span aria-hidden="true">↗</span>
                  </a>
                )}

                {selectedProject.gallery ? (
                  <div className={styles.modalGallery}>
                    {selectedProject.gallery.map((shot) => (
                      <figure key={shot.src}>
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={1600}
                          height={1000}
                          sizes="(max-width: 680px) 90vw, 620px"
                        />
                        <figcaption>{shot.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <p className={styles.modalNote}>
                    Este contenido es provisional. Aquí
                    agregaremos las imágenes, la información
                    y los enlaces del proyecto real.
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}