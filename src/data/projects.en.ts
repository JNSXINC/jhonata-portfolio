import { projects } from "./projects";
import type { Project } from "./projects";

type ProjectTranslation = {
  description: string;
  gallery: string[];
  features: [string, string][];
  extraTitle?: string;
  extraParagraphs?: string[];
};

const english: Record<string, ProjectTranslation> = {
  "ark-os": {
    description:
      "A management system for repair shops, bringing service orders, customers, vehicles, service queues and inventory together in one platform.",

    gallery: [
      "Administrative dashboard",
      "Service queues",
      "Inventory management and import",
      "Settings and permissions",
      "Mechanic dashboard",
      "Vehicle management",
    ],

    features: [
      [
        "Administrative dashboard",
        "Overview of operations, service orders and recent activity.",
      ],
      [
        "Service orders",
        "Organization and tracking of repair services.",
      ],
      [
        "Customer and vehicle management",
        "Customer records, vehicle registration and search.",
      ],
      [
        "Service queues",
        "Separate queues for quick jobs, longer repairs and appointments.",
      ],
      [
        "Inventory management",
        "Import and export of inventory records in TXT format.",
      ],
      [
        "Users and permissions",
        "Administration of user accounts and mechanic access.",
      ],
      [
        "Mechanic dashboard",
        "Operational interface for inventory lookup and service tracking.",
      ],
      [
        "Data persistence",
        "Supabase and PostgreSQL integration with local storage capabilities.",
      ],
    ],

    extraTitle: "Architecture and development",
    extraParagraphs: [
      "Built with React and TypeScript, with separate modules for administrative and operational workflows.",
      "Supabase and PostgreSQL handle data persistence, alongside local storage through IndexedDB.",
      "The application is structured around business rules, modular components and support for different devices.",
    ],
  },

  "ark-commerce": {
    description:
      "A digital product sales platform with an administrative dashboard, sales pages, checkout and Pix and card payment integration.",

    gallery: [
      "Administrative dashboard",
      "Sales pages",
      "Product management",
      "Checkout management",
      "Customer management",
      "Sales and orders",
      "Offers and metrics",
      "Financial management",
      "Financial integrations",
      "Payment providers",
      "Settings and notifications",
    ],

    features: [
      [
        "Sales management",
        "Management of products, customers, offers, orders and sales metrics.",
      ],
      [
        "Public checkout",
        "Mercado Pago integration for Pix and card payments.",
      ],
      [
        "Webhooks and reconciliation",
        "Financial event processing and payment status updates.",
      ],
      [
        "Refunds",
        "Workflows for refunds and financial adjustments.",
      ],
      [
        "Digital library",
        "Buyer area for accessing purchased products.",
      ],
      [
        "Page editor",
        "Creation and configuration of sales pages and checkout experiences.",
      ],
    ],

    extraTitle: "Architecture",
    extraParagraphs: [
      "Modular React and TypeScript frontend integrated with Supabase.",
      "Payment operations, webhooks and reconciliation are implemented through Edge Functions.",
      "The project includes financial validation routines and automated tests.",
    ],
  },

  "ark-translate": {
    description:
      "A browser extension for translation, contextual interpretation and language learning, powered by locally running AI models.",

    gallery: [
      "ARK Voice neural engine settings",
      "Playback speed and pronunciation controls",
      "Minimized floating panel",
      "Translation overlay on YouTube",
      "Contextual interpretation and dictionary",
    ],

    features: [
      [
        "Floating translation panel",
        "Movable browser panel with language selection and detection.",
      ],
      [
        "Local artificial intelligence",
        "Ollama integration for contextual interpretation of words and sentences.",
      ],
      [
        "Linguistic dictionary",
        "SQLite database containing approximately 1.7 million imported lexical records.",
      ],
      [
        "Python services",
        "Local APIs for dictionary queries and speech processing.",
      ],
      [
        "Pronunciation and speech recognition",
        "Audio playback at different speeds and speech input.",
      ],
      [
        "Caching and persistence",
        "Contextual response caching and persistent user preferences.",
      ],
    ],

    extraTitle: "Architecture and privacy",
    extraParagraphs: [
      "Chrome Manifest V3 extension integrated with local Python and Ollama services.",
      "Parameterized SQLite queries and origin restrictions on local services.",
      "Local contextual processing reduces reliance on external AI APIs.",
      "Version 1.1.0.",
    ],
  },

  "ark-draw": {
    description:
      "A platform for organizing Instagram giveaways, with participant processing, a random selection engine and audit records.",

    gallery: [
      "Main dashboard",
      "Giveaway creation",
      "Giveaway history",
      "Profile and organizations",
    ],

    features: [
      [
        "Random selection engine",
        "Participant selection using cryptographically secure randomness.",
      ],
      [
        "Asynchronous processing",
        "Web Workers and queues for background operations.",
      ],
      [
        "Comment collection",
        "Browser extension for importing giveaway participants.",
      ],
      [
        "Data integrity",
        "Hash-based verification of records used during giveaway execution.",
      ],
      [
        "API protection",
        "Authentication middleware, rate limiting and access scoping.",
      ],
      [
        "Automated testing",
        "Tests covering the selection engine, queues, data integrity and performance.",
      ],
    ],

    extraTitle: "Architecture",
    extraParagraphs: [
      "React and TypeScript application integrated with Supabase and Cloudflare Workers.",
      "Separate modules for giveaway rules, participant processing, queues and data persistence.",
      "The selection engine is accompanied by automated tests and performance benchmarks.",
    ],
  },

  gamelabs: {
    description:
      "A desktop game launcher with emulator integration, controller support, a centralized game library and a licensing system.",

    gallery: [
      "Game library",
      "Emulator management",
      "BIOS Manager",
      "Performance and controls",
      "Player profile",
      "License administration",
      "GameLabs activation",
    ],

    features: [
      [
        "Centralized library",
        "Game organization, favorites, search and quick access.",
      ],
      [
        "Emulator integration",
        "Configuration of PCSX2, PPSSPP, DuckStation, RetroArch and Dolphin.",
      ],
      [
        "BIOS Manager",
        "Management of BIOS files for compatible systems.",
      ],
      [
        "Controller support",
        "Gamepad and keyboard navigation with DS4Windows integration.",
      ],
      [
        "Performance profiles",
        "Hardware detection and configuration options.",
      ],
      [
        "Player profile",
        "Avatar customization, game library and favorites.",
      ],
    ],

    extraTitle: "Licensing system",
    extraParagraphs: [
      "GameLabs includes a licensing system with device-bound activation, fingerprint identification, license validation and a trial period.",
      "The administrative dashboard supports license issuance, record lookup, status tracking, revocation and reactivation.",
    ],
  },

  "azevedo-calcados": {
    description:
      "An online footwear store with an interactive catalog, product filters, shopping cart, WhatsApp orders and an administrative dashboard.",

    gallery: [
      "Home page",
      "Featured products",
      "Catalog and filters",
      "Product details",
      "Shopping cart",
      "Order checkout",
      "Administrative dashboard",
      "Product management",
      "Product registration",
      "Order management",
    ],

    features: [
      [
        "Interactive catalog",
        "Product search, category filters and product selection.",
      ],
      [
        "Shopping cart",
        "Size selection, quantities and order summary.",
      ],
      [
        "WhatsApp checkout",
        "Order form with redirection to customer service.",
      ],
      [
        "Administrative dashboard",
        "Separate interface for product and inventory management.",
      ],
      [
        "Order management",
        "Lookup and tracking of registered orders.",
      ],
      [
        "Supabase integration",
        "Application authentication and data persistence.",
      ],
    ],
  },

  "mazinho-oliver": {
    description:
      "A photography portfolio with categorized galleries, image viewing, service information and WhatsApp integration.",

    gallery: [
      "Home page",
      "Photographer introduction",
      "Project gallery",
      "Photography categories",
      "Services and packages",
      "Additional services",
      "Contact and quotes",
    ],

    features: [
      [
        "Photography galleries",
        "Projects organized by category and event.",
      ],
      [
        "Interactive filters",
        "Navigation between different photography categories.",
      ],
      [
        "Image viewer",
        "Image enlargement and gallery navigation.",
      ],
      [
        "Service catalog",
        "Photography packages and pricing information.",
      ],
      [
        "WhatsApp integration",
        "Direct quote requests through the website.",
      ],
      [
        "Responsive design",
        "Interface adapted to desktop and mobile devices.",
      ],
    ],
  },
};

export const englishProjects: Project[] = projects.map((project) => {
  const translation = english[project.id];

  if (!translation) {
    throw new Error(`Missing translation: ${project.id}`);
  }

  if (
    translation.gallery.length !== project.gallery.length ||
    translation.features.length !== project.features.length
  ) {
    throw new Error(`Translation mismatch: ${project.id}`);
  }

  return {
    ...project,
    description: translation.description,

    gallery: project.gallery.map((image, index) => ({
      ...image,
      title: translation.gallery[index],
    })),

    features: translation.features.map(([title, description]) => ({
      title,
      description,
    })),

    extraTitle: translation.extraTitle,
    extraParagraphs: translation.extraParagraphs,
  };
});