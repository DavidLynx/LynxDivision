# Lynx Division Visual System

Estado: Fase 2 aplicada

## Dirección

La identidad visual de Lynx Division se aplica como un sistema editorial, claro y premium para un estudio web y de software. La web evita una lectura enteramente negra o de template SaaS común: la base es clara, con bloques oscuros estratégicos para portafolio y conversión.

Principios visuales:

- Marca real como señal principal, usando los archivos oficiales en `public/assets/logos/Lynx/`.
- Fondo claro con atmósfera tecnológica sutil.
- Bloques oscuros solo donde aumentan contraste narrativo: portafolio y contacto.
- Tipografía grande en hero, pero contenida para preservar conversión.
- Portafolio presentado temprano y con mayor peso visual.
- Cards usadas donde representan piezas repetibles, no como estructura de toda la página.
- Movimiento moderado, con soporte para `prefers-reduced-motion`.

## Tokens

Los tokens viven en `app/globals.css`.

Paleta base:

- `--background: #f7f6f2`
- `--foreground: #101820`
- `--surface: #ffffff`
- `--surface-soft: #eef2f7`
- `--muted: #5f6c7a`
- `--muted-strong: #2d3b49`
- `--accent: #285fde`
- `--accent-soft: #dce7ff`
- `--ink: #05080d`

Bloques oscuros:

- `--background: #08111f`
- `--foreground: #f8fbff`
- `--surface: #101b2b`
- `--surface-soft: #172438`
- `--muted: #b9c5d4`
- `--muted-strong: #e1e8f3`
- `--accent: #75a7ff`

## Logo

Reglas:

- Usar siempre assets reales de logo.
- No recrear el logo con CSS, texto o tipografía.
- No aplicar filtros para simular versiones de color.
- Cuando el logo necesita contraste en fondo oscuro, se coloca sobre una superficie blanca controlada.

Assets usados:

- `public/assets/logos/Lynx/LYNX FINAL-completo.svg`
- `public/assets/logos/Lynx/LYNX FINAL-icon.svg`
- `public/assets/logos/Lynx/LYNX FINAL-woodmark.svg`

## Layout

Orden visual principal:

1. Header
2. Hero editorial con marca real
3. Portafolio / trabajo
4. Servicios
5. Pricing preview
6. Proceso
7. Tecnología
8. Sistemas de logo
9. About
10. Contacto
11. Footer

El cambio de orden es experiencial: no altera precios, servicios ni contenido estratégico.

## Responsive

Breakpoints revisados:

- 320 px
- 375 px
- 768 px
- 1024 px
- 1440 px
- 1920 px

Decisiones:

- Header con navegación wrap en móvil para evitar scroll horizontal del body.
- Hero con tamaño fijo por breakpoint, sin escalar tipografía con viewport width.
- H1 reducido en desktop para que el mensaje, el panel editorial y la conversión entren antes.
- Contacto con `min-w-0`, email rompible y tamaños móviles controlados.
- `overflow-x: clip` en `body` como defensa contra efectos visuales decorativos.

## Accesibilidad

Revisión aplicada:

- Un solo `h1`.
- Un solo `main`.
- Imágenes con `alt` presente, decorativas con `alt=""`.
- Botones y enlaces con nombre accesible.
- Focus visible global.
- Contraste revisado con axe en WCAG A/AA.
- Targets interactivos principales con altura mínima.
- Motion reducido con `prefers-reduced-motion`.

Resultado de QA automatizada final:

- `axeViolationCount: 0` en 320, 375, 768, 1024, 1440 y 1920 px.
- `bodyOverflow: 0` en 320, 375, 768, 1024, 1440 y 1920 px.
- `imageMissingAlt: 0`.
- `missingButtonNames: 0`.
- `missingLinkNames: 0`.

## Performance

Aplicado:

- Logos y previews migrados a `next/image` donde era viable.
- Sin dependencias nuevas de runtime.
- Sin videos pesados.
- Fondos y atmósfera en CSS.
- Animaciones basadas en transforms/opacity.

Nota:

Para la QA visual se descargó Chromium de Playwright en la caché local del usuario. No se modificó `package.json`.
