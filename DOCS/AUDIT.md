# Auditoria Fase 1 - Lynx Division

Fecha: 2026-07-11  
Alcance: inspeccion previa a cambios de codigo para FASE 1.

## Clasificacion

- Tipo de proyecto: portfolio comercial bilingue / studio website.
- Workflow aplicado: Portfolio Case Study + Landing Page Sprint, con foco en arquitectura, contenido, SEO base y datos.
- Agentes relevantes: Brand Guardian, UX Architect, Frontend Developer, SEO Specialist, Accessibility Auditor, Technical Writer y Reality Checker.
- Fuera de alcance: FASE 2 visual/responsive avanzada, redisenos esteticos grandes, CMS, auth, base de datos, pagos, despliegue.

## Archivos y contexto leidos

- `AGENTS.md`
- `README.md`
- `workflow-router.md`
- `agent-index.md`
- `DOCS/LYNX_CONTEXT.md`
- `DOCS/CODEX_MASTER_PROMPT.md`
- `DOCS/lynx-division-playbook-v0.3.md`
- `workflows/workflow-portfolio-case-study.md`
- `workflows/workflow-landing-page.md`
- `design-systems/lynx-visual-division/DESIGN.md`
- `portfolio-build-brief.md`
- `portfolio-project-audit.md`
- `service-catalog.md`
- `pricing-model.md`
- `qa-checklist.md`
- Archivos de `app/`, `components/`, `data/`, `lib/`
- Assets bajo `public/assets/logos` y `public/assets/projects`

Nota: el usuario pidio `docs/LYNX_PLAYBOOK.md`, pero esa ruta no existe. El playbook maestro encontrado y usado es `DOCS/lynx-division-playbook-v0.3.md`.

## Estado actual

- Stack: Next.js 16.2.6, React 19.2.4, TypeScript 5, Tailwind CSS 4, motion, Three.js.
- Rutas actuales:
  - `/` redirige a `/es`.
  - `/es` renderiza la home en espanol.
  - `/en` renderiza la home en ingles.
- Arquitectura actual:
  - `components/PortfolioPage.tsx` compone Header, Hero, Work, Logo Systems, Services, Process, About, Contact y Footer.
  - `data/` ya centraliza parte del contenido: `site.ts`, `navigation.ts`, `services.ts`, `projects.ts`, `logos.ts`, `locales.ts`.
  - `lib/i18n.ts` contiene utilidades simples de idioma.
- SEO actual:
  - Metadata por `/es` y `/en`.
  - Canonical y alternates basicos.
  - Favicon y manifest apuntan a assets Lynx.
  - No hay `sitemap`, `robots`, `x-default`, schema JSON-LD ni modelo SEO por pagina mas amplio.
- Identidad actual:
  - Todavia aparece `Lynx Visual Division` en metadata, copy, header, contact, data y logo systems.
  - La nueva direccion exige `Lynx Division` como nombre principal.
- Visual actual:
  - La web es predominantemente oscura.
  - Esto funciona como primera version editorial, pero contradice parcialmente la nueva direccion de FASE 2 de fondo claro dominante. No se debe resolver en FASE 1 salvo que bloquee arquitectura/contenido.

## Assets encontrados

Los logos nuevos reales estan en:

- `public/assets/logos/Lynx/LYNX FINAL-completo.svg`
- `public/assets/logos/Lynx/LYNX FINAL-icon.svg`
- `public/assets/logos/Lynx/LYNX FINAL-woodmark.svg`
- `public/assets/logos/Lynx/android-chrome-192x192.png`
- `public/assets/logos/Lynx/android-chrome-512x512.png`
- `public/assets/logos/Lynx/favicon.ico`
- `public/assets/logos/Lynx/favicon-16x16.png`
- `public/assets/logos/Lynx/favicon-32x32.png`
- `public/assets/logos/Lynx/apple-touch-icon.png`

La ruta esperada por el contexto era `/assets/logos/`; en Next estos archivos se sirven desde `/assets/logos/...` porque viven en `public/assets/logos/...`.

Otros assets utiles:

- Nido Canino: `public/assets/logos/nido-canino/NIDO-FULL.png`, `NIDO-ICON.png`.
- Cafe Leonor: `public/assets/logos/cafelionor/cafe_leonor_logo.png`.
- Proyectos: capturas en `public/assets/projects/`.

## Fortalezas

- Ya existe una base bilingue con `/es` y `/en`.
- El contenido visible ya esta mayormente centralizado y tipado.
- La estructura de componentes es clara y reutilizable.
- El portfolio ya distingue proyectos, estados, logos, previews y grupos.
- Hay buen punto de partida para accesibilidad: landmarks basicos, links reales, botones reales, focus visible global y `prefers-reduced-motion`.
- Build actual pasa.
- Los nuevos logos reales ya estan disponibles y no requieren recreacion.

## Problemas

