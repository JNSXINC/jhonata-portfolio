import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Code2,
  FileJson,
  FlaskConical,
  Send,
  Database,
  Cloud,
  Workflow,
} from "lucide-react";
import ProjectModal from "./components/ProjectModal";
import { projects } from "./data/projects";
import type { Project } from "./data/projects";

import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiSpringboot,
  SiPostgresql,
  SiPython,
  SiNodedotjs,
  SiDocker,
  SiGit,
  SiGithub,
  SiHtml5,
  SiCss,
  SiElectron,
  SiLinux,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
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
    title: "Frontend Development",
    description: "Construção de interfaces e experiências digitais.",
    technologies: [
      { name: "React", Icon: SiReact, status: "Utilizado" },
      { name: "TypeScript", Icon: SiTypescript, status: "Utilizado" },
      { name: "JavaScript", Icon: SiJavascript, status: "Utilizado" },
      { name: "HTML5", Icon: SiHtml5, status: "Utilizado" },
      { name: "CSS3", Icon: SiCss, status: "Utilizado" },
    ],
  },
  {
    title: "Backend Development",
    description: "APIs, regras de negócio e aplicações servidoras.",
    technologies: [
      { name: "Java", Icon: FaJava, status: "Utilizado" },
      { name: "Spring Boot", Icon: SiSpringboot, status: "Utilizado" },
      { name: "Node.js", Icon: SiNodedotjs, status: "Utilizado" },
      { name: "Python", Icon: SiPython, status: "Utilizado" },
      { name: "REST API", Icon: Workflow, status: "Utilizado" },
      { name: "Maven", Icon: Code2, status: "Próximo objetivo" },
      { name: "Swagger / OpenAPI", Icon: FileJson, status: "Próximo objetivo" },
    ],
  },
  {
    title: "Database & Data",
    description: "Modelagem, persistência e gerenciamento de dados.",
    technologies: [
      { name: "PostgreSQL", Icon: SiPostgresql, status: "Utilizado" },
      { name: "Supabase", Icon: Database, status: "Utilizado" },
      { name: "MySQL", Icon: Database, status: "Utilizado" },
      { name: "Redis", Icon: Database, status: "Próximo objetivo" },
    ],
  },
  {
    title: "Testing & Quality",
    description: "Testes automatizados e validação de aplicações.",
    technologies: [
      { name: "JUnit 5", Icon: FlaskConical, status: "Próximo objetivo" },
      { name: "Mockito", Icon: FlaskConical, status: "Próximo objetivo" },
      { name: "Postman", Icon: Send, status: "Próximo objetivo" },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    description: "Containers, automação e infraestrutura em nuvem.",
    technologies: [
      { name: "Git", Icon: SiGit, status: "Utilizado" },
      { name: "GitHub", Icon: SiGithub, status: "Utilizado" },
      { name: "Docker", Icon: SiDocker, status: "Em aprendizado" },
      { name: "Docker Compose", Icon: SiDocker, status: "Próximo objetivo" },
      { name: "Linux", Icon: SiLinux, status: "Utilizado" },
      { name: "GitHub Actions", Icon: Workflow, status: "Próximo objetivo" },
      { name: "AWS", Icon: Cloud, status: "Utilizado" },
      { name: "Electron", Icon: SiElectron, status: "Utilizado" },
    ],
  },
];

