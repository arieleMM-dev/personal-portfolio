---
name: selector-de-skills
description: Selecciona skills disponibles para iniciar proyectos o elegir workflows de diseño, reconstrucción 3D, arquitectura, depuración, seguridad y ahorro de tokens. Usar al pedir elegir/configurar skills o reducir consumo de contexto. Distingue skills de herramientas; no instala ni ejecuta las opciones recomendadas.
---

# Selector de skills para Codex

Esta skill organiza la **selección** de capacidades, no sustituye a las skills originales.

## Procedimiento
1. Identifica la tarea concreta, el resultado esperado, el tipo de producto (landing, SaaS, ERP, API, etc.) y si se trata de creación, revisión, depuración o auditoría.
2. Localiza con búsqueda la sección pertinente de [catalogo.md](references/catalogo.md) y lee solo esa sección. Para ahorro de tokens, usa la sección D y el apartado aplicable de [ahorro-tokens.md](references/ahorro-tokens.md); no leas ambas referencias completas por defecto.
   Para reconstruir un objeto de una imagen en Three.js, consulta solo [img2threejs.md](references/img2threejs.md) antes de elegir esa opción; no cargues su pipeline para tareas de UI o imágenes 2D.
   Para vulnerabilidades OWASP Top 10, consulta B.1 de `catalogo.md`: distingue la edición del estándar de la implementada por cada skill y revisa solo el código dentro del alcance solicitado.
   Para APIs web, CSS, accesibilidad o compatibilidad de navegadores, consulta A.1 de `catalogo.md` sobre `modern-web-guidance`; no confundir orientación técnica con elección de identidad visual.
   Para pulir componentes o movimiento, consulta A.2 de `catalogo.md` sobre Emil Kowalski; elige la skill más específica de la colección y conserva su alcance.
3. Determina qué skills están realmente instaladas. Prioriza las skills anunciadas por Codex y las carpetas locales o de usuario con `SKILL.md` auténtico. Nunca infieras instalación solo porque exista un enlace en el catálogo.
4. Elige una skill principal apropiada, con un máximo de dos complementarias cuando tengan funciones claramente distintas. Puede haber tareas que no necesiten ninguna. Cuenta también el coste de cargar instrucciones: una petición breve no necesita una skill adicional solo para contestar brevemente.
5. Si la skill elegida está instalada, lee su `SKILL.md` original y recursos necesarios. Respeta instrucciones de mayor prioridad y los límites del proyecto.
6. Si no está instalada, explica brevemente que no puede invocarse todavía. Ofrece un enlace oficial y una opción de instalación que el usuario puede autorizar, pero NO descargues, instales o ejecutes por iniciativa propia.
7. Si una herramienta es plugin, hook, CLI, harness o dependiente de Claude Code, NO la presentes como skill Codex lista para usar; verifica compatibilidad, instalación y permisos.
8. Si aparece conflicto entre skills, favorece la tarea explícita del usuario, la menor superficie de cambio, los procedimientos verificables y los controles de seguridad.
9. Evita convertir revisiones focalizadas en auditorías completas. Reserva las auditorías profundas para solicitudes explícitas.
10. Informa únicamente de las skills realmente utilizadas. No atribuyas sus recomendaciones a una ejecución que no ocurrió.

## Selección para ahorro de tokens
- Identifica el origen del gasto: respuesta extensa, lectura repetida, salida de comandos o reintentos. Usa primero búsquedas y lecturas acotadas sin dependencias adicionales.
- `caveman`: candidato para respuestas extensas cuando se busca concisión; no comprime entrada ni razonamiento. Conserva idioma, precisión y entregables completos. Consultar su estado no significa activarlo.
- `graphify`: candidato para relaciones y consultas repetidas con índice vigente. Sin índice y con una sola búsqueda, prefiere `rg`; si se solicita construirlo, respeta el alcance y considera primero código local sin extracción semántica.
- RTK: candidato cuando domina la salida de terminal. Verifica binario, integración y errores recuperables; no lo clasifiques como skill.
- GitNexus: alternativa a Graphify para navegación e impacto de cambios en código. Revisa licencia y dependencias antes de recomendarlo en un proyecto comercial. No cargues ambos índices por defecto.
- Si no hay mediciones, presenta el ahorro como hipótesis. Una comparación debe incluir preparación, actualizaciones y calidad del resultado; no inventes porcentajes.

## Tabla rápida de decisión
- Sitios de marketing / landing / portafolios: UI UX Pro Max o Taste Skill; Hallmark como alternativa.
- Interfaces de producto / SaaS / ERP: Interface Design; UI UX Pro Max como complemento.
- Pulido de interacción: `emil-design-eng` de Emil Kowalski; para construir movimiento, `animate`; para evaluarlo, `review-animations`; para problemas de fluidez, `animation-performance`. Elegir una, no todas; ver A.2 para variantes móviles y recursos. Usar como complemento de diseño solo si aporta un trabajo distinto, sin imponer nuevas dependencias o rehacer la identidad visual.
- HTML/CSS/JS y APIs de navegador: `modern-web-guidance` como principal para una duda técnica o complemento de diseño si aporta guías distintas. Consultar por capacidad y recuperar solo material pertinente; respetar navegadores objetivo. Requiere CLI/recursos y permisos; la compatibilidad Codex está documentada por el autor, no probada aquí.
- Diagramas / flujos / ERD: Archify.
- Imagen de objeto → modelo procedural Three.js: img2threejs; requiere recursos y scripts del repositorio completo, visión y revisión de renders. Codex está documentado; Windows nativo no está soportado por su instalador actual. No es un optimizador general de tokens.
- Presentaciones HTML: Frontend Slides.
- Sitio de referencia cuya recreación está autorizada: Website Cloner.
- Depuración: Bug Hunter compatible con Codex.
- Vulnerabilidades web Top 10:2025: `owasp-top-10` de Microsoft HVE Core como referencia principal si es accesible; ver B.1. HVE soporta Copilot, y la skill es una base de conocimiento no invocable directamente en ese host; no asumir instalación o invocación equivalente en Codex ni activar su orquestador. Alternativas: `code-review-security` / `web-security-review` del OWASP Playbook (2021). Para API, distinguir `api-security-review` (API Top 10:2023).
- Auditoría completa solicitada: Cloudflare Security Audit u otra auditoría especializada instalada.
- Seguridad de la terminal del agente: CC Safety Net / Agent Guard requieren instalación separada y verificación real.
- Ahorro de tokens: Caveman (salida), Graphify O GitNexus (contexto), RTK (comandos); ver criterios anteriores y referencia específica. Ninguno es obligatorio.

## Salida esperada al seleccionar
- Tarea identificada.
- Skill principal y, si procede, complementaria.
- Estado de disponibilidad (instalada/verificable, ausente, incompatibilidad no resuelta).
- Riesgos o dependencias, solo si aplican.
- Siguiente acción concreta. No uses una checklist extensa para trabajos triviales.
