# Prompt maestro para Codex — Reestructuración de Lynx Division

Trabaja sobre el repositorio actual de Lynx Division.

Antes de modificar código:

1. Inspecciona toda la estructura del proyecto.
2. Identifica:
   - framework y versión
   - rutas
   - componentes
   - sistema de estilos
   - datos del portafolio
   - assets
   - internacionalización existente
   - SEO
   - analítica
   - formularios
   - dependencias
   - deuda técnica
3. Lee primero:
   - `docs/LYNX_CONTEXT.md`
   - el playbook maestro disponible en el repositorio
4. Revisa los assets de:
   - `assets/logos`
   - logos de Nido Canino
   - logos de Café Leonor
   - imágenes de ASTROPUNK
   - imágenes y enlaces de los proyectos existentes
5. No empieces rediseñando a ciegas.
6. Conserva lo que ya funcione bien.
7. No elimines proyectos, datos, SEO o contenido sin justificarlo.
8. No recrees el logo de Lynx con CSS ni con una fuente.
9. Usa los SVG reales.
10. Si una decisión necesita información que no existe, déjala registrada como `TODO` y no inventes contenido falso.

El objetivo es transformar la web actual en la plataforma comercial y de portafolio oficial de:

**Lynx Division — Web & Software Studio**

La web debe sentirse:

- premium pero accesible
- moderna
- clara
- dinámica
- visual
- amigable
- responsable
- técnicamente sólida
- no genérica
- no excesivamente negra
- no saturada de texto
- no parecida a un template SaaS común

La IA es una herramienta interna. No debe convertirse en el argumento central de toda la web.

---

# FASE 1 — Arquitectura, contenido y sistema base

## Objetivo

Reorganizar el proyecto para que la estructura, el contenido y el modelo de datos correspondan a la nueva estrategia de Lynx Division.

## 1. Auditoría

Crea un informe breve en:

`docs/AUDIT.md`

Incluye:

- estado actual
- fortalezas
- problemas
- componentes reutilizables
- rutas que deben mantenerse
- archivos obsoletos
- riesgos
- plan de migración

## 2. Arquitectura

La navegación principal debe contemplar:

- Home
- Services
- Pricing
- Work
- Process
- About
- Contact

Implementa o prepara:

- `/es`
- `/en`

La detección de navegador o país puede sugerir idioma y región, pero:

- no debe impedir cambiar manualmente
- debe guardar preferencia
- debe evitar redirecciones infinitas
- debe usar rutas indexables
- debe contemplar `hreflang`, canonical y `x-default`

## 3. Modelo de contenido

Centraliza los datos en estructuras tipadas.

Crear o reorganizar:

- servicios
- precios Colombia
- precios internacionales
- proyectos
- casos de estudio
- tecnologías
- proceso
- planes de mantenimiento
- testimonios
- FAQs

Evita texto duplicado dentro de componentes.

Usa TypeScript.

## 4. Servicios

Incluir:

- Lynx Launch
- Landing personalizada
- Portafolio profesional
- Web corporativa
- Shopify Starter
- Ecommerce personalizado
- Portal con usuarios
- Herramienta interna
- SaaS MVP base
- Mantenimiento y soporte

Cada servicio debe tener:

- nombre
- descripción
- cliente ideal
- problema que resuelve
- desde COP
- desde USD
- qué incluye
- qué no incluye
- tiempo estimado
- revisiones
- CTA
- opcionales

## 5. Precios

Implementar dos mercados:

### Colombia

Precios fijos en COP desde el archivo de contexto.

### Internacional

Precios base en USD.

Otros países pueden ver una equivalencia aproximada, pero:

- no recalcular precios colombianos
- no usar conversión automática como valor contractual
- mostrar aviso de equivalencia
- permitir cambio de moneda
- no generar URLs duplicadas por moneda

## 6. Portafolio

Reorganiza los proyectos actuales.

Agregar ASTROPUNK como caso destacado.

Actualizar assets de:

- Nido Canino
- Café Leonor
- Lynx Division

No inventar métricas.

Cada caso debe soportar:

- título
- slug
- categoría
- estado
- cliente o tipo de demo
- resumen
- problema
- solución
- stack
- APIs
- base de datos
- autenticación
- responsive
- galería
- enlace externo
- repositorio si aplica
- aprendizajes
- resultado
- featured

## 7. Copys principales

Usar como dirección:

### Hero ES

`Diseñamos y desarrollamos páginas web, tiendas online y herramientas digitales para hacer crecer negocios.`

### Hero EN

`We design and build websites, online stores and digital tools built to grow.`

Frase de marca:

- ES: `Visión enfocada. Soluciones precisas.`
- EN: `Focused vision. Precise solutions.`

Pilares:

- Design
- Code
- Impact

No llenar toda la web de eslóganes. Mantener jerarquía.

## 8. Identidad

Crear una sección o página `Why Lynx?`.

Debe explicar:

- origen del nombre
- lince
- ojo
- Y oculta
- nariz felina
- precisión
- visión
- movimiento
- diseño × código × impacto

Usar los SVG existentes.

## 9. SEO y metadata

Configurar:

- metadata por página
- Open Graph
- Twitter cards
- sitemap
- robots
- canonical
- `hreflang`
- datos estructurados básicos
- favicon
- manifest
- imágenes sociales
- títulos y descripciones por idioma

## 10. Entrega de fase

Antes de cerrar:

- ejecutar TypeScript
- ejecutar lint
- ejecutar build
- revisar rutas
- documentar cambios en `docs/PHASE_1.md`

No pasar a la Fase 2 si hay errores estructurales.

---

# FASE 2 — Dirección visual, experiencia y responsive

