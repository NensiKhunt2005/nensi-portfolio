
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ProjectMedia = {
  images: { src: string; alt: string }[];
  video?: string;
};

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  status: "Completed" | "In Development";
  technologies: string[];
  highlights: string[];
  visual: string;
  symbol: string;
  githubUrl: string;
  media?: ProjectMedia;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Universal Review Scraping API",
    category: "BACKEND DEVELOPMENT",
    description:
      "A Python-based review scraping microservice designed to collect, clean, process and export e-commerce product reviews from platforms like Amazon and Flipkart.",
    status: "Completed",
    technologies: [
      "Python",
      "FastAPI",
      "Selenium",
      "BeautifulSoup",
      "Pydantic",
      "SQLite",
    ],
    highlights: [
      "Automated review extraction",
      "Review cleaning and deduplication",
      "JSON, CSV and database export",
    ],
    visual: "scraping",
    symbol: "</>",
    githubUrl:
      "https://github.com/NensiKhunt2005/Universal-Review-Scraping-API",
    media: {
      images: [
        {
          src: "/projects/review-scraping/api-docs.png",
          alt: "Review Scraping API documentation",
        },
        {
          src: "/projects/review-scraping/api-response.png",
          alt: "Review Scraping API response",
        },
      ],
      video: "/projects/review-scraping/demo.mp4",
    },
  },
  {
    number: "02",
    title: "Personal Expense Leak Detector",
    category: "AI / ML & DATA ANALYTICS",
    description:
      "A personal finance management application that tracks expenses, analyzes spending behavior, identifies potential financial leaks and provides budget insights.",
    status: "Completed",
    technologies: [
      "Python",
      "Django",
      "SQLite",
      "Scikit-learn",
      "Pandas",
      "NLP",
    ],
    highlights: [
      "Expense and budget management",
      "Automatic expense categorization",
      "Spending insights and risk forecasting",
    ],
    visual: "finance",
    symbol: "₹",
    githubUrl:
      "https://github.com/NensiKhunt2005/Personal-Expence-Leak-Detector",
  },
  {
    number: "03",
    title: "Inventory & Billing System",
    category: "BUSINESS SOFTWARE",
    description:
      "An inventory and point-of-sale management system designed to simplify product management, stock monitoring, customer records and billing operations.",
    status: "Completed",
    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
    ],
    highlights: [
      "Product and stock management",
      "POS billing and invoices",
      "Supplier and customer management",
    ],
    visual: "inventory",
    symbol: "▦",
    githubUrl:
      "https://github.com/NensiKhunt2005/Inventory_System",
    media: {
      images: [
        {
          src: "/projects/inventory-system/dashboard.png",
          alt: "Inventory system dashboard",
        },
        {
          src: "/projects/inventory-system/products.png",
          alt: "Inventory product management",
        },
        {
          src: "/projects/inventory-system/pos.png",
          alt: "Point of sale screen",
        },
        {
          src: "/projects/inventory-system/billing.png",
          alt: "Inventory billing screen",
        },
        {
          src: "/projects/inventory-system/invoice.png",
          alt: "Generated customer invoice",
        },
      ],
    },
  },
  {
    number: "04",
    title: "Fake Review Detection System",
    category: "AI / ML & FULL STACK",
    description:
      "An AI-powered review analysis project being developed to identify potentially suspicious product reviews using natural language processing and machine learning.",
    status: "In Development",
    technologies: [
      "Python",
      "BERT",
      "FastAPI",
      "React",
      "LIME",
      "SHAP",
    ],
    highlights: [
      "Review authenticity analysis",
      "Machine learning classification",
      "Explainable AI integration",
    ],
    visual: "ai",
    symbol: "✳",
    githubUrl:
      "https://github.com/NensiKhunt2005/Fake_Review_Detection",
    media: {
      images: [
        {
          src: "/projects/fake-review/analyzer.png",
          alt: "Fake review analyzer interface",
        },
        {
          src: "/projects/fake-review/dashboard-product-one.png",
          alt: "Fake review detection product dashboard",
        },
        {
          src: "/projects/fake-review/dashboard-product-two.png",
          alt: "Fake review detection analysis dashboard",
        },
        {
          src: "/projects/fake-review/extension-preview.png",
          alt: "Fake review detection browser extension preview",
        },
      ],
      video: "/projects/fake-review/demo.mp4",
    },
  },
];

