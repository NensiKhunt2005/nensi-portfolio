
const strengths = [
  {
    number: "01",
    title: "Problem Solving",
    description:
      "Turning real-world challenges into practical and reliable software solutions.",
  },
  {
    number: "02",
    title: "Continuous Learning",
    description:
      "Exploring Python, AI/ML technologies and modern development tools.",
  },
  {
    number: "03",
    title: "Independent Development",
    description:
      "Building useful applications with clean code, practical functionality and real business value.",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Section heading */}
        <div className="about-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>
            More than code.
            <br />
            <span>Driven by ideas.</span>
          </h2>
          <p className="about-heading-description">
            A little about my journey, technical background
            and the solutions I enjoy building.
          </p>
        </div>

        {/* Main About content */}
        <div className="about-grid">
          {/* Profile card */}
          <div className="about-profile-card">
            <div className="about-profile-glow" />

            <div className="about-avatar">
              NK<span>.</span>
            </div>

            <p className="about-profile-label">HELLO, I'M</p>
            <h3>Nensi Khunt</h3>
            <p className="about-profile-role">
              Python Developer | AI/ML Developer
            </p>

            <div className="about-profile-divider" />

            <div className="about-profile-details">
              <div>
                <span className="about-detail-icon">⌘</span>
                <div>
                  <small>FOCUS</small>
                  <p>Backend Development, AI/ML & Data Analysis</p>
                </div>
              </div>

              <div>
                <span className="about-detail-icon">⌖</span>
                <div>
                  <small>EDUCATION</small>
                  <p>B.Sc. IT — Saurashtra University </p>
                </div>
              </div>

              <div>
                <span className="about-detail-icon">✦</span>
                <div>
                  <small>LOCATION</small>
                  <p>Surat, Gujarat, India</p>
                </div>
              </div>
            </div>

            <a
              href="https://github.com/NensiKhunt2005"
              target="_blank"
              rel="noopener noreferrer"
              className="about-github-link"
            >
              Explore my GitHub <span>↗</span>
            </a>
          </div>

          {/* Introduction */}
          <div className="about-content">
            <p className="about-intro">
              I'm <strong>Nensi</strong>, a Python Developer
              and AI/ML enthusiast passionate about building
              backend applications, REST APIs, automation
              tools and intelligent software solutions.
            </p>

            <p>
              My technical experience includes Python,
              FastAPI, Django, Selenium, BeautifulSoup,
              Pandas, NumPy, Scikit-learn, SQL and
              machine learning. I also work with data
              analysis, web scraping, NLP and API integration.
            </p>

            <p>
              I completed a three-month Python Developer
              internship at KRISHVATECH PVT LTD, where I
              gained hands-on experience with projects
              involving AI Voice Agents, Sentiment Analysis
              and an Interview Copilot. I also gained
              exposure to AWS deployment, SQL and Git.
            </p>

            <p>
              My goal is to create practical technology
              solutions through backend development,
              automation, data science and AI/ML while
              continuously improving my skills.
            </p>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download="Nensi_Khunt_Resume.pdf"
              className="about-github-link about-resume-link"
            >
              Download Resume <span>↓</span>
            </a>

            {/* Experience highlights */}
            <div className="about-experience">
              <div className="about-experience-item">
                <h3>03</h3>
                <p>Months of internship experience</p>
              </div>

              <div className="about-experience-item">
                <h3>03</h3>
                <p>Completed practical projects</p>
              </div>

              <div className="about-experience-item">
                <h3>01</h3>
                <p>AI project in development</p>
              </div>
            </div>
          </div>
        </div>

        {/* Strengths */}
        <div className="about-strengths">
          {strengths.map((strength) => (
            <article
              className="about-strength-card"
              key={strength.number}
            >
              <span>{strength.number}</span>
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
