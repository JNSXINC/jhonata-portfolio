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
      { file: "configuracoes.png", title: "Configurações e permissões" },
      { file: "painel-mecanico.png", title: "Painel operacional do mecânico" },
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
    id: "gamelabs",
    number: "02",
    name: "GameLabs",
    category: "Desktop Application",
    description:
      "Launcher de jogos para PC com integração a emuladores, suporte a controles, biblioteca centralizada e sistema de licenciamento.",
    stack: ["React", "TypeScript", "Electron"],
    image: "/images/Gamelabs.png",
    gallery: [
      { file: "biblioteca.png", title: "Biblioteca de jogos" },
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
    number: "03",
    name: "Azevedo Calçados",
    category: "E-commerce & Admin",
    description:
      "Loja virtual de calçados com catálogo interativo, filtros, carrinho de compras, pedidos via WhatsApp e painel administrativo.",
    stack: ["React", "TypeScript", "Supabase"],
    image: "/projects/azevedo-calcados/home.png",
    website: "https://674a3d61.azevedo-calcados.pages.dev/",
    gallery: [
      { file: "home.png", title: "Página inicial" },
      { file: "destaques.png", title: "Produtos em destaque" },
      { file: "catalogo.png", title: "Catálogo e filtros" },
      { file: "produto.png", title: "Detalhes do produto" },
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
    number: "04",
    name: "Mazinho Oliver",
    category: "Photography Portfolio",
    description:
      "Portfólio fotográfico com galerias por categoria, visualização de imagens, serviços e integração com WhatsApp.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/mazinho-oliver/home.png",
    website: "https://mazinho-oliver-fotografia.pages.dev/",
    gallery: [
      { file: "home.png", title: "Página inicial" },
      { file: "sobre.png", title: "Apresentação do fotógrafo" },
      { file: "galeria.png", title: "Galeria de projetos" },
      { file: "categorias.png", title: "Categorias fotográficas" },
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