function ProjectArtwork({
  type,
  symbol,
}: {
  type: string;
  symbol: string;
}) {
  return (
    <div className={`project-artwork artwork-${type}`}>
      <div className="artwork-glow" />

      <div className="artwork-window">
        <div className="artwork-toolbar">
          <span />
          <span />
          <span />
          <small>PROJECT_PREVIEW</small>
        </div>

        <div className="artwork-content">
          <div className="artwork-symbol">{symbol}</div>

          <div className="artwork-lines">
            <span />
            <span />
            <span />
          </div>

          <div className="artwork-blocks">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <span className="artwork-label">
        {type.toUpperCase()} / PROJECT
      </span>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [activeImage, setActiveImage] = useState(0);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openGallery = useCallback(
    (project: Project, trigger: HTMLButtonElement) => {
      galleryTriggerRef.current = trigger;
      setActiveImage(0);
      setSelectedProject(project);
    },
    []
  );

  const closeGallery = useCallback(() => {
    setSelectedProject(null);
    setActiveImage(0);

    galleryTriggerRef.current?.focus();
  }, []);

  // Lock background scrolling and focus the close button.
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);


  // Keyboard controls: Escape closes, arrow keys navigate screenshots.
  useEffect(() => {
    if (!selectedProject?.media) return;

    // Store media locally so TypeScript can safely use it
    // inside the keyboard event handler.
    const projectMedia = selectedProject.media;

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;

      // Let text fields and video controls handle their own keyboard input.
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.tagName === "VIDEO" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeGallery();
        return;
      }

      const imageCount = projectMedia.images.length;

      if (imageCount <= 1) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveImage((current) => (current + 1) % imageCount);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImage(
          (current) => (current - 1 + imageCount) % imageCount
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, closeGallery]);


  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div>
          <p className="projects-eyebrow">MY SELECTED WORK</p>

          <h2>
            Projects that turn
            <br />
            ideas into <span>reality.</span>
          </h2>
        </div>

        <p className="projects-intro">
          A collection of practical software, automation,
          backend and AI-powered projects built to solve
          real-world problems.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            {project.media ? (
              <div className="project-media-preview">
                <img
                  src={project.media.images[0].src}
                  alt={project.media.images[0].alt}
                  loading="lazy"
                />

                <div className="project-preview-overlay">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) =>
                      openGallery(project, event.currentTarget)
                    }
                  >
                    View project demo <span>↗</span>
                  </button>
                </div>

                <span className="project-image-count">
                  {project.media.images.length} screenshots
                  {project.media.video ? " · Video demo" : ""}
                </span>
              </div>
            ) : (
              <ProjectArtwork
                type={project.visual}
                symbol={project.symbol}
              />
            )}

            <div className="project-card-content">
              <div className="project-meta">
                <span className="project-category">
                  {project.category}
                </span>

                <span
                  className={`project-status ${
                    project.status === "Completed"
                      ? "status-completed"
                      : "status-development"
                  }`}
                >
                  <span className="status-dot" />
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-highlights">
                {project.highlights.map((highlight) => (
                  <div key={highlight}>
                    <span>↗</span>
                    {highlight}
                  </div>
                ))}
              </div>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>PROJECT {project.number}</span>

                <div className="project-footer-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                  >
                    GitHub <span>↗</span>
                  </a>

                  <a href="#contact">
                    Discuss a similar project <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-cta">
        <p>Have an idea for your next project?</p>

        <a href="#contact">
          Let's work together <span>↗</span>
        </a>
      </div>

      {selectedProject && selectedProject.media && (
        <div
          className="project-gallery-backdrop"
          onClick={closeGallery}
        >
          <div
            className="project-gallery-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-gallery-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-gallery-header">
              <div>
                <p>PROJECT {selectedProject.number}</p>
                <h3 id="project-gallery-title">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="project-gallery-close"
                onClick={closeGallery}
                aria-label="Close gallery"
              >
                ×
              </button>
            </div>

            <div className="project-gallery-main">
              <img
                src={
                  selectedProject.media.images[activeImage].src
                }
                alt={
                  selectedProject.media.images[activeImage].alt
                }
              />
            </div>

            <div className="project-gallery-thumbnails">
              {selectedProject.media.images.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={
                    activeImage === index ? "active" : ""
                  }
                  onClick={() => setActiveImage(index)}
                  aria-label={`View screenshot ${index + 1}: ${image.alt}`}
                  aria-pressed={activeImage === index}
                >
                  <img src={image.src} alt={image.alt} />
                </button>
              ))}
            </div>

            {selectedProject.media.video && (
              <div className="project-gallery-video">
                <h4>Project demo video</h4>

                <video
                  controls
                  preload="metadata"
                  playsInline
                  src={selectedProject.media.video}
                >
                  Your browser does not support video playback.
                </video>
              </div>
            )}

            <div className="project-gallery-footer">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View source code on GitHub ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
