# Instalación voluntaria de skills externas para Codex

Los ejemplos iniciales de diseño/seguridad proceden de la revisión del 2026-10-25. La sección de ahorro de tokens y el CLI de skills se contrastaron documentalmente el 2026-11-10; img2threejs se añadió el 2026-11-17, OWASP Top 10 / Microsoft HVE Core se contrastaron el 2026-11-18, Modern Web Guidance el 2026-11-22 y Emil Kowalski el 2026-11-24. **No se ejecutó ningún instalador** ni se comprobó el funcionamiento de herramientas externas en esta máquina.

## Primero: comprobar herramientas
- Revisa versiones y dependencias en sus fuentes: el [CLI de skills](https://github.com/vercel-labs/skills) declara Node.js 22.20+ en la revisión actual; otros paquetes tienen requisitos distintos.
- Ejecuta `codex --version` y verifica que tu versión admita Agent Skills.
- `npx skills --help` también puede descargar y ejecutar código si el CLI no está disponible. Requiere la misma revisión y autorización que una instalación; no es una comprobación local inocua.

## Ahorro de tokens: elegir antes de instalar

Lee [criterios y fuentes](.agents/skills/selector-de-skills/references/ahorro-tokens.md). Los siguientes bloques son opciones independientes, **no un script para ejecutar completo**. Revisa y fija una versión o revisión adecuada antes de instalarlos; no uses actualizaciones automáticas por ahorrar tokens.

### Caveman: solo la skill de respuestas

El [README del autor](https://github.com/JuliusBrussee/caveman) separa la skill del proxy. Para este objetivo basta evaluar la primera; no se requiere proxy, cuenta, cambio de proveedor ni credenciales.

```powershell
# Solo tras revisión y autorización; alcance del proyecto, una skill y Codex.
npx skills add JuliusBrussee/caveman --skill caveman -a codex
```

Después de comprobar su detección, invoca `$caveman` en Codex. Para volver al estilo normal, escribe `stop caveman`. Esta plantilla no lo activa automáticamente ni exige ese estilo para documentación.

### Graphify: CLI y skill, instaladas por separado

El [repositorio oficial](https://github.com/Graphify-Labs/graphify) usa el paquete PyPI **`graphifyy`**, con doble `y`, y Python 3.10+. No lo confundas con paquetes de nombre parecido. Si ya tienes `uv` revisado y disponible:

```powershell
# Solo tras revisión y autorización; instala la herramienta en un entorno aislado.
uv tool install graphifyy
# Registra su skill para Codex en el proyecto actual.
graphify install --project --platform codex
```

Verifica versión, archivos escritos y detección. La instalación de la herramienta y la de la skill son pasos diferentes. No añadas hooks ni servicios por defecto.

Solo en un repositorio de código donde construir el índice sea pertinente y esté dentro del alcance autorizado:

```powershell
# Construye un índice local de código; excluye documentos e imágenes del pase semántico.
graphify extract . --code-only
# Sustituye AuthModule por un símbolo real; respuesta limitada para esta consulta.
graphify query "AuthModule" --budget 1000
```

Los comandos siguen la [referencia del CLI](https://docs.graphify.com/open-source/configuration/cli). No indexar esta plantilla de Markdown como ensayo de ahorro. Un corpus mixto sin `--code-only` puede usar modelos y enviar contenido al proveedor configurado.

### RTK: herramienta opcional para salidas de comandos

El [autor](https://github.com/rtk-ai/rtk) documenta instalación nativa de Windows. No requiere instalar una skill llamada RTK.

```powershell
# Solo tras revisión y autorización, para Windows.
winget install rtk-ai.rtk
# Comprobar el binario instalado.
rtk --version
rtk gain
```

Evalúa primero un comando soportado de forma explícita. Para integración automática, consulta la [guía del agente](https://github.com/rtk-ai/rtk/blob/develop/docs/guide/getting-started/supported-agents.md): `rtk init --codex` modifica instrucciones e integración del proyecto. Revisa los cambios antes de aceptarlos; no lo ejecutes como mera verificación. El soporte de Codex CLI no demuestra que todos los hosts o comandos PowerShell se intercepten.

### GitNexus: alternativa, sujeta a licencia

Consulta [documentación](https://github.com/abhigyanpatwari/GitNexus/blob/main/gitnexus/README.md) y [licencia](https://github.com/abhigyanpatwari/GitNexus/blob/main/LICENSE) antes de elegirlo. La revisión actual muestra PolyForm Noncommercial; no asumir autorización para uso comercial.

No se propone un instalador predeterminado: `analyze` también puede escribir instrucciones, skills y hooks; `setup` configura editores. Si eliges esta alternativa y su licencia permite tu uso, revisa `analyze --index-only` para separar indexación de integración. No ejecutarlo junto con Graphify por rutina.

## Inicio recomendable: solo las necesarias

Ejemplos heredados de diseño/seguridad; volver a verificar cada fuente antes de usarlos.

```powershell
# Catálogo/referencia. El CLI de skills permite seleccionar por agente y proyecto.
npx skills add Dammyjay93/interface-design --skill interface-design -a codex
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -a codex
npx skills add tt-a1i/archify --skill archify -a codex
npx skills add cloudflare/security-audit-skill --skill security-audit -a codex

# Alternativas opcionales para tareas específicas
npx skills add Nutlope/hallmark -a codex
npx skills add oso95/scroll-world -a codex
npx skills add zarazhangrui/frontend-slides --skill frontend-slides -a codex
```

Instala solo la selección que necesites, no todo este bloque a ciegas. Para instalaciones personales que quieres reutilizar en otros repositorios, añade `-g` a los comandos aplicables después de revisarlos.

## img2three.js: reconstrucción procedural 3D

Consulta la [referencia local](.agents/skills/selector-de-skills/references/img2threejs.md) y la [instalación oficial](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md). El nombre de skill y paquete es **`img2threejs`**, sin punto. Necesita Node.js 18+, Git y Python 3.10+; la vista 3D requiere además el entorno Three.js del proyecto y una forma de capturar e inspeccionar renders.

**Windows nativo no está soportado por el instalador revisado.** No ejecutar este ejemplo en PowerShell como si fuera compatible. En WSL habría que comprobar el entorno Linux y sus herramientas; no se ha probado aquí.

Ejemplo publicado, limitado a Codex, **solo para macOS/Linux tras revisión y autorización**:

```bash
npx --yes img2threejs@latest install --host codex --dry-run
```

`--dry-run` previsualiza la instalación de la skill; `npx` todavía puede descargar y ejecutar el CLI y usar su caché. Antes de instalar de verdad, revisa y fija la versión del paquete y la revisión de la skill: el instalador admite `--ref` con etiqueta o SHA completo. La versión del CLI y la de `SKILL.md` son independientes. No se ha verificado una publicación concreta de npm ejecutándola.

El instalador utiliza un checkout compartido del repositorio y enlaces en las carpetas de los agentes. Sin `--host codex` intenta incluir todos los hosts detectados; no usar ese alcance por rutina. Copiar únicamente `SKILL.md` pierde scripts y referencias necesarios.

El harness `img2` y sus plugins son instalaciones separadas: no hacen falta para el perfil genérico. Revisa cambios de configuración, proveedores y dependencias si un perfil especializado los requiere; no instalar toda la colección. Después, verifica resolución de la skill y realiza una reconstrucción acotada con comparación visual: `doctor` no demuestra fidelidad ni ahorro de tokens.

## Modern Web Guidance: Google Chrome

Nombre correcto: **`modern-web-guidance`**, del repositorio [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance). Consulta [catálogo A.1](.agents/skills/selector-de-skills/references/catalogo.md#a1-modern-web-guidance--google-chrome) y la [instalación oficial](https://developer.chrome.com/docs/modern-web-guidance/get-started). El manifiesto revisado requiere Node.js 22+.

Opción selectiva para el proyecto y Codex, **solo tras revisar y autorizar el CLI de skills y la skill**:

```powershell
npx.cmd skills add GoogleChrome/modern-web-guidance --skill modern-web-guidance -a codex
```

La documentación oficial también ofrece plugin Codex e instalador propio `modern-web-guidance install`. Elegir una sola ruta, verificar sus opciones en la versión real y revisar si habilita actualizaciones automáticas; el instalador propio las anuncia. No instalar packs adicionales, modificar preferencias de navegador ni habilitar origin trials o funciones volátiles por rutina.

Instalar la skill no evita que su procedimiento use el CLI `modern-web-guidance` mediante `npx`; esas ejecuciones también pueden descargar código y requieren autorización. Su búsqueda puede funcionar localmente con el paquete disponible, pero el README declara telemetría de consultas e IDs de guías y documenta `DISABLE_TELEMETRY=1` para excluirse; no cambiar perfiles personales sin una decisión explícita.

Después, comprobar detección, recursos y una consulta acotada, seguida de recuperación por el ID real. No inventar IDs ni considerar `legacy-scan` una prueba exhaustiva. Copiar solo `SKILL.md` no garantiza un CLI operativo; preservar procedencia, versiones y atribuciones de las guías. No se ha ejecutado ninguna de estas operaciones aquí.

## Emil Kowalski: selección por tarea

Fuente oficial: [emilkowalski/skills](https://github.com/emilkowalski/skills). La [guía del autor](https://aiforui.dev/skills/emil-design-eng) presenta `emil-design-eng` como entrada general; preferir una especialidad si la tarea es crear, revisar u optimizar movimiento. Ver [catálogo A.2](.agents/skills/selector-de-skills/references/catalogo.md#a2-emil-kowalski--guía-y-colección-de-diseño).

Ejemplo limitado a una skill, al proyecto y a Codex, **solo tras revisión y autorización**:

```powershell
npx.cmd skills add emilkowalski/skills --skill emil-design-eng -a codex
```

Para otra tarea, seleccionar el nombre real pertinente; no ejecutar instalaciones sucesivas de toda la colección. Revisar las versiones del CLI y de la fuente antes de instalar: `npx` puede descargar y ejecutar código, incluso al consultar ayuda. El contenido de la colección es Markdown, pero las bibliotecas sugeridas y los medios de renderizado tienen sus propios requisitos.

Conservar recursos asociados: `animate` requiere su `RECIPES.md`; `review-animations` remite a `STANDARDS.md`, y algunos flujos consultan skills hermanas. Comprobar enlaces, detección y metadatos en el host; una copia aislada de `SKILL.md` no garantiza que todo el flujo esté disponible. La licencia del repositorio es MIT; conservar el aviso si se redistribuye contenido.

Después de instalar, probar únicamente una tarea acotada y verificar el comportamiento visual, teclado, movimiento reducido y dispositivos pertinentes. No afirmar validación de fluidez o accesibilidad solo por leer una checklist. Esta ampliación documental no ejecutó instalación, revisión visual ni pruebas de la colección.

## UI UX Pro Max: CLI propia documentada

```powershell
npm install -g ui-ux-pro-max-cli
uipro init --ai codex
```

Revisa antes el código del CLI y sus dependencias; no instales el paquete ni ejecutes sus scripts desde un agente sin aprobación.

## Controles de seguridad del agente (instalación separada)

```powershell
# Ejemplo: consultar primero los comandos del CLI de CC Safety Net
npx -y cc-safety-net@latest --help
npx -y cc-safety-net@latest doctor
# Solo con autorización y después de revisar: instalar integración Codex según la ayuda del CLI.
```

`Agent Guard` advierte que Windows no está soportado actualmente; no lo uses allí como guardia efectiva sin confirmación nueva.

## Herramientas que requieren revisión específica
- **VBSEC**: https://github.com/tanviet12/vbsec (instalador con variante Codex).
- **Website Cloner**: https://github.com/luongnv89/skills/tree/main/skills/website-cloner (orquestador con skills hermanas y pasos de Git).
- **Trail of Bits**: https://github.com/trailofbits/skills (marketplace para Codex; instalar solo plugins concretos).
- **Microsoft HVE Core — `owasp-top-10`**: [skill 2025](https://github.com/microsoft/hve-core/blob/main/.github/skills/security/owasp-top-10/SKILL.md), [instalación oficial](https://github.com/microsoft/hve-core/blob/main/docs/getting-started/install.md). Colección para Copilot; no asumir compatibilidad nativa Codex ni instalarla completa para consultar una sola base de conocimiento.
- **OWASP Top 10 / Playbook**: [repositorio](https://github.com/OWASP/secure-agent-playbook); elegir `code-review-security` para código o `web-security-review` para aplicaciones web. Las versiones consultadas usan Top 10:2021; ver [catálogo B.1](.agents/skills/selector-de-skills/references/catalogo.md#b1-owasp-top-10-para-vulnerabilidades) para la referencia 2025 y las diferencias.
- **Ghost Security**: https://github.com/ghostsecurity/skills (marketplace enfocado en Claude Code).
- **Claude Cybersecurity**: https://github.com/AgriciDaniel/claude-cybersecurity (orientado a Claude Code).
- **Defending Code**: https://github.com/anthropics/defending-code-reference-harness (harness de referencia sin mantenimiento, no aconsejable como instalación general).
- **Bug Hunter**: https://github.com/codexstar69/bug-hunter (revisar instrucciones de su instalador específico de Codex).

### OWASP: disponibilidad y recursos

**HVE Core, opción identificada por el usuario:** la skill está en `.github/skills/security/owasp-top-10/` y necesita su carpeta `references/`. Su guía actual soporta solo el entorno Copilot. Los comandos `copilot plugin ...`, su extensión y su instalador de repositorio no constituyen instaladores de Codex; el instalador de repositorio copia el conjunto completo de componentes, no solo esta skill. No ejecutarlo para una selección focalizada.

Si se quiere adaptar esa base de conocimiento a Codex, revisar y autorizar por separado procedencia, revisión, archivos a copiar y metadatos compatibles; conservar las referencias y licencia CC-BY-SA-4.0. Comprobar detección y lectura selectiva sin afirmar que el agente `security-reviewer` funciona en ese host. No se ha realizado esa adaptación ni instalado el componente.

**OWASP Playbook, alternativa:** su guía prioriza plugins Claude Code y también permite seguir procedimientos con otros agentes. No presentar sus comandos `/plugin` como instaladores de Codex. Revisar `plugins/code-security-skills/skills/`, `plays/` y `templates/`, conservando las rutas necesarias; su contenido revisado sigue en 2021, a diferencia de HVE.

La metodología de B.1 puede orientar una revisión sin descargar herramientas. Detección de una skill, lectura de sus recursos, cobertura de la edición elegida y funcionamiento de la orquestación son comprobaciones distintas. Escáneres o pruebas activas requieren su propio alcance y autorización.

## Verificación posterior

Con el CLI de skills ya revisado y autorizado (estos comandos pueden invocar `npx`):

```powershell
npx skills list
npx skills list -g
npx skills check
```

Comprueba la detección en el selector de skills de Codex (`/skills` en CLI/extensión). Para herramientas, comprueba también versión, una operación acotada y los archivos/configuración modificados. Tener una carpeta o ejecutar un instalador no demuestra funcionamiento ni ahorro. `skills check` consulta actualizaciones; no mide tokens ni demuestra compatibilidad.

## Cómo iniciar un proyecto nuevo

> Lee AGENTS.md. Usa la skill selector-de-skills para identificar qué skills están instaladas y cuáles resultan pertinentes para el producto. No instales nada. Antes de programar, define requisitos, límites del dominio, arquitectura inicial, módulos y criterios de aceptación. Recomienda un MVP y empieza por la primera tarea aprobada.

## Principio de control
NO instalar todas las skills por defecto. Evitar duplicación y confiar solo en verificaciones que realmente se ejecutaron. Los scripts de terceros requieren autorización y revisión previa.
