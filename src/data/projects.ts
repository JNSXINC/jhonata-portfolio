export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  image: string;
  gallery: { file: string; title: string }[];
  features: { title: string; description: string }[];
  extraTitle?: string;
  extraParagraphs?: string[];
  website?: string;
};

export const projects: Project[] = [
  {
    id: "ark-os",
    number: "01",
    name: "ARK OS",
    category: "Full Stack Application",
    description:
      "Sistema de gestão para oficinas mecânicas, desenvolvido para centralizar operações, administrar ordens de serviço, clientes, veículos, filas de atendimento e estoque em uma única plataforma.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "IndexedDB",
      "PWA",
    ],
    image: "/projects/ark-os/dashboard.png",
    gallery: [
      { file: "dashboard.png", title: "Dashboard administrativo" },
      { file: "filas-atendimento.png", title: "Filas de atendimento" },
      { file: "estoque-xml.png", title: "Controle de estoque e importação" },
      { file: "configuracoes.webp", title: "Configurações e permissões" },
      { file: "painel-mecanico.webp", title: "Painel operacional do mecânico" },
      { file: "veiculos.png", title: "Gerenciamento de veículos" },
    ],
    features: [
      {
        title: "Dashboard administrativo",
        description:
          "Visão geral das operações, indicadores de ordens e movimentações recentes.",
      },
      {
        title: "Ordens de serviço",
        description:
          "Organização e acompanhamento dos serviços realizados pela oficina.",
      },
      {
        title: "Gestão de clientes e veículos",
        description:
          "Cadastro, consulta e organização dos dados de clientes e seus veículos.",
      },
      {
        title: "Filas de atendimento",
        description: "Separação de serviços rápidos, demorados e agendamentos.",
      },
      {
        title: "Controle de estoque",
        description:
          "Importação e exportação de tabelas de estoque em formato TXT.",
      },
      {
        title: "Usuários e permissões",
        description:
          "Área administrativa para gerenciamento de usuários e mecânicos.",
      },
      {
        title: "Painel do mecânico",
        description:
          "Interface operacional para consulta de estoque e acompanhamento dos serviços.",
      },
      {
        title: "Persistência de dados",
        description:
          "Integração com Supabase e PostgreSQL, com recursos de armazenamento local.",
      },
    ],
    extraTitle: "Arquitetura e desenvolvimento",
    extraParagraphs: [
      "Aplicação desenvolvida com React e TypeScript, organizada em módulos para separar as áreas administrativas e operacionais.",
      "Integração com Supabase e PostgreSQL para persistência e gerenciamento de dados, além de recursos locais com IndexedDB.",
      "Projeto desenvolvido com foco em modularidade, organização das regras de negócio e experiência de uso em diferentes dispositivos.",
    ],
  },
  {
    id: "ark-commerce",
    number: "02",
    name: "ARK Commerce",
    category: "Full Stack & Payment Integration",
    description:
      "Plataforma de comercialização de produtos digitais com painel administrativo, páginas de vendas, checkout e integração de pagamentos via Pix e cartão.",
    stack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Deno",
      "Mercado Pago",
      "IndexedDB",
    ],
    image: "/projects/ark-commerce/preview.webp",
    gallery: [
      { file: "dashboard.webp", title: "Dashboard administrativo" },
      { file: "paginas.webp", title: "Páginas de vendas" },
      { file: "produtos.webp", title: "Gestão de produtos" },
      { file: "checkout.webp", title: "Gerenciamento de checkout" },
      { file: "clientes.webp", title: "Gestão de clientes" },
      { file: "vendas.webp", title: "Vendas e pedidos" },
      { file: "ofertas.webp", title: "Ofertas e indicadores" },
      { file: "financeiro.webp", title: "Gestão financeira" },
      { file: "integracoes.webp", title: "Integrações financeiras" },
      { file: "provedores.webp", title: "Provedores de pagamento" },
      { file: "configuracoes.webp", title: "Configurações e notificações" },
    ],
    features: [
      {
        title: "Gestão comercial",
        description:
          "Gerenciamento de produtos, clientes, ofertas, pedidos e indicadores de vendas.",
      },
      {
        title: "Checkout público",
        description:
          "Integração com Mercado Pago para processamento de pagamentos via Pix e cartão.",
      },
      {
        title: "Webhooks e conciliação",
        description:
          "Processamento de eventos financeiros e atualização dos estados de pagamento.",
      },
      {
        title: "Reembolsos",
        description:
          "Rotinas para processamento de reembolsos e ajustes financeiros.",
      },
      {
        title: "Biblioteca digital",
        description:
          "Área do comprador para acesso aos produtos adquiridos.",
      },
      {
        title: "Editor de páginas",
        description:
          "Criação e configuração de páginas de vendas e checkout.",
      },
    ],
    extraTitle: "Arquitetura",
    extraParagraphs: [
      "Frontend modular desenvolvido com React e TypeScript, integrado ao Supabase.",
      "Operações de pagamento, webhooks e conciliação implementados por meio de Edge Functions.",
      "O projeto inclui rotinas de validação financeira e testes automatizados.",
    ],
  },
  {
    id: "ark-translate",
    number: "03",
    name: "ARK Translate",
    category: "Artificial Intelligence & Browser Extension",
    description:
      "Extensão de navegador para tradução, interpretação contextual e aprendizado de idiomas, com integração de modelos de inteligência artificial executados localmente.",
    stack: [
      "JavaScript",
      "Python",
      "SQLite",
      "Ollama",
      "LLMs",
      "Chrome Manifest V3",
      "REST API",
    ],
    image: "/projects/ark-translate/preview.webp",
    gallery: [
      { file: "voz-neural.webp", title: "Configuração do motor neural ARK Voice" },
      { file: "velocidade.webp", title: "Controle de velocidade e pronúncia" },
      { file: "minimizado.webp", title: "Modo flutuante minimizado" },
      { file: "youtube.webp", title: "Tradução integrada ao YouTube" },
      { file: "compreensao.webp", title: "Compreensão contextual e dicionário" },
    ],
    features: [
      {
        title: "Tradução flutuante",
        description:
          "Painel móvel integrado ao navegador, com seleção e detecção de idiomas.",
      },
      {
        title: "Inteligência artificial local",
        description:
          "Integração com Ollama para interpretação contextual de palavras e frases.",
      },
      {
        title: "Dicionário linguístico",
        description:
          "Base SQLite com aproximadamente 1,7 milhão de registros lexicais importados.",
      },
      {
        title: "Serviços em Python",
        description:
          "APIs locais para consultas linguísticas e processamento de voz.",
      },
      {
        title: "Pronúncia e reconhecimento de voz",
        description:
          "Recursos de áudio, reprodução em diferentes velocidades e entrada por voz.",
      },
      {
        title: "Cache e persistência",
        description:
          "Reutilização de respostas contextuais e armazenamento das preferências do usuário.",
      },
    ],
    extraTitle: "Arquitetura e privacidade",
    extraParagraphs: [
      "Extensão baseada no Chrome Manifest V3, integrada a serviços locais em Python e Ollama.",
      "Consultas parametrizadas em SQLite e restrições de origem nos serviços locais.",
      "O processamento contextual local reduz a dependência de APIs externas de inteligência artificial.",
      "Versão 1.1.0.",
    ],
  },
  {
    id: "ark-draw",
    number: "04",
    name: "ARK Draw",
    category: "Backend Engineering & Automation",
    description:
      "Plataforma para organização de sorteios promocionais no Instagram, com processamento de participantes, motor de sorteio e registros de auditoria.",
    stack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudflare Workers",
      "Web Workers",
      "Vitest",
      "Tailwind CSS",
      "Zod",
    ],
    image: "/projects/ark-draw/preview.webp",
    gallery: [
      { file: "dashboard.webp", title: "Dashboard principal" },
      { file: "novo-sorteio.webp", title: "Criação de sorteio" },
      { file: "historico.webp", title: "Histórico de sorteios" },
      { file: "perfil.webp", title: "Perfil e organizações" },
    ],
    features: [
      {
        title: "Motor de sorteio",
        description:
          "Seleção de participantes com mecanismos de aleatoriedade criptográfica.",
      },
      {
        title: "Processamento assíncrono",
        description:
          "Utilização de Web Workers e filas para processamento de operações em segundo plano.",
      },
      {
        title: "Coleta de comentários",
        description:
          "Extensão de navegador para importação de participantes.",
      },
      {
        title: "Integridade de dados",
        description:
          "Verificação por hash dos registros utilizados na execução dos sorteios.",
      },
      {
        title: "Proteção de APIs",
        description:
          "Middleware de autenticação, limitação de requisições e escopo de acesso.",
      },
      {
        title: "Testes automatizados",
        description:
          "Testes do motor de sorteio, processamento de filas, integridade e desempenho.",
      },
    ],
    extraTitle: "Arquitetura",
    extraParagraphs: [
      "Aplicação React e TypeScript integrada ao Supabase e a serviços executados em Cloudflare Workers.",
      "Separação entre regras de sorteio, processamento de participantes, filas e persistência de dados.",
      "Motor acompanhado por testes automatizados e benchmarks de desempenho.",
    ],
  },
  {
    id: "gamelabs",
    number: "05",
    name: "GameLabs",
    category: "Desktop Application",
    description:
      "Launcher de jogos para PC com integração a emuladores, suporte a controles, biblioteca centralizada e sistema de licenciamento.",
    stack: ["React", "TypeScript", "Electron"],
    image: "/images/Gamelabs.webp",
    gallery: [
      { file: "biblioteca.webp", title: "Biblioteca de jogos" },
      { file: "emuladores.png", title: "Gerenciamento de emuladores" },
      { file: "bios.png", title: "BIOS Manager" },
      { file: "desempenho.png", title: "Desempenho e controles" },
      { file: "perfil.png", title: "Perfil do jogador" },
      { file: "licencas.png", title: "Administração de licenças" },
      { file: "ativacao.png", title: "Ativação do GameLabs" },
    ],
    features: [
      {
        title: "Biblioteca centralizada",
        description:
          "Organização de jogos, favoritos, pesquisa e acesso rápido aos títulos.",
      },
      {
        title: "Integração com emuladores",
        description:
          "Configuração de PCSX2, PPSSPP, DuckStation, RetroArch e Dolphin.",
      },
      {
        title: "BIOS Manager",
        description: "Gerenciamento de arquivos BIOS dos sistemas compatíveis.",
      },
      {
        title: "Suporte a controles",
        description:
          "Navegação com gamepad, teclado e integração com DS4Windows.",
      },
      {
        title: "Perfis de desempenho",
        description: "Detecção de hardware e opções de configuração.",
      },
      {
        title: "Perfil do jogador",
        description: "Personalização de avatar, biblioteca e favoritos.",
      },
    ],
    extraTitle: "Sistema de licenciamento",
    extraParagraphs: [
      "O GameLabs possui um sistema próprio de licenciamento, com ativação vinculada ao dispositivo por identificação digital (fingerprint), validação de licença e período de experimentação.",
      "O painel administrativo permite emitir licenças, consultar registros, acompanhar estados e executar ações de revogação e reativação.",
    ],
  },
  {
    id: "azevedo-calcados",
    number: "06",
    name: "Azevedo Calçados",
    category: "E-commerce & Admin",
    description:
      "Loja virtual de calçados com catálogo interativo, filtros, carrinho de compras, pedidos via WhatsApp e painel administrativo.",
    stack: ["React", "TypeScript", "Supabase"],
    image: "/projects/azevedo-calcados/home.webp",
    website: "https://674a3d61.azevedo-calcados.pages.dev/",
    gallery: [
      { file: "home.webp", title: "Página inicial" },
      { file: "destaques.webp", title: "Produtos em destaque" },
      { file: "catalogo.webp", title: "Catálogo e filtros" },
      { file: "produto.webp", title: "Detalhes do produto" },
      { file: "carrinho.png", title: "Carrinho de compras" },
      { file: "checkout.png", title: "Finalização de pedido" },
      { file: "admin-dashboard.png", title: "Dashboard administrativo" },
      { file: "admin-produtos.png", title: "Gerenciamento de produtos" },
      { file: "admin-cadastro.png", title: "Cadastro de produtos" },
      { file: "admin-pedidos.png", title: "Gerenciamento de pedidos" },
    ],
    features: [
      {
        title: "Catálogo interativo",
        description: "Busca, filtros por categoria e seleção de produtos.",
      },
      {
        title: "Carrinho de compras",
        description: "Seleção de numeração, quantidades e resumo do pedido.",
      },
      {
        title: "Finalização via WhatsApp",
        description:
          "Formulário de pedido com encaminhamento para atendimento.",
      },
      {
        title: "Painel administrativo",
        description: "Interface separada para gerenciar produtos e estoque.",
      },
      {
        title: "Gerenciamento de pedidos",
        description: "Consulta e acompanhamento dos pedidos registrados.",
      },
      {
        title: "Integração com Supabase",
        description: "Autenticação e persistência de dados da aplicação.",
      },
    ],
  },
  {
    id: "mazinho-oliver",
    number: "07",
    name: "Mazinho Oliver",
    category: "Photography Portfolio",
    description:
      "Portfólio fotográfico com galerias por categoria, visualização de imagens, serviços e integração com WhatsApp.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/mazinho-oliver/home.webp",
    website: "https://mazinho-oliver-fotografia.pages.dev/",
    gallery: [
      { file: "home.webp", title: "Página inicial" },
      { file: "sobre.webp", title: "Apresentação do fotógrafo" },
      { file: "galeria.webp", title: "Galeria de projetos" },
      { file: "categorias.webp", title: "Categorias fotográficas" },
      { file: "servicos.png", title: "Serviços e pacotes" },
      { file: "servicos-extras.png", title: "Serviços adicionais" },
      { file: "contato.png", title: "Contato e orçamento" },
    ],
    features: [
      {
        title: "Galerias fotográficas",
        description: "Projetos organizados por categorias e eventos.",
      },
      {
        title: "Filtros interativos",
        description: "Navegação entre diferentes tipos de ensaios.",
      },
      {
        title: "Visualizador de imagens",
        description: "Ampliação e navegação pelas fotografias.",
      },
      {
        title: "Catálogo de serviços",
        description: "Pacotes fotográficos e informações de investimento.",
      },
      {
        title: "Integração com WhatsApp",
        description: "Solicitação de orçamentos diretamente pelo site.",
      },
      {
        title: "Design responsivo",
        description: "Interface adaptada a computadores e dispositivos móveis.",
      },
    ],
  },
];