export default function App() {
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
          JHONATA<span>.DEV</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {[
            ["Início", "#home"],
            ["Sobre", "#sobre"],
            ["Projetos", "#projetos"],
            ["Tecnologias", "#tecnologias"],
            ["Idiomas", "#idiomas"],
            ["Contato", "#contato"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-overlay" />
        <LanternGlow />
        <FallingLeaves />

        <div className="hero-content">
          <p className="eyebrow">FULL STACK DEVELOPER • BACKEND FOCUS</p>

          <h1>
            JHONATA<span>.DEV</span>
          </h1>

          <p className="hero-description">
            Desenvolvendo aplicações, sistemas e soluções digitais com foco em
            arquitetura, tecnologia e engenharia de software.
          </p>

          <div className="hero-actions">
            <a href="#projetos" className="button primary">
              Ver Projetos <ArrowRight size={18} />
            </a>

            <a href="#sobre" className="button secondary">
              Sobre Mim
            </a>
          </div>
        </div>

        <a href="#sobre" className="scroll-indicator">
          <span>EXPLORE</span>
          <ArrowDown size={23} />
        </a>
      </section>

      <section id="sobre" className="content-section about-section">
        <div className="section-inner reveal">
          <p className="section-kicker">01 / PERFIL PROFISSIONAL</p>

          <h2>
            Tecnologia,
            <br />
            estratégia e construção.
          </h2>

          <p className="section-description">
            Sou Jhonata Azevedo, estudante de Engenharia de Software e
            desenvolvedor de aplicações web e desktop, com foco em
            desenvolvimento backend e construção de sistemas full stack.
          </p>

          <p className="section-description">
            Trabalho com tecnologias como React, TypeScript e Supabase,
            desenvolvendo projetos que envolvem interfaces, gerenciamento de
            dados, funcionalidades administrativas e regras de negócio.
            Atualmente, também estou aprofundando meus conhecimentos em Java,
            Spring Boot, bancos de dados e arquitetura de software.
          </p>

          <div className="profile-card">
            <img
              src="/images/profile.png"
              alt="Retrato de Jhonata Azevedo"
              className="profile-photo"
              loading="lazy"
            />

            <div className="profile-details">
              <span className="profile-label">FULL STACK DEVELOPER</span>

              <h3>Jhonata Azevedo</h3>

              <p>
                Engenharia de Software
                <br />
                Backend Development & Full Stack
              </p>

              <span className="profile-availability">
                <span className="availability-dot" />
                Aberto a oportunidades de estágio e desenvolvimento
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="content-section projects-section">
        <div className="section-inner">
          <div className="section-heading reveal">
            <p className="section-kicker">02 / PROJETOS</p>

            <h2>Projetos selecionados.</h2>

            <p>
              Aplicações e sistemas desenvolvidos a partir de desafios reais,
              estudos e experiências práticas.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.number}>
                <button
                  type="button"
                  className="project-open"
                  aria-label={`Ver detalhes do projeto ${project.name}`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-art">
                    <img
                      src={project.image}
                      alt={`Interface do projeto ${project.name}`}
                      className="project-image"
                      loading="lazy"
                    />
                    <span>{project.number}</span>
                  </div>

                  <div className="project-info">
                    <p className="project-category">{project.category}</p>

                    <h3>{project.name}</h3>

                    <p>{project.description}</p>

                    <div className="tags">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <span className="project-open-hint">
                    Ver detalhes e imagens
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
          <p className="section-kicker">03 / STACK TECNOLÓGICA</p>

          <h2>Tecnologias & ferramentas.</h2>

          <p className="section-description">
            Tecnologias utilizadas nos projetos e ferramentas que fazem parte da
            minha evolução profissional em desenvolvimento de software.
          </p>

          <div className="technology-legend">
            <span>
              <span className="legend-dot used" />
              Utilizado em projetos
            </span>
            <span>
              <span className="legend-dot learning" />
              Em aprendizado
            </span>
          </div>

          <div className="technology-groups">
            {technologyGroups.map((group) => (
              <article className="technology-group" key={group.title}>
                <div className="technology-group-heading">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <div className="skills-grid">
                  {group.technologies.map(({ name, Icon, status }) => (
                    <div
                      className={`skill-item ${
                        status === "Utilizado"
                          ? "skill-used"
                          : status === "Próximo objetivo"
                            ? "skill-planned"
                            : "skill-learning"
                      }`}
                      key={name}
                    >
                      <Icon className="technology-icon" aria-hidden="true" />

                      <div className="skill-details">
                        <strong>{name}</strong>
                        <span>{status}</span>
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
          <p className="section-kicker">04 / COMUNICAÇÃO GLOBAL</p>

          <h2>Idiomas.</h2>

          <p className="section-description">
            Desenvolvendo habilidades linguísticas para ampliar minhas
            oportunidades de colaboração e atuação internacional.
          </p>

          <div className="languages-grid">
            <article className="language-card">
              <img
                src="https://flagcdn.com/br.svg"
                alt="Bandeira do Brasil"
                className="language-flag-img"
                loading="lazy"
              />

              <div>
                <h3>Português (Brasil)</h3>
                <p>Nativo</p>
              </div>
            </article>

            <article className="language-card">
              <img
                src="https://flagcdn.com/us.svg"
                alt="Bandeira dos Estados Unidos"
                className="language-flag-img"
                loading="lazy"
              />

              <div>
                <h3>Inglês</h3>
                <p>Básico • Em desenvolvimento</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="contato" className="content-section contact-section">
        <div className="section-inner reveal">
          <p className="section-kicker">05 / PRÓXIMO CAPÍTULO</p>

          <h2>Vamos construir algo?</h2>

          <p className="section-description">
            Estou aberto a oportunidades de estágio, desenvolvimento de
            software, colaborações e novos desafios profissionais.
          </p>

          <div className="contact-links">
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
                "Olá, Jhonata! Tudo bem? Conheci seu portfólio e gostaria de conversar sobre desenvolvimento de software.",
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
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <footer>
        <span>JHONATA.DEV</span>
        <p>Feito com React, TypeScript e dedicação.</p>
        <a href="#home">Voltar ao início ↑</a>
      </footer>
    </main>
  );
}
