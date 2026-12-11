export type Language = 'es' | 'en';
export type LocalizedText = Record<Language, string>;
export interface GalleryItem { image: string; description: LocalizedText }
export interface Project {
  title: string;
  displayTitle: LocalizedText;
  status: 'ready' | 'validation' | 'developing' | 'concept' | 'academic';
  tier: 'featured' | 'lab';
  repoUrl?: string;
  image?: string;
  short: LocalizedText;
  outcome: LocalizedText;
  evidence?: Record<Language, string[]>;
  bullets: Record<Language, string[]>;
  gallery: GalleryItem[];
  tags: string[];
}

export const projects = {
  "jirah": {
    "title": "Plataforma de Trazabilidad Agrícola — Finca Jirah",
    "status": "validation",
    "tier": "featured",
    "repoUrl": "https://github.com/arieleMM-dev/sistema-jirah",
    "image": "/assets/jirah/dashboard.jpg",
    "short": {
      "es": "Sistema integral de trazabilidad agrícola con captura offline y sincronización diferida para Finca Jirah (Ecuador).",
      "en": "End-to-end agricultural traceability system with offline capture and deferred sync for Finca Jirah (Ecuador)."
    },
    "outcome": {
      "es": "Permite registrar cosechas, pesaje, clasificación y personal en zonas sin señal, respaldado por arquitectura documentada, pruebas HTTP/E2E y matriz de trazabilidad.",
      "en": "Lets field teams log harvests, grading and staff with no signal, backed by documented architecture, HTTP/E2E tests and a traceability matrix."
    },
    "evidence": {
      "es": ["Arquitectura & QA", "Tests HTTP y E2E", "Migraciones + Offline", "Permisos RBAC"],
      "en": ["Architecture & QA", "HTTP & E2E tests", "Migrations + Offline", "RBAC permissions"]
    },
    "bullets": {
      "es": [
        "Arquitectura documentada, plan de QA, matriz de trazabilidad y análisis de riesgos de seguridad.",
        "Modelado relacional y migraciones con Prisma, control de permisos y recuperación de contraseñas.",
        "Captura offline con IndexedDB, sincronización diferida y pruebas HTTP / E2E automatizadas."
      ],
      "en": [
        "Documented architecture, QA test plan, traceability matrix and security risk documentation.",
        "Relational schema and Prisma migrations, role-based access control and password recovery.",
        "Offline capture with IndexedDB, deferred synchronization and automated HTTP / E2E tests."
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
      "PWA"
    ],
    "displayTitle": {
      "es": "Finca Jirah · Trazabilidad",
      "en": "Finca Jirah · Traceability"
    }
  },
  "pos": {
    "title": "POS & Inventario Multi-Sucursal",
    "status": "developing",
    "tier": "featured",
    "repoUrl": "https://github.com/arieleMM-dev/inventario-pos-multisucursal",
    "short": {
      "es": "Backend de ventas, control de stock y transferencias en tiempo real entre múltiples sucursales.",
      "en": "Sales, inventory control and real-time stock transfer backend across multiple store branches."
    },
    "outcome": {
      "es": "Centraliza existencias y permisos por local para prevenir desfaces de inventario y sobreventas entre sucursales conectadas.",
      "en": "Centralizes stock and per-branch permissions to prevent inventory drift and overselling across connected locations."
    },
    "evidence": {
      "es": ["Stock por sucursal", "Permisos RBAC", "Tiempo real Socket.IO", "Documentación técnica"],
      "en": ["Per-branch stock", "RBAC permissions", "Socket.IO real-time", "Technical docs"]
    },
    "bullets": {
      "es": [
        "Control transaccional de ventas, movimientos y transferencias de stock por sucursal.",
        "Gestión de roles y permisos aislados por local sobre API REST en Node.js y PostgreSQL.",
        "Sincronización de eventos de inventario en tiempo real con Socket.IO y Redis."
      ],
      "en": [
        "Transactional sales, stock adjustments and branch-to-branch inventory transfers.",
        "Isolated branch roles and permissions on a Node.js and PostgreSQL REST API.",
        "Real-time inventory event broadcasting powered by Socket.IO and Redis."
      ]
    },
    "gallery": [],
    "tags": [
      "Node.js",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "Next.js"
    ],
    "displayTitle": {
      "es": "POS & Inventario Multi-Sucursal",
      "en": "Multi-Branch POS & Inventory"
    }
  },
  "portfolio": {
    "title": "Portafolio Web — Astro & WebGL",
    "status": "ready",
    "tier": "lab",
    "image": "/assets/portfolio/hero-refresh.jpg",
    "short": {
      "es": "Este sitio: arquitectura estática en Astro con escenas Three.js modulares, bilingüe ES/EN y 65 pruebas automatizadas.",
      "en": "This site: static Astro architecture with modular Three.js scenes, bilingual ES/EN and 65 automated tests."
    },
    "outcome": {
      "es": "Demuestra ingeniería frontend y rendimiento estático (code-splitting, accesibilidad, reduced-motion y pruebas unitarias) sin frameworks pesados.",
      "en": "Demonstrates frontend engineering and static performance (code-splitting, accessibility, reduced-motion and unit tests) without heavy runtime frameworks."
    },
    "bullets": {
      "es": [
        "Renderizado estático con Astro, TypeScript estricto y carga dinámica de escenas Three.js.",
        "65 pruebas unitarias en Node test runner cubriendo audio, cámara, reglas y transiciones.",
        "Soporte completo de accesibilidad por teclado, bilingüe ES/EN y movimiento reducido."
      ],
      "en": [
        "Static Astro rendering, strict TypeScript and dynamic loading for Three.js scenes.",
        "65 automated Node unit tests covering audio, camera rigs, rules and transitions.",
        "Full keyboard accessibility, ES/EN localization and reduced-motion support."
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
          "es": "Perfil y explorador de arquitectura backend.",
          "en": "Profile and backend architecture explorer."
        }
      },
      {
        "image": "/assets/portfolio/knowledge-refresh.jpg",
        "description": {
          "es": "Base técnica: APIs, datos, pruebas y despliegue.",
          "en": "Technical toolkit: APIs, data, testing and deployment."
        }
      },
      {
        "image": "/assets/portfolio/projects-refresh.jpg",
        "description": {
          "es": "Proyectos seleccionados y su aportación técnica.",
          "en": "Selected projects and their technical contributions."
        }
      },
      {
        "image": "/assets/portfolio/contact-refresh.jpg",
        "description": {
          "es": "Contacto y cierre editorial.",
          "en": "Contact and editorial closing."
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
  "security": {
    "title": "Modelo de seguridad",
    "displayTitle": { "es": "Modelo de seguridad", "en": "Security model" },
    "status": "academic",
    "tier": "lab",
    "short": {
      "es": "Herramienta local académica que clasifica posibles problemas de seguridad en código de microservicios.",
      "en": "Academic local tool classifying potential security issues in microservice source code."
    },
    "outcome": {
      "es": "Aplica metodología SEMMA y criterios OWASP para generar informes locales en HTML y JSON sobre hallazgos potenciales.",
      "en": "Applies SEMMA methodology and OWASP criteria to produce structured local HTML and JSON finding reports."
    },
    "bullets": {
      "es": ["Clasificación multietiqueta entrenada con metodología SEMMA.", "Informes estructurados en HTML y JSON para revisión local."],
      "en": ["Multi-label classification trained with the SEMMA methodology.", "Structured HTML and JSON reports for local code review."]
    },
    "gallery": [],
    "tags": ["Python", "SEMMA", "OWASP"]
  },
  "terminal": {
    "title": "MMaeTerm",
    "displayTitle": { "es": "MMaeTerm", "en": "MMaeTerm" },
    "status": "developing",
    "tier": "lab",
    "short": {
      "es": "Prototipo de terminal nativa en Rust para PowerShell y CMD usando ConPTY en Windows.",
      "en": "Native Rust terminal prototype for PowerShell and CMD using Windows ConPTY."
    },
    "outcome": {
      "es": "Explora programación de sistemas de bajo nivel: sesiones aisladas por pestaña, ConPTY y análisis de secuencias VT.",
      "en": "Explores low-level systems programming: isolated tabbed sessions, ConPTY and VT escape sequence parsing."
    },
    "bullets": {
      "es": ["Cada pestaña gestiona su propia sesión e historial independiente.", "Integración nativa con ConPTY y analizador de secuencias VT."],
      "en": ["Each tab manages its own independent shell session and history.", "Native ConPTY integration with a custom VT sequence parser."]
    },
    "gallery": [],
    "tags": ["Rust", "ConPTY", "Windows"]
  },
  "helpdesk": {
    "title": "Mesa de Ayuda & SLA Automático",
    "status": "concept",
    "tier": "lab",
    "short": {
      "es": "Diseño arquitectónico de mesa de ayuda con máquina de estados y control de plazos SLA.",
      "en": "Architectural design for a help desk with state machines and automated SLA tracking."
    },
    "outcome": {
      "es": "Especifica transiciones válidas de tickets y reglas de escalamiento programado para prevenir vencimientos sin atención.",
      "en": "Specifies valid ticket state transitions and scheduled escalation rules to prevent missed response deadlines."
    },
    "bullets": {
      "es": ["Modelado formal del ciclo de vida de un ticket mediante máquina de estados.", "Reglas de avisos y escalamiento automático por vencimiento de SLA."],
      "en": ["Formal ticket lifecycle modeling with finite state machines.", "Automated alert and escalation rules for approaching SLA deadlines."]
    },
    "gallery": [],
    "tags": [
      "State Machines",
      "PostgreSQL",
      "Cron Jobs",
      "Next.js"
    ],
    "displayTitle": {
      "es": "Mesa de ayuda & SLA",
      "en": "Help desk & SLA"
    }
  },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;

export const featuredProjectOrder: ProjectId[] = ['jirah', 'pos'];
export const labProjectOrder: ProjectId[] = ['portfolio', 'security', 'terminal', 'helpdesk'];
export const projectOrder: ProjectId[] = [...featuredProjectOrder, ...labProjectOrder];
