
"use client";

import { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    message: string;
} | null>(null);

  // Replace this with your professional email address
  const contactEmail = "nensikhunt.ds@gmail.com";

  // Add your profile URLs here
  const githubUrl = "https://github.com/NensiKhunt2005";
  const linkedinUrl = "https://www.linkedin.com/in/nensi-khunt/";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormStatus(null);

    try {
        const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
        }

        setFormStatus({
        type: "success",
        message: "Your message has been sent! I'll get back to you soon.",
        });

        setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        });
    } catch (error) {
        setFormStatus({
        type: "error",
        message:
            error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
};


  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Section Heading */}
        <div className="contact-heading">
          <p className="eyebrow">GET IN TOUCH</p>

          <h2>
            Let's build something
            <br />
            <span>great together.</span>
          </h2>

          <p className="contact-intro">
            Have an idea, a project, or need help with Python,
            AI/ML or backend development? I'd love to hear
            about it. Let's discuss how we can turn your idea
            into reality.
          </p>
        </div>

        <div className="contact-grid">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="contact-info-heading">
              <h3>Let's connect</h3>
              <p>
                I'm open to freelance projects, collaborations
                and exciting opportunities.
              </p>
            </div>

            <a
              href={`mailto:${contactEmail}`}
              className="contact-info-card"
            >
              <div className="contact-icon">✉</div>
              <div>
                <span>Email me</span>
                <h4>{contactEmail}</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-icon">⌘</div>
              <div>
                <span>GitHub</span>
                <h4>Explore my projects</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-icon">in</div>
              <div>
                <span>LinkedIn</span>
                <h4>Connect professionally</h4>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <div className="contact-availability">
              <span className="status-dot" />
              Available for freelance projects
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">

            <div className="contact-form-heading">
              <h3>Send me a message</h3>
              <p>
                Fill out the form below and tell me about
                your project.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={isSubmitting}
                >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <span>↗</span>}
              </button>

              {formStatus && (
                    <p
                        className={`contact-form-status ${
                        formStatus.type === "success"
                            ? "contact-success"
                            : "contact-error"
                        }`}
                        role="status"
                        aria-live="polite"
                    >
                        {formStatus.message}
                    </p>
                )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
