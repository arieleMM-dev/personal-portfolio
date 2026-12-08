export type Language = 'es' | 'en';
export type LocalizedText = Record<Language, string>;
export interface GalleryItem { image: string; description: LocalizedText }
export interface Project {
  title: string;
  displayTitle: LocalizedText;
  status: 'ready' | 'validation' | 'developing' | 'concept' | 'academic';
  image?: string;
  short: LocalizedText;
  outcome: LocalizedText;
  bullets: Record<Language, string[]>;
  gallery: GalleryItem[];
  tags: string[];
}

export const projects = {
  "jirah": {
    "title": "Plataforma de Gestión Agrícola - Finca Jirah",
    "status": "validation",
    "image": "/assets/jirah/dashboard.jpg",
    "short": {
      "es": "Registro de cosechas sin conexión para Finca Jirah, en Pedro Vicente Maldonado, Ecuador.",
      "en": "Offline harvest records for Finca Jirah in Pedro Vicente Maldonado, Ecuador."
    },
    "outcome": {
      "es": "Permite registrar pesaje, clasificación y personal en zonas sin señal, sincronizando datos al recuperar conexión.",
      "en": "Enables field teams to log harvests, grading and staff with zero signal and sync cleanly once back online."
    },
    "bullets": {
      "es": [
        "Modelado relacional con Prisma y PostgreSQL.",
        "API REST y lógica de negocio con Node.js / Next.js.",
        "Trabajo sin conexión y sincronización diferida con IndexedDB."
      ],
      "en": [
        "Relational modeling with Prisma and PostgreSQL.",
        "REST API and business logic with Node.js / Next.js.",
        "Offline work and deferred synchronization with IndexedDB."
      ]
    },
    "gallery": [
      {
        "image": "/assets/jirah/dashboard.jpg",
        "description": {
          "es": "Dashboard principal de monitoreo agrícola en tiempo real.",
          "en": "Main dashboard for agricultural operations."
        }
      },
      {
        "image": "/assets/jirah/clasificacion.jpg",
        "description": {
          "es": "Módulo de clasificación y control de calidad de productos.",
          "en": "Product classification and quality control."
        }
      },
      {
        "image": "/assets/jirah/pesaje.jpg",
        "description": {
          "es": "Registro y control de pesaje de recolección agrícola.",
          "en": "Harvest weight recording."
        }
      },
      {
        "image": "/assets/jirah/personal.jpg",
        "description": {
          "es": "Gestión de recursos humanos y personal de campo.",
          "en": "Workforce management."
        }
      },
      {
        "image": "/assets/jirah/catalogos.jpg",
        "description": {
          "es": "Gestión centralizada de catálogos y entidades del sistema.",
          "en": "Shared system catalogs."
        }
      },
      {
        "image": "/assets/jirah/perfil.jpg",
        "description": {
          "es": "Administración de perfil de usuario y preferencias.",
          "en": "User profile management."
        }
      },
      {
        "image": "/assets/jirah/login.jpg",
        "description": {
          "es": "Pantalla de autenticación y control de acceso al sistema.",
          "en": "Authentication and access."
        }
      }
    ],
    "tags": [
      "TypeScript",
      "Node.js",
      "Next.js",
      "Prisma ORM",
      "PostgreSQL",
      "PWA"
    ],
    "displayTitle": {
      "es": "Finca Jirah",
      "en": "Finca Jirah"
    }
  },
  "portfolio": {
    "title": "Portafolio Web Cinemático",
    "status": "ready",
    "image": "/assets/portfolio/hero-refresh.jpg",
    "short": {
      "es": "El portafolio que estás recorriendo: un océano interactivo construido para la web.",
      "en": "The portfolio you're exploring: an interactive ocean built for the web."
    },
    "outcome": {
      "es": "Combina rendimiento estático en Astro con escenas Three.js modulares, accesibilidad completa y arquitectura bilingüe.",
      "en": "Pairs Astro static delivery with modular Three.js scenes, full accessibility and seamless bilingual architecture."
    },
    "bullets": {
      "es": [
        "Renderizado estático con Astro y carga modular de la escena Three.js.",
        "Cubo instanciado con proyección de video, deformación y ondas interactivas.",
        "Animaciones de scroll, navegación por teclado y adaptación a movimiento reducido."
      ],
      "en": [
        "Static rendering with Astro and modular loading of the Three.js scene.",
        "Instanced cube with video projection, deformation and interactive ripples.",
        "Scroll animations, keyboard navigation and reduced-motion adaptations."
      ]
    },
    "gallery": [
      {
        "image": "/assets/portfolio/hero-refresh.jpg",
        "description": {
          "es": "Océano digital: agua, ciudad distante y un cubo de video interactivo.",
          "en": "Digital ocean: water, distant cityscape and an interactive video cube."
        }
      },
      {
        "image": "/assets/portfolio/about-refresh.jpg",
        "description": {
          "es": "Perfil y explorador de las capas de un sistema.",
          "en": "Profile and interactive system-layer explorer."
        }
      },
      {
        "image": "/assets/portfolio/knowledge-refresh.jpg",
        "description": {
          "es": "Base backend: desarrollo, datos y pruebas, arquitectura y sistemas.",
          "en": "Backend foundations: development, data and testing, architecture and systems."
        }
      },
      {
        "image": "/assets/portfolio/projects-refresh.jpg",
        "description": {
          "es": "Proyectos destacados y su aportación técnica.",
          "en": "Featured projects and their technical contributions."
        }
      },
      {
        "image": "/assets/portfolio/contact-refresh.jpg",
        "description": {
          "es": "Contacto y cierre visual del recorrido.",
          "en": "Contact and visual closing of the experience."
        }
      }
    ],
    "tags": [
      "Astro",
      "TypeScript",
      "Three.js",
      "SCSS"
    ],
    "displayTitle": {
      "es": "Océano digital",
      "en": "Digital ocean"
    }
  },
  "pos": {
    "title": "POS & Inventario Multi-Sucursal",
    "status": "developing",
    "short": {
      "es": "Ventas, stock y movimientos entre sucursales en un solo sistema.",
      "en": "Sales, stock and transfers between branches in one system."
    },
    "outcome": {
      "es": "Centraliza existencias y permisos por punto de venta para evitar desfaces de inventario entre locales.",
      "en": "Centralizes stock and role permissions across branches to prevent inventory drift between locations."
    },
    "bullets": {
      "es": ["Inventario y permisos por sucursal.", "Actualizaciones mediante Socket.IO."],
      "en": ["Inventory and permissions by branch.", "Updates through Socket.IO."]
    },
    "gallery": [],
    "tags": [
      "WebSockets",
      "Node.js",
      "Redis",
      "Next.js",
      "PostgreSQL"
    ],
    "displayTitle": {
      "es": "POS multi-sucursal",
      "en": "Multi-branch POS"
    }
  },
  "helpdesk": {
    "title": "Mesa de Ayuda & SLA Automático",
    "status": "concept",
    "short": {
      "es": "Diseño de una mesa de ayuda para asignar solicitudes y controlar sus plazos de respuesta.",
      "en": "A help desk design for assigning requests and tracking response deadlines."
    },
    "outcome": {
      "es": "Define estados claros y reglas automáticas de escalamiento para que ningún ticket venza sin atención.",
      "en": "Establishes clear ticket states and automated escalation rules so requests never slip past SLA targets."
    },
    "bullets": {
      "es": ["Diseño del ciclo de un ticket, desde apertura hasta cierre.", "Reglas propuestas para avisos y escalamiento por vencimiento."],
      "en": ["Ticket lifecycle design, from opening to closure.", "Proposed rules for deadline alerts and escalation."]
    },
    "gallery": [],
    "tags": [
      "Cron Jobs",
      "PostgreSQL",
      "State Machines",
      "Next.js"
    ],
    "displayTitle": {
      "es": "Mesa de ayuda & SLA",
      "en": "Help desk & SLA"
    }
  },
  security: {
    title: 'Modelo de seguridad',
    displayTitle: { es: 'Modelo de seguridad', en: 'Security model' },
    status: 'academic',
    short: {
      es: 'Herramienta local que clasifica posibles problemas de seguridad en código de microservicios.',
      en: 'A local tool that classifies potential security issues in microservice code.',
    },
    outcome: {
      es: 'Automatiza la detección temprana de patrones riesgosos y entrega informes legibles para auditoría local.',
      en: 'Automates early detection of risky code patterns with structured HTML and JSON audit reports.',
    },
    bullets: {
      es: ['Clasificación multietiqueta entrenada con SEMMA.', 'Informes HTML y JSON para revisar los hallazgos.'],
      en: ['Multi-label classification trained with SEMMA.', 'HTML and JSON reports for reviewing findings.'],
    },
    gallery: [],
    tags: ['Python', 'SEMMA', 'OWASP'],
  },
  terminal: {
    title: 'MMaeTerm',
    displayTitle: { es: 'MMaeTerm', en: 'MMaeTerm' },
    status: 'developing',
    short: {
      es: 'Terminal nativa en Rust para trabajar con PowerShell y CMD en Windows.',
      en: 'A native Rust terminal for PowerShell and CMD on Windows.',
    },
    outcome: {
      es: 'Ofrece sesiones independientes por pestaña con interacción nativa ConPTY y bajo consumo de recursos.',
      en: 'Delivers isolated tabbed shell sessions with native ConPTY integration and lightweight performance.',
    },
    bullets: {
      es: ['Cada pestaña mantiene su sesión e historial.', 'ConPTY y un analizador VT para la interacción con el shell.'],
      en: ['Each tab retains its own session and history.', 'ConPTY and a VT parser handle shell interaction.'],
    },
    gallery: [],
    tags: ['Rust', 'ConPTY', 'Windows'],
  },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;

export const projectOrder: ProjectId[] = [
  'jirah', 'pos', 'portfolio', 'security', 'terminal', 'helpdesk',
];
