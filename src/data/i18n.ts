export type Language = "pt" | "en";

export const translations = {
  pt: {
    navHome: "Início",
    navAbout: "Sobre",
    navProjects: "Projetos",
    navTech: "Tecnologias",
    navLanguages: "Idiomas",
    navContact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageSelector: "Idioma do site",

    heroDescription:
      "Desenvolvo aplicações web, sistemas comerciais, APIs e soluções de automação com inteligência artificial.",
    viewProjects: "Ver Projetos",
    downloadCv: "Baixar Currículo",
    aboutMe: "Sobre Mim",
    explore: "EXPLORE",

    profileKicker: "01 / PERFIL PROFISSIONAL",
    aboutTitle: "Sobre mim.",
    aboutOne:
      "Sou Jhonata Azevedo, desenvolvedor Full Stack e estudante de Engenharia de Software. Desenvolvo aplicações web e desktop, sistemas de gestão, APIs e integrações entre serviços.",
    aboutTwo:
      "Desenvolvo projetos próprios sob a marca ARK SYSTEM, incluindo sistemas utilizados comercialmente. Trabalho com interfaces, bancos de dados, autenticação, publicação e manutenção de aplicações.",
    aboutThree:
      "Também utilizo inteligência artificial no desenvolvimento de software, na integração de modelos de linguagem e na automação de processos.",
    profilePhoto: "Retrato de Jhonata Azevedo",
    education: "Engenharia de Software",
    availability: "Disponível para estágio e vagas Júnior",

    projectsKicker: "02 / PROJETOS",
    projectsTitle: "Projetos selecionados.",
    projectsDescription:
      "Sistemas comerciais, aplicações web, ferramentas de automação e projetos de software.",
    production: "Em produção",
    projectDetails: "Ver detalhes e imagens",
    projectOpen: "Ver detalhes do projeto",
    projectImage: "Interface do projeto",

    techKicker: "03 / STACK TECNOLÓGICA",
    techTitle: "Tecnologias & ferramentas.",
    techDescription:
      "Tecnologias e ferramentas que utilizo nos meus projetos e na minha formação técnica.",

    languagesKicker: "04 / IDIOMAS",
    languagesTitle: "Idiomas.",
    portuguese: "Português",
    english: "Inglês",
    japanese: "Japonês",
    native: "Nativo",
    basic: "Básico",
    beginner: "Iniciante",

    contactKicker: "05 / CONTATO",
    contactTitle: "Contato profissional.",
    contactDescription:
      "Disponível para estágio e vagas Júnior em desenvolvimento de software, com foco em Full Stack, Backend e automação. Entre em contato para oportunidades e colaborações.",
    email: "E-mail",
    whatsapp:
      "Olá, Jhonata! Tudo bem? Conheci seu portfólio e gostaria de conversar sobre desenvolvimento de software.",

    footer: "Desenvolvido com React e TypeScript.",
    backTop: "Voltar ao início",
  },

  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navTech: "Tech Stack",
    navLanguages: "Languages",
    navContact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageSelector: "Website language",

    heroDescription:
      "I build web applications, business management systems, APIs and AI-powered automation tools.",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
    aboutMe: "About Me",
    explore: "EXPLORE",

    profileKicker: "01 / PROFESSIONAL PROFILE",
    aboutTitle: "About me.",
    aboutOne:
      "I'm Jhonata Azevedo, a Full Stack developer and Software Engineering student. I build web and desktop applications, management systems, APIs and service integrations.",
    aboutTwo:
      "I develop independent projects under the ARK SYSTEM brand, including software used in commercial settings. My work covers user interfaces, databases, authentication, deployment and maintenance.",
    aboutThree:
      "I also use artificial intelligence in software development, language model integration and workflow automation.",
    profilePhoto: "Portrait of Jhonata Azevedo",
    education: "Software Engineering",
    availability: "Open to internships and junior developer roles",

    projectsKicker: "02 / PROJECTS",
    projectsTitle: "Selected projects.",
    projectsDescription:
      "Business systems, web applications, automation tools and independent software projects.",
    production: "In production",
    projectDetails: "View details and screenshots",
    projectOpen: "View project details",
    projectImage: "Project preview",

    techKicker: "03 / TECH STACK",
    techTitle: "Technologies & tools.",
    techDescription:
      "Technologies and tools I use in my projects and technical education.",

    languagesKicker: "04 / LANGUAGES",
    languagesTitle: "Languages.",
    portuguese: "Portuguese",
    english: "English",
    japanese: "Japanese",
    native: "Native",
    basic: "Basic",
    beginner: "Beginner",

    contactKicker: "05 / CONTACT",
    contactTitle: "Get in touch.",
    contactDescription:
      "Open to internships and junior software development roles, particularly in Full Stack, Backend and automation. Feel free to reach out about opportunities or collaborations.",
    email: "Email",
    whatsapp:
      "Hi, Jhonata! I came across your portfolio and would like to discuss software development opportunities.",

    footer: "Built with React and TypeScript.",
    backTop: "Back to top",
  },
};

export const technologyDescriptions: Record<string, string> = {
  "Programming Languages": "Programming languages.",
  "Frontend Development": "User interfaces and web applications.",
  "Backend Development": "APIs, services and business logic.",
  "Database & Data": "Data persistence and management.",
  "AI & Automation": "Artificial intelligence and software automation.",
  "Testing & Quality": "Application testing, documentation and validation.",
  "Cloud & DevOps": "Version control, infrastructure and deployment.",
  "Desktop & Mobile": "Desktop and cross-platform applications.",
};

export function getInitialLanguage(): Language {
  try {
    return localStorage.getItem("jdev-language") === "en"
      ? "en"
      : "pt";
  } catch {
    return "pt";
  }
}