import type { Locale } from '../i18n/index.ts';

export type Language = Locale;
export type LocalizedText = Record<Language, string>;

export interface GalleryItem {
  image: string;
  width: number;
  height: number;
  label: LocalizedText;
  description: LocalizedText;
}

export interface ProjectSolution {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface Project {
  displayTitle: LocalizedText;
  category: LocalizedText;
  status: 'prototype' | 'validation' | 'developing' | 'concept' | 'academic';
  repoUrl?: string;
  resourceLabel?: LocalizedText;
  image?: string;
  short: LocalizedText;
  decision: LocalizedText;
  outcome: LocalizedText;
  solutions: ProjectSolution[];
  bullets: Record<Language, string[]>;
  gallery: GalleryItem[];
  tags: string[];
}

export const projects = {
  jirah: {
    displayTitle: {
      es: 'Sistema Jirah',
      en: 'Jirah System',
    },
    category: {
      es: 'Software agrícola · Offline-first',
      en: 'AgriTech · Offline-first',
    },
    status: 'validation',
    repoUrl: 'https://github.com/arieleMM-dev/sistema-jirah/blob/main/docs/OPERACION_OFFLINE_Y_CONFLICTOS.md',
    resourceLabel: {
      es: 'Ver arquitectura offline y conflictos',
      en: 'Read offline & conflict docs',
    },
    image: '/assets/jirah/dashboard.jpg',
    short: {
      es: 'Sistema web PWA con operación offline-first para registrar, clasificar y auditar la cosecha agrícola de la finca Jirah.',
      en: 'Offline-first PWA system to record, grade, and audit agricultural harvest operations at Jirah farm.',
    },
    decision: {
      es: 'Operación confiable sin conectividad en campo',
      en: 'Reliable field operations without connectivity',
    },
    outcome: {
      es: 'Aplicación full-stack con arquitectura offline-first construida para la finca Jirah (Pedro Vicente Maldonado, Ecuador). Centraliza pesaje, clasificación de calidad, personal y catálogos por jornada laboral, permitiendo registrar datos en campo sin conexión y sincronizarlos de forma controlada antes de la aprobación final.',
      en: 'Full-stack offline-first web application built for Jirah farm (Pedro Vicente Maldonado, Ecuador). It centralizes harvest weighing, quality grading, workforce management, and shared catalogs by workday, letting field teams operate offline and synchronize records safely before final approval.',
    },
    solutions: [
      {
        title: {
          es: 'Captura persistente sin conexión (Offline-first)',
          en: 'Persistent offline capture (Offline-first)',
        },
        detail: {
          es: 'Se implementó una cola local sobre IndexedDB en formato PWA para conservar los registros de pesaje incluso si el navegador se cierra o cae la red.',
          en: 'Implemented a local queue on IndexedDB within a PWA architecture so harvest weights remain stored safely even if the browser closes or connectivity drops.',
        },
      },
      {
        title: {
          es: 'Sincronización y resolución de conflictos',
          en: 'Controlled sync and conflict resolution',
        },
        detail: {
          es: 'Se diseñó y documentó un flujo de sincronización con Node.js, TypeScript y Prisma ORM que identifica cambios concurrentes entre dispositivos y deriva conflictos de jornada a revisión.',
          en: 'Designed and documented a synchronization flow with Node.js, TypeScript, and Prisma ORM that detects conflicting device updates and routes closed-shift conflicts for review.',
        },
      },
      {
        title: {
          es: 'Control operativo y trazabilidad por jornada',
          en: 'Operational traceability by workday',
        },
        detail: {
          es: 'Se unificaron autenticación, catálogos, personal, pesaje y clasificación de calidad en una interfaz con Next.js para eliminar hojas dispersas y errores manuales.',
          en: 'Unified authentication, catalogs, workforce, weighing, and quality grading in a Next.js interface to eliminate fragmented spreadsheets and manual reconciliation errors.',
        },
      },
    ],
    bullets: {
      es: [
        'Cola local persistente en IndexedDB (PWA) para capturar pesajes sin señal y sincronizar al recuperar conectividad.',
        'Protocolo documentado de sincronización y resolución de conflictos entre dispositivos con Node.js, TypeScript y Prisma ORM.',
      ],
      en: [
        'Persistent IndexedDB queue (PWA) to record harvest weights offline and sync once connectivity returns.',
        'Documented multi-device synchronization and conflict-resolution rules backed by Node.js, TypeScript, and Prisma ORM.',
      ],
    },
    gallery: [
      {
        image: '/assets/jirah/dashboard.jpg',
        width: 1911,
        height: 912,
        label: { es: 'Panel', en: 'Dashboard' },
        description: {
          es: 'Panel general de operaciones y resumen de jornadas de la finca.',
          en: 'Overview of farm operations and active workday summaries.',
        },
      },
      {
        image: '/assets/jirah/clasificacion.jpg',
        width: 1918,
        height: 922,
        label: { es: 'Clasificación', en: 'Grading' },
        description: {
          es: 'Módulo de clasificación y control de calidad de productos recolectados.',
          en: 'Product classification and harvest quality control module.',
        },
      },
      {
        image: '/assets/jirah/pesaje.jpg',
        width: 1917,
        height: 919,
        label: { es: 'Pesaje', en: 'Weighing' },
        description: {
          es: 'Registro de pesaje agrícola preparado para captura offline en campo.',
          en: 'Harvest weight recording built for offline field capture.',
        },
      },
      {
        image: '/assets/jirah/personal.jpg',
        width: 1919,
        height: 916,
        label: { es: 'Personal', en: 'Staff' },
        description: {
          es: 'Gestión de personal de campo y asignación de responsabilidades.',
          en: 'Field workforce management and role assignments.',
        },
      },
      {
        image: '/assets/jirah/catalogos.jpg',
        width: 1919,
        height: 915,
        label: { es: 'Catálogos', en: 'Catalogs' },
        description: {
          es: 'Administración centralizada de catálogos y entidades maestras del sistema.',
          en: 'Centralized administration of shared catalogs and master entities.',
        },
      },
      {
        image: '/assets/jirah/login.jpg',
        width: 498,
        height: 394,
        label: { es: 'Acceso', en: 'Auth' },
        description: {
          es: 'Pantalla de autenticación y control de acceso basado en credenciales.',
          en: 'Authentication and credential-based access control screen.',
        },
      },
    ],
    tags: ['TypeScript', 'Node.js', 'Next.js', 'Prisma ORM', 'PWA'],
  },
  pos: {
    displayTitle: {
      es: 'POS e inventario multisucursal',
      en: 'Multi-branch POS & Inventory',
    },
    category: {
      es: 'Backend transaccional · Concurrencia',
      en: 'Transactional Backend · Concurrency',
    },
    status: 'developing',
    repoUrl: 'https://github.com/arieleMM-dev/inventario-pos-multisucursal',
    short: {
      es: 'Sistema POS multisucursal diseñado para garantizar integridad transaccional (ACID) y control de stock ante ventas concurrentes.',
      en: 'Multi-branch POS system engineered for ACID transactional integrity and stock accuracy under concurrent checkouts.',
    },
    decision: {
      es: 'Integridad de inventario bajo ventas simultáneas',
      en: 'Inventory integrity under simultaneous checkouts',
    },
    outcome: {
      es: 'Plataforma de punto de venta e inventario orientada a comercios con múltiples sucursales. Coordina cajas simultáneas, separa permisos por local y asegura consistencia estricta entre cada venta registrada y su movimiento de stock en base de datos.',
      en: 'Point-of-sale and inventory platform designed for multi-branch retailers. It coordinates simultaneous checkouts, enforces branch-scoped permissions, and guarantees strict consistency between every recorded sale and its stock ledger movement.',
    },
    solutions: [
      {
        title: {
          es: 'Prevención de sobreventa con transacciones ACID',
          en: 'Overselling prevention with ACID transactions',
        },
        detail: {
          es: 'La venta y el descuento de existencias se ejecutan dentro de una única transacción en PostgreSQL, verificada con pruebas de concurrencia (20 pedidos simultáneos sobre 10 unidades → 10 ventas y 10 movimientos exactos).',
          en: 'Sale creation and stock deduction run inside a single PostgreSQL transaction, verified with concurrency tests (20 simultaneous orders against 10 units → exactly 10 sales and 10 stock movements).',
        },
      },
      {
        title: {
          es: 'Actualización en tiempo real entre cajas',
          en: 'Real-time synchronization across tills',
        },
        detail: {
          es: 'Integración planificada y en desarrollo con WebSockets y Redis sobre Node.js para propagar cambios de disponibilidad entre cajas de una misma sucursal sin recargas.',
          en: 'Active development using WebSockets and Redis on Node.js to propagate stock updates across branch checkouts without manual refreshes.',
        },
      },
      {
        title: {
          es: 'Control de acceso y aislamiento por sucursal (RBAC)',
          en: 'Branch-scoped access control (RBAC)',
        },
        detail: {
          es: 'Separación de permisos en servidor entre consulta de inventario de otros locales y permisos de venta o ajuste restringidos a la sucursal autorizada.',
          en: 'Server-side permission boundaries separating cross-branch stock read access from branch-restricted sales and inventory adjustments.',
        },
      },
    ],
    bullets: {
      es: [
        'Registro atómico de venta y movimiento de stock en una sola transacción ACID en PostgreSQL.',
        'Pruebas de concurrencia verificando 10 ventas aceptadas y 10 movimientos exactos frente a 20 solicitudes simultáneas.',
      ],
      en: [
        'Atomic sale and inventory ledger updates inside a single PostgreSQL ACID transaction.',
        'Concurrency tests verifying 10 accepted sales and 10 exact stock movements under 20 simultaneous requests.',
      ],
    },
    gallery: [],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'WebSockets', 'Next.js'],
  },
  security: {
    displayTitle: {
      es: 'Modelo de seguridad SEMMA',
      en: 'SEMMA Security Model',
    },
    category: {
      es: 'Seguridad de software · OWASP',
      en: 'Software Security · OWASP',
    },
    status: 'academic',
    repoUrl: 'https://github.com/arieleMM-dev/modelo-seguridad-semma/blob/main/evidencias/evaluacion.json',
    resourceLabel: {
      es: 'Ver evaluación en GitHub',
      en: 'View evaluation on GitHub',
    },
    short: {
      es: 'Herramienta en Python basada en metodología SEMMA que clasifica alertas de seguridad por microservicio y categoría OWASP.',
      en: 'Python analysis tool following the SEMMA methodology to classify security alerts by microservice and OWASP category.',
    },
    decision: {
      es: 'Priorización trazable de alertas por microservicio',
      en: 'Traceable alert triage across microservices',
    },
    outcome: {
      es: 'Proyecto de ingeniería de seguridad diseñado para agilizar la revisión de aplicaciones basadas en microservicios. Agrupa hallazgos por servicio y categoría OWASP, apunta al archivo de código exacto y genera reportes locales en HTML y JSON.',
      en: 'Software security engineering tool built to streamline reviews of microservice applications. It groups findings by service and OWASP category, links directly to the source file, and outputs local HTML and JSON reports.',
    },
    solutions: [
      {
        title: {
          es: 'Clasificación accionable por servicio y OWASP',
          en: 'Actionable triage by microservice and OWASP',
        },
        detail: {
          es: 'Pipeline en Python estructurado con la metodología SEMMA que correlaciona cada alerta con su microservicio, categoría OWASP y archivo responsable para reducir el tiempo de triaje.',
          en: 'Python pipeline structured with the SEMMA methodology mapping every alert to its microservice, OWASP category, and source file to cut triage time.',
        },
      },
      {
        title: {
          es: 'Evaluación cuantitativa y análisis de error',
          en: 'Quantitative validation and error analysis',
        },
        detail: {
          es: 'Se dividió el conjunto en entrenamiento (1.625), validación (352) y prueba final (352 ejemplos) para medir desempeño real e inspeccionar fallos por categoría.',
          en: 'Split the dataset into training (1,625), validation (352), and final test (352 examples) to measure real performance and audit per-category errors.',
        },
      },
      {
        title: {
          es: 'Reportes duales para auditoría y automatización',
          en: 'Dual reports for review and automation',
        },
        detail: {
          es: 'Generación local sin dependencias externas de `analisis.html` para inspección visual y `analisis.json` para integración con scripts o flujos automatizados.',
          en: 'Local generation of `analisis.html` for visual inspection and `analisis.json` for programmatic processing or automated pipelines.',
        },
      },
    ],
    bullets: {
      es: [
        'Validación con partición 1.625 / 352 / 352 y auditoría de errores por categoría OWASP en Python.',
        'Exportación dual local en HTML legible y JSON estructurado por microservicio y archivo.',
      ],
      en: [
        'Evaluated with a 1,625 / 352 / 352 split and per-category OWASP error auditing in Python.',
        'Local dual output in readable HTML and structured JSON linked by microservice and file.',
      ],
    },
    gallery: [],
    tags: ['Python', 'SEMMA', 'OWASP'],
  },
  terminal: {
    displayTitle: {
      es: 'MMaeTerm',
      en: 'MMaeTerm',
    },
    category: {
      es: 'Sistemas · Rust y Windows',
      en: 'Systems · Rust & Windows',
    },
    status: 'prototype',
    repoUrl: 'https://github.com/arieleMM-dev/MMaeTerm/blob/main/README.md',
    resourceLabel: {
      es: 'Leer documentación en GitHub',
      en: 'Read guide on GitHub',
    },
    short: {
      es: 'Emulador de terminal nativo para Windows en Rust que aísla sesiones de CMD y PowerShell mediante ConPTY.',
      en: 'Native Windows terminal emulator written in Rust isolating CMD and PowerShell sessions through ConPTY.',
    },
    decision: {
      es: 'Aislamiento real de sesiones y búfer por pestaña',
      en: 'True session and buffer isolation per tab',
    },
    outcome: {
      es: 'Aplicación de escritorio en Rust creada para desarrolladores que alternan múltiples consolas en Windows. Reúne CMD y PowerShell en una sola ventana manteniendo procesos activos, directorios de trabajo e historial estrictamente separados por pestaña.',
      en: 'Rust desktop application built for developers juggling multiple Windows shells. It hosts CMD and PowerShell inside one window while keeping active processes, working directories, and scrollback strictly isolated per tab.',
    },
    solutions: [
      {
        title: {
          es: 'Pseudo-consolas aisladas con Windows ConPTY',
          en: 'Isolated pseudo-consoles via Windows ConPTY',
        },
        detail: {
          es: 'Cada pestaña instancia su propio canal ConPTY desde Rust, preservando procesos en ejecución, directorio actual y salida sin interferencias entre shells.',
          en: 'Each tab spawns its own ConPTY channel in Rust, preserving running processes, working directory, and output streams without cross-shell interference.',
        },
      },
      {
        title: {
          es: 'Búsqueda e historial acotados a la pestaña activa',
          en: 'Tab-scoped search and history',
        },
        detail: {
          es: 'El índice de búsqueda inspecciona únicamente el historial de la sesión activa, permitiendo revisar logs de un servicio sin contaminar otras consolas.',
          en: 'Search operates strictly against the active tab history so developers can inspect service logs without noise from other open shells.',
        },
      },
      {
        title: {
          es: 'Base nativa preparada para WSL',
          en: 'Native architecture prepared for WSL',
        },
        detail: {
          es: 'Diseño en Rust de bajo consumo orientado a extender la compatibilidad hacia perfiles de Windows Subsystem for Linux (WSL).',
          en: 'Low-overhead Rust architecture actively being validated for Windows Subsystem for Linux (WSL) shell compatibility.',
        },
      },
    ],
    bullets: {
      es: [
        'Aislamiento de sesiones CMD y PowerShell en Rust usando la API nativa Windows ConPTY.',
        'Historial y búsqueda independientes por pestaña con pruebas activas de compatibilidad WSL.',
      ],
      en: [
        'Isolated CMD and PowerShell sessions in Rust built on the native Windows ConPTY API.',
        'Per-tab history and search with ongoing WSL compatibility validation.',
      ],
    },
    gallery: [],
    tags: ['Rust', 'Windows', 'ConPTY'],
  },
  helpdesk: {
    displayTitle: {
      es: 'Mesa de ayuda',
      en: 'Help Desk System',
    },
    category: {
      es: 'Arquitectura de software · SLAs',
      en: 'Software Architecture · SLAs',
    },
    status: 'concept',
    short: {
      es: 'Arquitectura de mesa de ayuda con máquina de estados, control de permisos y seguimiento independiente de SLAs.',
      en: 'Help desk backend architecture with state-machine workflows, role permissions, and dual SLA tracking.',
    },
    decision: {
      es: 'SLAs desacoplados y máquina de estados auditable',
      en: 'Decoupled SLAs and auditable state transitions',
    },
    outcome: {
      es: 'Diseño documentado de sistema de soporte técnico orientado a equipos con acuerdos de nivel de servicio (SLA). Modelado para ofrecer visibilidad compartida entre solicitantes y agentes, auditoría de cambios y alertas preventivas antes de vencimientos.',
      en: 'Documented support platform architecture built for SLA-driven teams. Designed to provide shared visibility between requesters and agents, full state audit trails, and proactive deadline alerts.',
    },
    solutions: [
      {
        title: {
          es: 'Relojes de SLA desacoplados (Respuesta vs. Resolución)',
          en: 'Decoupled SLA clocks (Response vs. Resolution)',
        },
        detail: {
          es: 'Al registrar la primera respuesta del agente se detiene el temporizador de respuesta, mientras el reloj de resolución continúa activo hasta el cierre verificado del ticket.',
          en: 'The first agent reply stops the response-time clock while the resolution timer keeps running until the ticket reaches verified closure.',
        },
      },
      {
        title: {
          es: 'Máquina de estados y permisos por rol',
          en: 'State machine and role-based transitions',
        },
        detail: {
          es: 'Definición explícita de transiciones válidas (Abierto → Respondido → Resuelto), qué rol puede ejecutar cada cambio y registro histórico de auditoría en PostgreSQL.',
          en: 'Explicit transition rules (Open → Answered → Resolved), role-based authorization per transition, and immutable audit history modeled for PostgreSQL.',
        },
      },
      {
        title: {
          es: 'Alertas preventivas y colas prioritarias',
          en: 'Proactive alerts and priority queues',
        },
        detail: {
          es: 'Arquitectura planteada sobre Node.js, PostgreSQL y Redis para detectar tickets próximos a vencer y priorizar la cola del equipo antes de incumplir el SLA.',
          en: 'Architecture designed on Node.js, PostgreSQL, and Redis to flag tickets approaching deadlines and surface at-risk work before SLA breaches occur.',
        },
      },
    ],
    bullets: {
      es: [
        'Dos relojes de SLA independientes: primera respuesta y resolución total hasta cierre.',
        'Máquina de estados con permisos por rol, historial auditable y alertas preventivas antes del vencimiento.',
      ],
      en: [
        'Two independent SLA timers: first response and total time to resolution.',
        'Role-gated state machine with auditable history and early breach alerts.',
      ],
    },
    gallery: [],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'Next.js'],
  },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;

export const projectOrder = ['security', 'terminal', 'jirah', 'helpdesk'] as const satisfies readonly ProjectId[];
export const inProgress = ['pos'] as const satisfies readonly ProjectId[];

export const slugs = {
  security: 'modelo-seguridad-semma',
  terminal: 'mmaeterm',
  jirah: 'sistema-jirah',
  helpdesk: 'mesa-de-ayuda',
  pos: 'inventario-pos',
} as const satisfies Record<ProjectId, string>;

export function projectPath(id: ProjectId, lang: Language = 'es') {
  return `${lang === 'es' ? '/proyectos' : '/en/projects'}/${slugs[id]}/`;
}
