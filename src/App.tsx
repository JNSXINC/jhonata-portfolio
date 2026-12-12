import { useEffect, useState } from "react";
import {
  Download,
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Code2,
  FileJson,
  FlaskConical,
  Database,
  Cloud,
  Workflow,
} from "lucide-react";
import ProjectModal from "./components/ProjectModal";
import { projects } from "./data/projects";
import { englishProjects } from "./data/projects.en";
import type { Project } from "./data/projects";

import {
  SiApachemaven,
  SiClaude,
  SiCloudflare,
  SiCss,
  SiDocker,
  SiElectron,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPwa,
  SiPython,
  SiReact,
  SiRedis,
  SiRust,
  SiSpringboot,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import {
  translations,
  technologyDescriptions,
  getInitialLanguage,
} from "./data/i18n";
import type { Language } from "./data/i18n";
import "./App.css";

const fallingLeaves = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 13) % 27)}%`,
  delay: `${-(i * 1.9)}s`,
  duration: `${7 + (i % 5) * 1.6}s`,
  size: 13 + (i % 4) * 5,
}));

function FallingLeaves() {
  return (
    <div className="falling-leaves" aria-hidden="true">
      {fallingLeaves.map((leaf) => (
        <span
          key={leaf.id}
          className="falling-leaf"
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
            width: leaf.size,
            height: leaf.size,
          }}
        >
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <path
              d="M50 6 L60 24 L75 16 L72 35 L91 39 L76 52 L85 66 L61 65 L54 83 L50 96 L46 83 L39 65 L15 66 L24 52 L9 39 L28 35 L25 16 L40 24 Z"
              fill="#b71916"
              stroke="#e64a24"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M50 18 L50 90 M50 49 L30 38 M50 56 L72 40"
              fill="none"
              stroke="#73100d"
              strokeWidth="2"
              opacity="0.65"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

function LanternGlow() {
  return (
    <div className="lantern-effects" aria-hidden="true">
      <span className="lantern-glow glow-one" />
      <span className="lantern-glow glow-two" />
      <span className="lantern-glow glow-three" />
      <span className="lantern-glow glow-four" />
    </div>
  );
}

const technologyGroups = [
  {
    title: "Programming Languages",
    description: "Linguagens de programação.",
    technologies: [
      { name: "JavaScript", Icon: SiJavascript },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava },
      { name: "Rust", Icon: SiRust },
      { name: "Go", Icon: SiGo },
      { name: "SQL", Icon: Database },
    ],
  },
  {
    title: "Frontend Development",
    description: "Interfaces e aplicações web.",
    technologies: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: SiCss },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "Vite", Icon: SiVite },
    ],
  },
  {
    title: "Backend Development",
    description: "APIs, serviços e regras de negócio.",
    technologies: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Spring Boot", Icon: SiSpringboot },
      { name: "Express.js", Icon: SiExpress },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "REST API", Icon: Workflow },
      { name: "WebSockets", Icon: Workflow },
      { name: "Maven", Icon: SiApachemaven },
    ],
  },
  {
    title: "Database & Data",
    description: "Persistência e gerenciamento de dados.",
    technologies: [
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "Supabase", Icon: SiSupabase },
      { name: "MySQL", Icon: SiMysql },
      { name: "Redis", Icon: SiRedis },
      { name: "Prisma ORM", Icon: SiPrisma },
      { name: "IndexedDB", Icon: Database },
    ],
  },
  {
    title: "AI & Automation",
    description: "Inteligência artificial aplicada ao software e à automação.",
    technologies: [
      { name: "OpenAI / GPT", Icon: Code2 },
      { name: "Anthropic / Claude", Icon: SiClaude },
      { name: "Ollama", Icon: SiOllama },
      { name: "LLM Integration", Icon: Workflow },
      { name: "Prompt Engineering", Icon: FileJson },
      { name: "Context Engineering", Icon: FileJson },
      { name: "AI-Assisted Development", Icon: Code2 },
      { name: "AI Application Development", Icon: Code2 },
      { name: "Workflow Automation", Icon: Workflow },
    ],
  },
  {
    title: "Testing & Quality",
    description: "Testes, documentação e validação de aplicações.",
    technologies: [
      { name: "JUnit 5", Icon: SiJunit5 },
      { name: "Mockito", Icon: FlaskConical },
      { name: "Postman", Icon: SiPostman },
      { name: "Swagger / OpenAPI", Icon: SiSwagger },
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Versionamento, infraestrutura e publicação de aplicações.",
    technologies: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Docker", Icon: SiDocker },
      { name: "Docker Compose", Icon: SiDocker },
      { name: "Linux", Icon: SiLinux },
      { name: "GitHub Actions", Icon: SiGithubactions },
      { name: "AWS", Icon: Cloud },
      { name: "Cloudflare", Icon: SiCloudflare },
      { name: "Vercel", Icon: SiVercel },
      { name: "CI/CD", Icon: Workflow },
    ],
  },
  {
    title: "Desktop & Mobile",
    description: "Aplicações desktop e experiências multiplataforma.",
    technologies: [
      { name: "Electron", Icon: SiElectron },
      { name: "PWA", Icon: SiPwa },
    ],
  },
];

export default function App() {
  const [language, setLanguage] =
    useState<Language>(getInitialLanguage);

  const t = translations[language];

  const cvPath = language === "en"
    ? "/cv/Jhonata-Azevedo-CV-EN.pdf"
    : "/cv/Jhonata-Azevedo-CV-PT.pdf";

  const visibleProjects =
    language === "en" ? englishProjects : projects;

  useEffect(() => {
    document.documentElement.lang =
      language === "pt" ? "pt-BR" : "en";

    try {
      localStorage.setItem("jdev-language", language);
    } catch {
      // Language switching remains available.
    }
  }, [language]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-symbol">鳥居</span>
          JHONATA<span> AZEVEDO</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {[
            [t.navHome, "#home"],
            [t.navAbout, "#sobre"],
            [t.navProjects, "#projetos"],
            [t.navTech, "#tecnologias"],
            [t.navLanguages, "#idiomas"],
            [t.navContact, "#contato"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div
          className="language-switch"
          role="group"
          aria-label={t.languageSelector}
        >
          {(["pt", "en"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={language === item}
              className={language === item ? "active" : ""}
              onClick={() => {
                setLanguage(item);
                setMenuOpen(false);
              }}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-overlay" />
        <LanternGlow />
        <FallingLeaves />

        <div className="hero-content">
          <p className="eyebrow">FULL STACK DEVELOPER &bull; AI &amp; AUTOMATION</p>

          <h1>
            JHONATA<span> AZEVEDO</span>
          </h1>

          <p className="hero-description">{t.heroDescription}</p>

          <div className="hero-actions">
            <a href="#projetos" className="button primary">
              {t.viewProjects} <ArrowRight size={18} />
            </a>

            <a href="#sobre" className="button secondary">
              {t.aboutMe}
            </a>

            <a
              href={cvPath}
              download
              className="button cv-button"
            >
              <Download size={18} aria-hidden="true" />
              {t.downloadCv}
            </a>
          </div>
        </div>

        <a href="#sobre" className="scroll-indicator">
          <span>{t.explore}</span>
          <ArrowDown size={23} />
        </a>
      </section>

      <section id="sobre" className="content-section about-section">
        <div className="section-inner reveal">
          <p className="section-kicker">{t.profileKicker}</p>

          <h2>{t.aboutTitle}</h2>

          <p className="section-description">{t.aboutOne}</p>

          <p className="section-description">{t.aboutTwo}</p>

          <p className="section-description">{t.aboutThree}</p>

          <div className="profile-card">
            <img
              src="/images/profile.webp"
              alt={t.profilePhoto}
              className="profile-photo"
              loading="lazy"
            />

            <div className="profile-details">
              <span className="profile-label">FULL STACK DEVELOPER</span>

              <h3>Jhonata Azevedo</h3>

              <p>
                {t.education}<br />
                AI &amp; Automation
              </p>

              <span className="profile-availability">
                <span className="availability-dot" />
                {t.availability}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="content-section projects-section">
        <div className="section-inner">
          <div className="section-heading reveal">
            <p className="section-kicker">{t.projectsKicker}</p>

            <h2>{t.projectsTitle}</h2>

            <p>{t.projectsDescription}</p>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card reveal" key={project.id} data-project={project.id}>
                <button
                  type="button"
                  className="project-open"
                  aria-label={`${t.projectOpen} ${project.name}`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-art">
                    <img
                      src={project.image}
                      alt={`${t.projectImage} ${project.name}`}
                      className="project-image"
                      loading="lazy"
                    />
                    <span>{project.number}</span>
                  </div>

                  <div className="project-info">
                    <p className="project-category">{project.category}</p>

                    <h3>{project.name}</h3>

                    {project.id === "ark-os" && (
                      <span className="project-production">
                        <span className="availability-dot" />
                        {t.production}
                      </span>
                    )}

                    <p>{project.description}</p>

                    <div className="tags">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <span className="project-open-hint">
                    {t.projectDetails}
                    <ArrowRight size={16} />
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tecnologias" className="content-section skills-section">
        <div className="section-inner reveal">
          <p className="section-kicker">{t.techKicker}</p>

          <h2>{t.techTitle}</h2>

          <p className="section-description">{t.techDescription}</p>

          <div className="technology-groups">
            {technologyGroups.map((group) => (
              <article className="technology-group" key={group.title}>
                <div className="technology-group-heading">
                  <h3>{group.title}</h3>
                  <p>
  {language === "en"
    ? technologyDescriptions[group.title] ?? group.description
    : group.description}
</p>
                </div>

                <div className="skills-grid">
                  {group.technologies.map(({ name, Icon }) => (
                    <div
                      className="skill-item"
                      key={name}
                    >
                      <Icon className="technology-icon" aria-hidden="true" />

                      <div className="skill-details">
                        <strong>{name}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="idiomas" className="content-section languages-section">
        <div className="section-inner reveal">
          <p className="section-kicker">{t.languagesKicker}</p>

          <h2>{t.languagesTitle}</h2>

          <div className="languages-grid">
            <article className="language-card">
              <img className="language-flag" src="/flags/br.svg" alt="" width="36" height="24" />
              <div>
                <h3>{t.portuguese}</h3>
                <p>{t.native}</p>
              </div>
            </article>

            <article className="language-card">
              <img className="language-flag" src="/flags/us.svg" alt="" width="36" height="24" />
              <div>
                <h3>{t.english}</h3>
                <p>{t.basic}</p>
              </div>
            </article>

            <article className="language-card">
              <img className="language-flag" src="/flags/jp.svg" alt="" width="36" height="24" />
              <div>
                <h3>{t.japanese}</h3>
                <p>{t.beginner}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="contato" className="content-section contact-section">
        <div className="section-inner reveal">
          <p className="section-kicker">{t.contactKicker}</p>

          <h2>{t.contactTitle}</h2>

          <p className="section-description">{t.contactDescription}</p>

          <div className="contact-cv">
            <a
              href={cvPath}
              download
              className="button primary"
            >
              <Download size={18} aria-hidden="true" />
              {t.downloadCv}
            </a>
          </div>

          <div className="contact-links">
            <a href="mailto:jnsxinc@gmail.com">
              {t.email} ↗
            </a>
            <a
              href="https://github.com/JNSXINC"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/jhonata-s-azevedo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href={`https://wa.me/5521979606555?text=${encodeURIComponent(
                t.whatsapp,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={
          visibleProjects.find(
            (project) => project.id === selectedProject?.id
          ) ?? null
        }
        language={language}
        onClose={() => setSelectedProject(null)}
      />

      <footer>
        <span>JHONATA AZEVEDO</span>
        <p>{t.footer}</p>
        <a href="#home">{t.backTop} ↑</a>
      </footer>
    </main>
  );
}
