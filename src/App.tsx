import { useEffect, useMemo, useState } from "react";
import "./App.css";

type Project = {
  id: number;
  title: string;
  type: string;
  period: string;
  category: string;
  summary: string;
  details: string;
  features: string[];
  technologies: string[];
  link?: string;
  linkLabel?: string;
};

type Skill = {
  id: number;
  title: string;
  items: string[];
};

type SkillCardProps = {
  title: string;
  items: string[];
};

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        setLoading(true);

        const [projectsResponse, skillsResponse] = await Promise.all([
          fetch("/projects.json"),
          fetch("/skills.json"),
        ]);

        if (!projectsResponse.ok) {
          throw new Error("Failed to fetch projects data.");
        }

        if (!skillsResponse.ok) {
          throw new Error("Failed to fetch skills data.");
        }

        const projectsData: Project[] = await projectsResponse.json();
        const skillsData: Skill[] = await skillsResponse.json();

        setProjects(projectsData);
        setSkills(skillsData);
      } catch (error) {
        console.error("Error fetching portfolio data:", error);
        setError("Unable to load portfolio data. Please check the JSON files.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, []);

  const categories = useMemo(() => {
    return ["All", ...new Set(projects.map((project) => project.category))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <main className="portfolio-page">
      <section className="hero-section">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <nav className="navbar">
          <div className="brand">
            <span className="brand-icon">M</span>

            <div>
              <h1>Portfolio</h1>
              <p>Full-Stack Software Engineer</p>
            </div>
          </div>

          <div className="nav-actions">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact" className="nav-btn">
              Contact
            </a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <span className="badge">
              Head of Development & Programming Department
            </span>

            <h2>
              Building Government Digital Systems,
              <span> Smart Dashboards & AI-Integrated Solutions.</span>
            </h2>

            <p>
              Full-Stack Software Engineer specialized in .NET, Angular, React,
              and Flutter. Developed and delivered 12+ software projects for
              Minya Governorate, including ERP systems, workflow automation,
              mobile applications, dashboards, GIS-related platforms, and
              AI-integrated solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="profile-circle">MG</div>

            <h3>Advanced Geospatial Intelligence Complex</h3>
            <p>Minya Governorate</p>

            <div className="stats-grid">
              <div>
                <strong>12+</strong>
                <span>Projects</span>
              </div>

              <div>
                <strong>4+</strong>
                <span>Platforms</span>
              </div>

              <div>
                <strong>AI</strong>
                <span>Integration</span>
              </div>

              <div>
                <strong>Lead</strong>
                <span>Role</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-heading">
          <span>Technical Profile</span>
          <h2>Core Skills</h2>
        </div>

        {loading ? (
          <div className="loading">Loading skills...</div>
        ) : (
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                title={skill.title}
                items={skill.items}
              />
            ))}
          </div>
        )}
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-heading">
          <span>Selected Work</span>
          <h2>Projects</h2>
          <p>
            A collection of government systems, mobile applications, dashboards,
            ERP solutions, and AI-integrated platforms.
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {!loading && !error && (
          <div className="filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="loading">Loading projects...</div>
        ) : (
          !error && (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-top">
                    <span>{project.category}</span>
                    <small>{project.period}</small>
                  </div>

                  <h3>{project.title}</h3>

                  <p className="project-type">{project.type}</p>

                  <p className="project-summary">{project.summary}</p>

                  <div className="tech-list">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      className="details-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </button>

                    {project.link && (
                      <a
                        className="project-link-btn"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.linkLabel || "Visit Project"}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )
        )}
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-card">
          <div>
            <span>Contact</span>

            <h2>Let’s build smart digital systems.</h2>

            <p>
              Available for software development, government digital
              transformation, dashboards, workflow automation, and AI service
              integration.
            </p>
          </div>

          <div className="contact-info">
            <p>Email: basmakhalaf974@gmail.com</p>
            <p>Location: Minya, Egypt</p>
            <p>Role: Head of Development & Programming Department</p>
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}

function SkillCard({ title, items }: SkillCardProps) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>

      <div>
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <span className="modal-category">{project.category}</span>

        <h2>{project.title}</h2>

        <p className="modal-meta">
          {project.type} • {project.period}
        </p>

        <p className="modal-details">{project.details}</p>
        {project.link && (
          <a
            className="modal-link-btn"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.linkLabel || "Visit Project"}
          </a>
        )}
        <h3>Key Features</h3>

        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <h3>Technologies</h3>

        <div className="modal-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;