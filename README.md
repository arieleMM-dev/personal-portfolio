# DevPortfolio — Ariel Morillo

Portafolio personal estático y bilingüe (`es` / `en`) de **Ariel Morillo (Desarrollador Backend)**, construido con **Astro 6**, **TypeScript**, **Three.js**, **GSAP**, **Lenis**, **Tailwind CSS 4** y **SCSS**.

URL de producción por defecto: https://arielmorillo-dev.vercel.app

## Características principales

- **Portada bilingüe estática (`/`, `/en/`)** y casos de estudio bilingües (`/proyectos/[slug]/`, `/en/projects/[slug]/`) con `hreflang`, JSON-LD (`Person` / `CreativeWork`), `robots.txt` y `sitemap.xml`.
- **Sistema de i18n centralizado** en `src/i18n/` (`config.ts`, `index.ts`, `locales/es.json`, `locales/en.json`), con tipado estricto de claves y lista blanca de HTML seguro.
- **Escena Hero 3D (Three.js)** con postprocesado HDR (`EffectComposer` + `UnrealBloomPass`), océano con reflejos (`Water`), paisaje urbano instanciado, partículas GPU y proyección de video sobre un cubo de 2.168 celdas.
- **Escultura interactiva de partículas en Canvas 2D** (8 formas de infraestructura backend) y **carrusel 3D orbital** de proyectos con vista alternativa de lista.
- **Galería 3D experimental (`/experiencias/`)** con transición View Transitions, umbral con puerta sobre el agua, sala con ciclo solar de 4 minutos y vista *fallback* accesible sin WebGL.
- **Imágenes Open Graph (`1200×630`) generadas en tiempo de build** con `sharp` (`/art/*.png`) y capas SVG procedurales (`/art/*.svg`).
- **Degradación progresiva y accesibilidad:** soporte de `prefers-reduced-motion`, `<noscript>`, navegación por teclado, BFCache y cabeceras HTTP de seguridad y caché en `vercel.json`.

## Stack técnico

- **Framework:** Astro 6 (`output: "static"`) + TypeScript (`astro/tsconfigs/strict`)
- **Estilos:** Tailwind CSS 4 (`@tailwindcss/vite`) + SCSS (`sass`)
- **Gráficos y movimiento:** Three.js, OGL (preloader), GSAP (`ScrollTrigger`), Lenis
- **Procesamiento de imágenes en build:** Sharp
- **Pruebas:** Node Test Runner nativo (`node --test`, Node.js `>= 22.12.0`)
- **Despliegue / CI:** Vercel (`vercel.json`) + GitHub Actions (`.github/workflows/ci.yml`)

## Requisitos y comandos

Requiere **Node.js >= 22.12.0** y `npm`.

```bash
# Instalar dependencias
npm ci

# Servidor de desarrollo
npm run dev

# Comprobación estricta de tipos TypeScript (.ts)
npm run typecheck

# Suite de pruebas unitarias
npm test

# Compilar sitio estático en dist/
npm run build

# Previsualizar build de producción localmente
npm run preview
```

### Variables de entorno

- `PUBLIC_SITE_URL` *(opcional)*: sobreescribe la URL base configurada en `src/data/site.ts` (`https://arielmorillo-dev.vercel.app`) para canónicos, `sitemap.xml`, `robots.txt` y metadatos Open Graph.
- `ASTRO_TELEMETRY_DISABLED=1` *(opcional)*: desactiva la telemetría de Astro en entornos CI o restringidos.

## Estructura del proyecto

```text
.
├── .github/workflows/ci.yml   # Pipeline CI (typecheck, test, build)
├── docs/                      # Documentación técnica de escenas 3D y galería
├── public/                    # Assets estáticos (fuentes, iconos SVG, media optimizada)
│   └── assets/
├── src/
│   ├── components/            # Componentes Astro (Layout, HomePage, secciones, ProjectPage)
│   ├── data/                  # Datos estructurados (proyectos, experiencia, tecnologías, galería)
│   ├── i18n/                  # Configuración i18n y archivos de locales (es.json, en.json)
│   ├── pages/                 # Rutas estáticas (/, /en/, /proyectos/*, /en/projects/*, /experiencias/*, /art/*)
│   ├── scripts/               # Lógica cliente, animaciones, preloader y escenas WebGL
│   └── styles/                # Estilos globales y por componente (Tailwind + SCSS)
├── tests/                     # Pruebas unitarias (*.test.mjs)
├── astro.config.mjs
├── tsconfig.json
└── vercel.json                # Cabeceras HTTP de seguridad y caché
```

## CV descargable (opcional)

El componente `src/components/CvLink.astro` muestra automáticamente el botón de descarga del CV cuando existe el archivo `public/cv-ariel-morillo.pdf`. Mientras no exista ese PDF, el botón permanece oculto sin errores.

## Documentación técnica adicional

- [docs/hero-environment.md](docs/hero-environment.md): arquitectura de la escena 3D del Hero, cámara, iluminación, ciudad y rendimiento.
- [docs/hero-video-projection.md](docs/hero-video-projection.md): proyección de video en el cubo instanciado, shaders GLSL, ondas y compresión FFmpeg.
- [docs/gallery-experience.md](docs/gallery-experience.md): invitación de tinta SVG, transición líquida, sala 3D, lago y ciclo solar de 4 minutos.

## Licencia

Distribuido bajo licencia [MIT](LICENSE). Las atribuciones de fuentes, iconos y texturas de terceros se encuentran en `public/assets/*/LICENSE.txt`, `OFL.txt` y `ATTRIBUTION.md`.