## Objetivo

Aplicar la identidad visual final y convertir la estructura en una experiencia distintiva, atractiva y comercial.

## 1. Uso del logo

Usar los archivos reales en `assets/logos`.

Preparar:

- header
- hero
- footer
- favicon
- app icon
- versión oscura
- versión clara

No distorsionar proporciones.

No aplicar sombras, gradientes o efectos al logo.

## 2. Sistema visual

Crear tokens para:

- colores
- tipografía
- spacing
- radios
- bordes
- sombras
- anchos máximos
- transiciones
- z-index
- breakpoints

Paleta base:

- casi negro
- blanco / off-white
- azul Lynx
- gris frío
- fondos suaves

El fondo claro debe dominar.

Usar fondos oscuros solo para:

- contraste
- portfolio destacado
- CTA
- footer
- secciones puntuales

## 3. Tipografía web

Elegir una combinación web de alta calidad.

Requisitos:

- libre o correctamente licenciada
- excelente lectura en inglés y español
- suficiente personalidad
- jerarquía fuerte
- no intentar recrear el wordmark
- adecuada para producto y editorial

Documentar la elección en:

`docs/VISUAL_SYSTEM.md`

## 4. Layout

Evitar una sucesión interminable de cards.

Usar:

- grillas editoriales
- composiciones asimétricas controladas
- tipografía a gran escala
- mockups
- capturas
- bandas de contenido
- cambios de ritmo
- espacio negativo
- módulos reutilizables

## 5. Home

La Home debe tener:

1. Header
2. Hero
3. Proof / proyectos destacados
4. Soluciones
5. Servicios
6. Pricing preview
7. Caso ASTROPUNK
8. Otros casos
9. Process
10. Why Lynx
11. Maintenance
12. CTA
13. Footer

## 6. Portfolio

ASTROPUNK debe mostrar capacidad técnica sin convertir la web en una página gamer.

Nido Canino debe demostrar:

- SEO
- contenido
- conversión
- responsive
- operación real

Café Leonor debe usar el nuevo logo y assets actualizados.

Crear una experiencia visual por proyecto, no una grilla monótona.

## 7. Animación

Usar movimiento con moderación:

- reveal suave
- hover útil
- transiciones de navegación
- microinteracciones
- scroll effects solo donde aporten

Respetar:

`prefers-reduced-motion`

No usar:

- parallax excesivo
- texto flotando constantemente
- cursores personalizados invasivos
- animaciones que retrasen navegación

## 8. Responsive

Revisar al menos:

- 320 px
- 375 px
- 768 px
- 1024 px
- 1440 px
- pantallas amplias

Validar:

- navegación
- logo
- tablas de precios
- grids
- imágenes
- textos
- formularios
- CTAs
- footer

## 9. Accesibilidad

- contraste AA
- focus visible
- navegación por teclado
- labels
- alt text
- landmarks
- semántica
- botones reales
- links reales
- áreas táctiles adecuadas

## 10. Performance

- `next/image`
- tamaños correctos
- lazy loading
- preload solo cuando aplique
- evitar dependencias pesadas
- fuentes optimizadas
- SVG reutilizados
- reducir JS cliente
- revisar Core Web Vitals

## 11. Entrega de fase

Crear:

`docs/PHASE_2.md`

Incluir:

- cambios visuales
- tokens
- componentes
- responsive
- accesibilidad
- decisiones
- pendientes

Ejecutar:

- TypeScript
- lint
- build
- pruebas disponibles

---

# FASE 3 — Pulido, QA y lanzamiento

## Objetivo

Pulir detalles, eliminar inconsistencias y dejar la web lista para publicar.

## 1. QA funcional

Revisar:

- navegación
- idiomas
- selector de moneda
- formularios
- links
- enlaces externos
- proyectos
- imágenes
- precios
- CTAs
- analytics
- metadata

## 2. QA visual

Revisar:

- espaciados
- alineación
- tamaños
- cortes
- contraste
- iconos
- hover
- estados
- layout shift
- overflow
- textos huérfanos
- truncamientos
- consistencia entre páginas

## 3. Contenido

Eliminar:

- lorem ipsum
- copys repetidos
- métricas inventadas
- claims no demostrables
- nombres anteriores
- “Visual Division” cuando no corresponda
- información obsoleta

## 4. Portafolio

Confirmar:

- ASTROPUNK añadido
- logos actualizados
- enlaces correctos
- demos correctamente etiquetados
- capturas optimizadas
- textos reales

## 5. SEO final

- sitemap correcto
- robots correcto
- canonical
- `hreflang`
- OG
- favicon
- manifest
- schema
- titles
- descriptions
- alt text
- URLs limpias

## 6. Performance final

Ejecutar auditoría.

Corregir problemas razonables de:

- LCP
- CLS
- INP
- imágenes
- fuentes
- bundle
- JS innecesario

## 7. Documentación

Actualizar:

- README
- variables de entorno
- despliegue
- contenido
- assets
- internacionalización
- monedas
- portafolio
- mantenimiento

Crear:

`docs/FINAL_QA.md`

## 8. Restricciones

No:

- rehacer el logo
- cambiar la marca
- inventar servicios
- borrar proyectos sin aprobación
- introducir CMS o backend nuevo sin necesidad
- añadir paquetes pesados solo por estética
- sobreanimar
- volver toda la web negra
- publicar sin build correcto

## 9. Criterio de cierre

La fase termina cuando:

- build pasa
- lint pasa
- TypeScript pasa
- rutas funcionan
- responsive funciona
- idiomas funcionan
- precios correctos
- proyectos correctos
- logo correcto
- formularios correctos
- no hay errores visibles
