import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import About from "./components/About";
import Navbar from "./components/Navbar";

const services = [
  "Python Development",
  "AI & Machine Learning",
  "Backend & REST APIs",
  "Business Automation",
  "Web Scraping",
  "Data Analytics",
];

const technologies = [
  "Python",
  "FastAPI",
  "Django",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "SQL",
  "React",
];

export default function Home() {
  return (
    <main>
      {/* Navigation */}
        <Navbar />

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            AVAILABLE FOR FREELANCE PROJECTS
          </div>

          <p className="eyebrow">HELLO, I'M NENSI KHUNT</p>

          <h1>
            Building Smart
            <br />
            <span>Digital Solutions</span>
            <br />
            With Python.
          </h1>

          <p className="hero-description">
            I help businesses turn ideas into practical digital
            solutions through Python development, AI/ML,
            intelligent automation and powerful backend systems.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-button">
              Let's Work Together <span>↗</span>
            </a>

            <a href="#projects" className="secondary-button">
              Explore My Work <span>↓</span>
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Python</h3>
              <p>Development</p>
            </div>

            <div>
              <h3>AI / ML</h3>
              <p>Intelligent Solutions</p>
            </div>

            <div>
              <h3>APIs</h3>
              <p>Backend Systems</p>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>nensi.py</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">class</span> <span className="code-yellow">Developer</span>:</p>
              <p className="indent">
                name = <span className="code-green">"Nensi Khunt"</span>
              </p>
              <p className="indent">
                role = <span className="code-green">"Python Developer"</span>
              </p>
              <p className="indent">
                skills = [
              </p>
              <p className="indent2 code-green">
                "Python",
              </p>
              <p className="indent2 code-green">
                "AI / ML",
              </p>
              <p className="indent2 code-green">
                "FastAPI",
              </p>
              <p className="indent">]</p>
              <br />
              <p>
                <span className="code-purple">def</span>{" "}
                <span className="code-yellow">build_solutions</span>():
              </p>
              <p className="indent code-green">
                return "Ideas into reality"
              </p>
            </div>

            <div className="code-footer">
              <span className="status-dot"></span>
              Ready to build something great
            </div>
          </div>

          <div className="floating-tag tag-top">
            <span>✦</span> Python Development
          </div>

          <div className="floating-tag tag-bottom">
            <span>✧</span> AI-Powered Solutions
          </div>
        </div>
      </section>

      {/* Technology strip */}
      <section className="tech-section">
        <p>TECHNOLOGIES I WORK WITH</p>
        <div className="tech-list">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <Services />

      {/* About Section */}
      <About />
          
      {/* Projects Showcase */}
      <Projects />

      {/* Contact Section */}
      <Contact />

      <footer className="footer">
        <a href="#" className="logo">NK<span>.</span></a>
        <p>© 2026 Nensi Khunt. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
