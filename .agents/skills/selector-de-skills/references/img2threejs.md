# img2three.js (`img2threejs`): imagen a modelo procedural Three.js

Revisión documental: **2026-11-17**. Referencia externa, no instalada ni probada en esta máquina. Leer este archivo solo para evaluar reconstrucción 3D; no cargar el pipeline completo en tareas generales.

## Identidad y procedencia

El [repositorio oficial](https://github.com/img2threejs/img2threejs) es `img2threejs/img2threejs`; el identificador de skill y paquete npm es **`img2threejs`**. Evitar confundirlo con copias, demos o proyectos de nombre parecido. La [skill auténtica](https://github.com/img2threejs/img2threejs/blob/main/SKILL.md) declara versión **2.0.1** y el [manifiesto del CLI](https://github.com/img2threejs/img2threejs/blob/main/package.json) **0.2.0** en el código consultado: son componentes con versiones distintas, no una comprobación de lo publicado en npm. Licencia del repositorio: [Apache-2.0](https://github.com/img2threejs/img2threejs/blob/main/LICENSE).

## Cuándo elegirla

- Se dispone de una imagen de un objeto y se desea reconstruirlo mediante geometría procedural en Three.js, con código editable y revisión visual por etapas.
- Se necesita analizar viabilidad, proporciones, componentes, materiales o una especificación antes de implementar. El modo de análisis puede ser suficiente.
- Para personajes o dominios específicos, comprobar el perfil y los plugins necesarios antes de prometer rigging, animación o formatos de salida.

No elegirla para diseñar una interfaz convencional, crear una ilustración 2D o importar una malla existente sin reconstrucción. No es fotogrametría ni garantiza recuperar geometría exacta o caras ocultas desde una sola imagen. La reconstrucción procedural y los posibles destinos de exportación son decisiones distintas; no asumir que genera cualquier formato por defecto.

## Requisitos y compatibilidad

La [guía de instalación](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md) documenta Codex, Claude Code, OpenCode y Hermes; exige **Node.js 18+, Git y Python 3.10+**. El instalador soporta **macOS/Linux** y declara **Windows nativo no soportado** por enlaces de directorio y expectativas sobre `python3`. WSL requiere comprobación propia; no se ha validado aquí.

Los scripts del núcleo usan la biblioteca estándar de Python. Eso no convierte todo el trabajo en «cero dependencias»: hacen falta el entorno Three.js/TypeScript pertinente, visión y captura de renders. Adaptadores, plugins y servicios opcionales añaden sus requisitos. Se necesita el repositorio completo, incluidos `forge/`, `grimoire/` y recursos referenciados; copiar solo `SKILL.md` no basta.

El CLI base instala la skill; el harness **`img2`** administra plugins por separado. El perfil genérico no exige ese harness. Limitar el host al instalar y comprobar qué archivos o configuración se modificarán; algunas instalaciones complementarias también cambian permisos de otros agentes.

## Criterio de trabajo y verificación

Antes de usarla, leer el `SKILL.md` instalado y comprobar imagen, uso previsto, fidelidad aceptable y presupuesto. Respetar el stack existente y el alcance solicitado; la skill no autoriza instalaciones, servicios ni funcionalidades adicionales.

Su flujo mantiene estado local reanudable, analiza la referencia, escribe una especificación y genera por etapas. Los scripts validan estructura; el agente compara renders con la referencia. Mantener evidencia visual, revisar varios ángulos cuando proceda y comprobar el código con las verificaciones disponibles del proyecto. Un build correcto o `doctor` no prueban semejanza visual, y una imagen correcta no demuestra animación funcional.

Si falta evidencia, se alcanza el límite de correcciones o la referencia no permite la fidelidad pedida, informar qué falta y detener esa reconstrucción. No sustituir la validación por una puntuación declarada sin renders ni presentar aproximaciones como exactas.

## Relación con el ahorro de tokens

El autor propone scripts deterministas, estado reanudable y generación parcial para evitar trabajo repetido. Su [TOKEN_COST.md](https://github.com/img2threejs/img2threejs/blob/main/docs/TOKEN_COST.md) aclara que las cifras son **estimaciones de ingeniería**, no un benchmark medido; además, algunas cifras corresponden a versiones anteriores.

La revisión visual y las correcciones pueden consumir bastante contexto. Elegir esta skill por la necesidad de reconstrucción 3D, no como compresor universal. Medir la tarea completa —referencias, instrucciones, especificación, código, renders y reintentos— con los [criterios de comparación](ahorro-tokens.md#7-cómo-comprobar-el-ahorro) de esta base antes de atribuirle ahorro.
