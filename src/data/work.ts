export type Language = 'es' | 'en';
export type LocalizedText = Record<Language, string>;
export interface GalleryItem { image: string; width: number; height: number; description: LocalizedText }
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
  bullets: Record<Language, string[]>;
  gallery: GalleryItem[];
  tags: string[];
}

export const projects = {
  "jirah": {
    "decision": { "es": "¿Qué puede esperar a que vuelva la señal?", "en": "What can wait for a connection?" },
    "status": "validation",
    "repoUrl": "https://github.com/arieleMM-dev/sistema-jirah/blob/main/docs/OPERACION_OFFLINE_Y_CONFLICTOS.md",
    "resourceLabel": { "es": "Cómo funciona sin conexión", "en": "How offline capture works" },
    "image": "/assets/jirah/dashboard.jpg",
    "category": {
      "es": "Software agrícola",
      "en": "Farm management"
    },
    "short": {
      "es": "Sistema para registrar, clasificar y revisar la cosecha de la finca Jirah, incluso cuando el equipo de campo trabaja sin conexión.",
      "en": "A harvest management system for Jirah farm, with offline weighing and grading for field teams."
    },
    "outcome": {
      "es": "En la finca Jirah, en Pedro Vicente Maldonado, Ecuador, el equipo registra el peso y la calidad de cada recolección. El sistema reúne esos datos en una sola jornada de trabajo. Si se pierde la señal, el personal puede seguir registrando la cosecha y sincronizarla antes de la aprobación final.",
      "en": "At Jirah farm in Pedro Vicente Maldonado, Ecuador, the field team records the weight and quality of each harvest. The system brings these records together by workday. When the signal drops, the team can keep working and sync the records before final approval."
    },
    "bullets": {
      "es": [
        "Guardé los pesajes en IndexedDB. Aunque se cierre el navegador, siguen en la cola hasta que se puedan enviar.",
        "Documenté qué hacer si dos dispositivos registran cambios que entran en conflicto."
      ],
      "en": [
        "I used IndexedDB to keep pending weights on the device, even after the browser closes.",
        "I documented how to handle conflicting changes during sync."
      ]
    },
    "gallery": [
      {
        "image": "/assets/jirah/dashboard.jpg",
        "width": 1911, "height": 912,
        "description": {
          "es": "Panel de operaciones de la finca.",
          "en": "Overview of farm operations."
        }
      },
      {
        "image": "/assets/jirah/clasificacion.jpg",
        "width": 1918, "height": 922,
        "description": {
          "es": "Módulo de clasificación y control de calidad de productos.",
          "en": "Product classification and quality control."
        }
      },
      {
        "image": "/assets/jirah/pesaje.jpg",
        "width": 1917, "height": 919,
        "description": {
          "es": "Registro y control de pesaje de recolección agrícola.",
          "en": "Harvest weight recording."
        }
      },
      {
        "image": "/assets/jirah/personal.jpg",
        "width": 1919, "height": 916,
        "description": {
          "es": "Gestión de recursos humanos y personal de campo.",
          "en": "Workforce management."
        }
      },
      {
        "image": "/assets/jirah/catalogos.jpg",
        "width": 1919, "height": 915,
        "description": {
          "es": "Gestión centralizada de catálogos y entidades del sistema.",
          "en": "Shared system catalogs."
        }
      },
      {
        "image": "/assets/jirah/login.jpg",
        "width": 498, "height": 394,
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
      "es": "Sistema Jirah",
      "en": "Jirah system"
    }
  },
  "pos": {
    "decision": { "es": "Diez unidades frente a veinte ventas", "en": "Ten items, twenty sales" },
    "status": "developing",
    "repoUrl": "https://github.com/arieleMM-dev/inventario-pos-multisucursal",
    "category": {
      "es": "Comercio y operaciones",
      "en": "Retail operations"
    },
    "short": {
      "es": "Sistema de punto de venta en desarrollo que coordina las ventas de varias cajas y las existencias de cada sucursal.",
      "en": "A point-of-sale system in development that coordinates multiple checkouts and tracks inventory by branch."
    },
    "outcome": {
      "es": "El sistema está pensado para comercios con varias sucursales. Cada caja consulta las existencias de su local y cada venta genera el movimiento de inventario correspondiente. El desarrollo actual se centra en evitar que dos cajas vendan la misma unidad cuando procesan pedidos simultáneos.",
      "en": "Designed for retailers with multiple locations, the system lets each checkout see its branch’s stock and records an inventory movement with every sale. The current development work focuses on preventing two tills from selling the same unit at the same time."
    },
    "bullets": {
      "es": [
        "En PostgreSQL guardo la venta y el cambio de inventario en una sola transacción.",
        "Verifiqué que las diez ventas aceptadas generaran exactamente diez movimientos de inventario."
      ],
      "en": [
        "I save the sale and the stock change in a single PostgreSQL transaction.",
        "I checked that the ten accepted sales produced exactly ten stock movements."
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
      "es": "POS e inventario multisucursal",
      "en": "Multi-branch POS and inventory"
    }
  },
  "security": {
    "decision": { "es": "¿Qué archivo reviso primero?", "en": "Which file should I open first?" },
    "displayTitle": {
      "es": "Modelo de seguridad SEMMA",
      "en": "SEMMA security model"
    },
    "status": "academic",
    "repoUrl": "https://github.com/arieleMM-dev/modelo-seguridad-semma/blob/main/evidencias/evaluacion.json",
    "resourceLabel": { "es": "Ver evaluación en GitHub", "en": "View evaluation on GitHub" },
    "category": {
      "es": "Análisis de software",
      "en": "Software analysis"
    },
    "short": {
      "es": "Herramienta académica que organiza las alertas de seguridad de una aplicación por microservicio y las vincula con el código que hay que revisar.",
      "en": "An academic tool that groups security alerts by microservice and links them to the code that needs review."
    },
    "outcome": {
      "es": "El modelo de seguridad SEMMA ayuda a los equipos de desarrollo a revisar aplicaciones divididas en microservicios. Su informe reúne las alertas por servicio y categoría OWASP, identifica el archivo relacionado y permite consultar los resultados sin salir del entorno local.",
      "en": "The SEMMA security model helps developers review applications built from microservices. Its report groups alerts by service and OWASP category, identifies the relevant file and lets the team inspect results in their local environment."
    },
    "bullets": {
      "es": [
        "Reservé 352 ejemplos para la prueba final. Revisé los errores por categoría para ver dónde fallaba el modelo.",
        "Compruebo cada alerta en el informe HTML y exporto los resultados en JSON."
      ],
      "en": [
        "I set aside 352 examples for the final test and checked the errors by category.",
        "I review each alert in the HTML report and export the results as JSON."
      ]
    },
    "gallery": [],
    "tags": [
      "Python",
      "SEMMA",
      "OWASP"
    ]
  },
  "terminal": {
    "decision": { "es": "Una sesión por pestaña", "en": "One session per tab" },
    "displayTitle": {
      "es": "MMaeTerm",
      "en": "MMaeTerm"
    },
    "status": "prototype",
    "repoUrl": "https://github.com/arieleMM-dev/MMaeTerm/blob/main/README.md",
    "resourceLabel": { "es": "Leer la guía de MMaeTerm", "en": "Read the MMaeTerm guide" },
    "category": {
      "es": "Aplicación de escritorio",
      "en": "Desktop application"
    },
    "short": {
      "es": "Terminal para Windows que reúne CMD y PowerShell en una misma ventana y conserva el historial de cada sesión.",
      "en": "A Windows terminal that brings CMD and PowerShell into one window and keeps each session’s history separate."
    },
    "outcome": {
      "es": "MMaeTerm está pensada para quienes trabajan con varias consolas a la vez. Cada pestaña conserva su directorio, los comandos ejecutados y sus resultados. Así se puede dejar un proceso en marcha, consultar otra consola y volver al punto exacto donde se estaba trabajando.",
      "en": "MMaeTerm is a Windows terminal for people who switch between shells throughout the day. Each tab keeps its working directory, commands and output. Developers can leave a process running, check a second shell and return to the first without losing their place."
    },
    "bullets": {
      "es": [
        "Usé ConPTY para separar el historial de cada consola. La búsqueda solo recorre la pestaña activa.",
        "Sigo probando la compatibilidad con WSL."
      ],
      "en": [
        "I used ConPTY to keep the sessions separate. Search only reads the active tab.",
        "I’m still testing WSL support."
      ]
    },
    "gallery": [],
    "tags": [
      "Rust",
      "Windows",
      "ConPTY"
    ]
  },
  "helpdesk": {
    "decision": { "es": "Una respuesta y una solución llevan tiempos distintos", "en": "A reply and a resolution take different amounts of time" },
    "status": "concept",
    "category": {
      "es": "Diseño de sistemas",
      "en": "System design"
    },
    "short": {
      "es": "Propuesta de mesa de ayuda para asignar solicitudes de soporte y dar seguimiento a los tiempos de respuesta y resolución.",
      "en": "A help desk concept for assigning support requests and tracking response and resolution times."
    },
    "outcome": {
      "es": "La mesa de ayuda propone un espacio común para quienes solicitan soporte y quienes atienden los casos. Cada ticket muestra quién está a cargo, qué ha cambiado y cuánto tiempo queda para responder o resolver la solicitud. El equipo puede detectar qué casos necesitan atención antes de que venza el plazo.",
      "en": "This help desk concept gives customers and support staff a shared view of each request. A ticket shows who is responsible, what has changed and how much time remains to respond or resolve the issue. The team can spot cases that need attention before a deadline passes."
    },
    "bullets": {
      "es": [
        "Al responder, se detiene el primer reloj. El segundo sigue hasta que el equipo resuelve el caso.",
        "Definí quién puede cambiar el estado y cuándo avisar al equipo si se acerca el plazo."
      ],
      "en": [
        "A reply stops the first clock. The second keeps running until the issue is resolved.",
        "I defined who can change each status and when to alert the team as a deadline approaches."
      ]
    },
    "gallery": [],
    "tags": [
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Next.js"
    ],
    "displayTitle": {
      "es": "Mesa de ayuda",
      "en": "Help desk"
    }
  }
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
