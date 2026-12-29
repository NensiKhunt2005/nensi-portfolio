
const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Python Development",
    description:
      "Custom Python applications and software solutions designed to solve real business problems.",
    features: [
      "Custom Python scripts",
      "Business applications",
      "Data processing tools",
    ],
    tags: ["Python", "Pandas", "NumPy"],
  },
  {
    number: "02",
    icon: "⌘",
    title: "API & Backend Development",
    description:
      "Reliable backend systems and REST APIs that connect applications and manage business data.",
    features: [
      "REST API development",
      "Database integration",
      "Third-party API integration",
    ],
    tags: ["FastAPI", "Django", "SQL"],
  },
  {
    number: "03",
    icon: "✳",
    title: "AI & Machine Learning",
    description:
      "Intelligent applications that use machine learning and data to support better decisions.",
    features: [
      "ML prediction systems",
      "Text classification",
      "AI-powered applications",
    ],
    tags: ["Scikit-learn", "NLP", "Python"],
  },
  {
    number: "04",
    icon: "⚡",
    title: "Business Automation",
    description:
      "Reduce repetitive manual work with Python-powered automation and custom workflows.",
    features: [
      "Task automation",
      "Workflow automation",
      "Data automation",
    ],
    tags: ["Python", "APIs", "Automation"],
  },
  {
    number: "05",
    icon: "⌕",
    title: "Web Scraping & Data Extraction",
    description:
      "Extract and organize publicly accessible website data into structured formats.",
    features: [
      "Website data extraction",
      "Data cleaning",
      "CSV and JSON exports",
    ],
    tags: ["Selenium", "BeautifulSoup", "Python"],
  },
  {
    number: "06",
    icon: "▥",
    title: "Data Analytics",
    description:
      "Transform raw datasets into meaningful insights, reports and visual dashboards.",
    features: [
      "Data analysis",
      "Data visualization",
      "Business reporting",
    ],
    tags: ["Pandas", "NumPy", "Power BI"],
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <p className="eyebrow">WHAT I CAN DO FOR YOU</p>

        <h2>
          Services designed to
          <br />
          <span>solve real problems.</span>
        </h2>

        <p className="section-description">
          From custom Python applications to intelligent
          automation, I help turn your business requirements
          into practical technology solutions.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-card-top">
              <span className="service-icon">{service.icon}</span>
              <span className="service-number">{service.number}</span>
            </div>

            <h3>{service.title}</h3>

            <p className="service-description">
              {service.description}
            </p>

            <ul className="service-features">
              {service.features.map((feature) => (
                <li key={feature}>
                  <span>↗</span> {feature}
                </li>
              ))}
            </ul>

            <div className="service-tags">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <a href="#contact" className="service-link">
              Discuss a project <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