- El nombre de marca principal esta desactualizado: `Lynx Visual Division` debe migrar a `Lynx Division`.
- La navegacion no contempla toda la arquitectura esperada: falta Pricing como seccion/ruta visible.
- No hay modelo completo para precios Colombia/internacional, monedas, mantenimiento, tecnologias, FAQs, testimonios ni casos de estudio.
- `services.ts` describe servicios generales, pero no contiene los campos exigidos por FASE 1: precio COP/USD, cliente ideal, problema, incluye, no incluye, tiempo, revisiones, opcionales.
- ASTROPUNK no esta en `data/projects.ts`.
- Los assets de Nido Canino cambiaron, pero los datos aun apuntan a rutas antiguas `logo-full.png` y `logo-icon.png`.
- Los logos Lynx usados en UI siguen apuntando a `Lynx visua logo-*` en lugar de `LYNX FINAL-*`.
- Falta SEO tecnico de FASE 1: `sitemap`, `robots`, `x-default`, `hreflang` completo, schema y metadata social mas robusta.
- El selector de idioma existe, pero no guarda preferencia manual.
- No hay selector de mercado/moneda. Para FASE 1 se puede preparar el modelo sin crear un configurador visual avanzado.
- Lint inicial falla por `react-hooks/set-state-in-effect` en `components/project/ProjectPreviewDialog.tsx`.

## Componentes reutilizables

- `components/PortfolioPage.tsx`
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/LanguageSwitcher.tsx`
- `components/sections/HeroSection.tsx`
- `components/sections/WorkSection.tsx`
- `components/sections/ServicesSection.tsx`
- `components/sections/ProcessSection.tsx`
- `components/sections/AboutSection.tsx`
- `components/sections/ContactSection.tsx`
- `components/project/ProjectCard.tsx`
- `components/project/ProjectGrid.tsx`
- `components/project/ProjectPreviewDialog.tsx`
- `components/logo/LogoSystemCard.tsx`
- `components/ui/Button.tsx`
- `components/ui/SectionHeader.tsx`
- `components/ui/Tag.tsx`

## Rutas que deben mantenerse

- `/`
- `/es`
- `/en`

Las rutas `/es` y `/en` deben seguir siendo indexables. La redireccion desde `/` puede mantenerse como default simple, pero debe evitar ciclos y debe documentarse como pendiente si luego se agrega deteccion por navegador/pais.

## Archivos obsoletos o riesgosos

- `Nuevo Documento de texto.txt`: archivo vacio sin uso aparente.
- `components/3d/LogoModelViewer.tsx`: componente no usado actualmente; conservar como futuro si se agregan modelos GLB optimizados.
- Logos antiguos `Lynx visua logo-*`: conservar por ahora, pero reemplazar referencias publicas por `LYNX FINAL-*`.
- Rutas antiguas de Nido Canino en datos: deben actualizarse a `NIDO-FULL.png` y `NIDO-ICON.png`.
- `pricing-model.md` y `service-catalog.md` tienen informacion historica de `Lynx Visual Division`; no editar en FASE 1 salvo que sea requerido por documentacion, porque son archivos internos previos.

## Riesgos

- Cambiar todo el visual en FASE 1 mezclaria fases y aumentaria riesgo. Debe limitarse a arquitectura/contenido.
- Agregar deteccion automatica de pais/idioma completa puede crear redirecciones problematicas. Mejor preparar preferencia manual y alternates SEO.
- Convertir monedas automaticamente sin proveedor definido puede crear promesas comerciales falsas. Mejor usar precios base y equivalencias como TODO futuro.
- No hay assets de ASTROPUNK visibles en este repo; si no existen, el caso debe agregarse con galeria vacia o placeholder honesto, sin inventar capturas.
- Cambiar rutas a paginas separadas completas (`/services`, `/pricing`, etc.) seria mas grande que FASE 1 si no se necesita para cerrar la base. Se puede preparar navegacion por anchors y modelo de datos primero.

## Linea base de comandos

- `npx tsc --noEmit`: pasa.
- `npm run lint`: falla por 1 error en `components/project/ProjectPreviewDialog.tsx`; tambien reporta 12 advertencias.
- `npm run build`: pasa.

## Plan de migracion FASE 1

1. Corregir el error de lint existente en `ProjectPreviewDialog` sin cambiar comportamiento.
2. Reemplazar referencias publicas principales de `Lynx Visual Division` por `Lynx Division` y usar los SVG finales reales.
3. Actualizar navegacion y secciones base para contemplar Home, Services, Pricing, Work, Process, About y Contact.
4. Ampliar el modelo de contenido tipado:
   - servicios con campos comerciales completos;
   - precios Colombia e internacional;
   - proyectos/casos con estructura preparada;
   - tecnologias;
   - proceso;
   - planes de mantenimiento;
   - testimonios;
   - FAQs.
5. Agregar ASTROPUNK como caso destacado honesto, sin metricas falsas y sin assets inventados.
6. Actualizar datos de Nido Canino y Lynx a los assets reales disponibles.
7. Agregar SEO base de FASE 1: metadata por idioma, `robots`, `sitemap`, alternates con `x-default` y schema Organization/WebSite.
8. Documentar lo hecho en `DOCS/PHASE_1.md`.
9. Ejecutar TypeScript, lint y build al cierre.

## Pendientes previstos para FASE 2

- Redireccion visual hacia fondo claro dominante.
- Sistema visual/tokens completo documentado en `docs/VISUAL_SYSTEM.md`.
- Experiencia visual diferenciada para ASTROPUNK, Nido Canino y Cafe Leonor.
- Responsive QA exhaustivo en 320, 375, 768, 1024, 1440 y pantallas amplias.
- Optimizar uso de `next/image` en logos o documentar excepciones SVG.
- Capturas/mockups reales faltantes para ASTROPUNK y otros casos.
- Selector de moneda mas refinado y equivalencias aproximadas si se define proveedor o tabla.
