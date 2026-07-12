# Lynx Division - Final QA de Fase 3

Fecha: 2026-07-12

## Alcance

Esta fase se limitó a QA, coherencia, optimización y preparación de lanzamiento. Se conservó el sistema visual aprobado en Fase 2 y no se modificaron los precios, las cuatro categorías de servicio ni la arquitectura comercial aprobada.

## Validaciones realizadas

### Compilación y rutas

- `npx tsc --noEmit`: aprobado, sin errores.
- `npm run lint`: aprobado, sin errores ni advertencias.
- `npm run build`: aprobado con Next.js 16.2.6.
- Build generada con 21 rutas: páginas ES/EN, API de contacto, `robots.txt`, `sitemap.xml` y rutas de error.
- Se verificaron las rutas públicas en español e inglés, incluida la equivalencia del selector de idioma entre páginas internas.

### Responsive y visual

- Revisión en 320, 375, 768, 1024 y 1440 px durante la fase.
- Segunda revisión sobre la build de producción en 320 y 1440 px.
- Sin overflow horizontal, imágenes rotas, enlaces vacíos ni superposición de contenido en las rutas revisadas.
- Un solo `h1` por página.
- Portada reducida a resumen; servicios, precios, proyectos, estudio, identidad y contacto viven en rutas independientes.
- El portfolio conserva el protagonismo visual y distingue proyectos publicados, productos propios, prototipos y conceptos.

### Portfolio y enlaces

- ASTROPUNK usa la imagen real entregada y enlaza a `https://astropunk.vercel.app`.
- Tasarasas enlaza a `https://www.tasarasas.com/`.
- Nido Canino enlaza a `https://nidocanino.org`.
- Dark Wallet enlaza a `https://darkwallet.vercel.app`.
- Los cuatro enlaces anteriores y los enlaces públicos existentes de LiveXP, QR Studio, Comentra, Sales Radars, My Astrology y Neon Dice respondieron HTTP 200 durante QA.
- Se incorporaron ocho conceptos identificados con honestidad: PataPaso, Ritual de Tinta, Áureo Asesoría, BrewFlow, Luna Vera, Clínica Sonrisa Norte, PulseDesk y Nebula Forge.
- El visor de proyectos fue probado con cierre por Escape, trampa de foco, retorno de foco, bloqueo del scroll, navegación de galería y CTA externo.
- No se muestran URLs pendientes, métricas inventadas ni testimonios no verificados.

### Servicios, precios, idioma y moneda

- Se conservaron las cuatro categorías aprobadas: Websites, Ecommerce, Web Apps y Productos digitales.
- Se conservaron los valores aprobados en COP y USD, sin conversión automática.
- Se añadió selector Colombia/International con `aria-pressed` y persistencia local.
- Se conservaron los planes mensuales y sus límites explícitos.
- Se normalizaron tildes, títulos y copys públicos en español, con tono dirigido al cliente final.

### Formularios

- El formulario incluye nombre, empresa, país, email, tipo de proyecto, presupuesto, plazo, idioma, descripción y consentimiento.
- Se verificaron etiquetas, campos obligatorios, tipo de email, límites de longitud y mensajes de estado.
- API validada: payload incompleto `400`, honeypot `200` silencioso y configuración de correo ausente `503` controlado.
- La interfaz muestra una alternativa clara por email o WhatsApp cuando el envío no está configurado.
- No se realizó un envío real porque las variables de Resend no existen en el entorno local.

### SEO, metadata y favicon

- Metadata específica por página en ES/EN: título, descripción, canonical, Open Graph y Twitter.
- Alternates `es-CO`, `en-US` y `x-default` verificados.
- `document.documentElement.lang` cambia con la ruta activa.
- JSON-LD de `ProfessionalService` incluido en las páginas públicas.
- `sitemap.xml` y `robots.txt` generados por Next.js.
- Manifest y favicon usan los archivos oficiales de `public/assets/logos/Lynx`.

### Accesibilidad

- Barrido Axe WCAG 2 A/AA y 2.1 A/AA en diez rutas representativas: cero violaciones finales.
- Se verificaron foco visible, controles por teclado, Escape en el modal, retorno de foco, etiquetas de formulario y regiones `aria-live`.
- Se corrigió el contraste del selector de mercado y de los CTA sobre fondos oscuros.
- Las animaciones respetan `prefers-reduced-motion`.

### Performance

- Las imágenes nuevas de ASTROPUNK y los conceptos se sirven en WebP mediante `next/image`.
- Los PNG originales se conservaron como fuentes y los WebP reducen el peso de descarga de los assets principales.
- No se añadieron dependencias de producción para completar la fase.
- Build estática para todas las páginas públicas; solo `/api/contact` es dinámica.

## Errores corregidos

1. Enlaces públicos faltantes o mostrados como pendientes: sustituidos por las URLs reales entregadas.
2. ASTROPUNK sin imagen final: conectado al asset real y ampliado como caso de producto full-stack.
3. Contenido concentrado en una sola landing: distribuido en rutas bilingües sin duplicar layouts.
4. Placeholders visibles y testimonios no verificados: retirados de la experiencia pública.
5. Conceptos genéricos: reemplazados por ocho propuestas sectoriales con audiencia, objetivo, funciones y servicio relacionado.
6. Visor insuficiente: mejorado con galería, información de negocio y comportamiento accesible de modal.
7. Formulario sin flujo real: conectado a una API validada y preparado para Resend.
8. Metadata genérica y título duplicado: reemplazados por metadata específica y títulos sin duplicación de marca.
9. Idioma raíz incoherente en navegación: sincronizado con la ruta ES/EN.
10. Contraste insuficiente en controles activos: corregido y verificado con Axe.
11. Imágenes nuevas pesadas: convertidas a WebP y conectadas mediante optimización de Next.js.
12. Copy español provisional: normalizado en títulos, formularios, servicios, identidad, precios y contenido comercial.

## Pendientes no bloqueantes

- Configurar y verificar Resend en el entorno de producción. Sin estas variables el formulario mantiene el fallback controlado:
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL`
  - `CONTACT_FROM_EMAIL`
- Verificar el dominio remitente en Resend antes de habilitar envíos reales.
- Café Leonor no tiene una URL pública entregada. Se muestra correctamente como proyecto de identidad, sin enlace falso.
- Crear en una fase futura una imagen Open Graph horizontal dedicada de 1200 x 630. El sitio usa por ahora el logo oficial de 512 x 512.
- Ejecutar Lighthouse y una prueba real de email sobre el dominio desplegado; dependen del entorno final y no bloquean la build local.
- Confirmar DNS y dominio canónico cuando se autorice el despliegue. Esta fase no realizó deploy ni push.

## Instrucciones de despliegue

1. Revisar el estado de Git y confirmar que solo se incluyan los cambios aprobados de las tres fases.
2. Crear o importar el proyecto en Vercel con este repositorio como raíz.
3. Usar `npm ci` para instalación y `npm run build` como comando de build. Next.js será detectado automáticamente.
4. Configurar en Vercel `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` para Preview y Production según corresponda.
5. Verificar el dominio de envío en Resend y realizar una prueba controlada desde `/es/contacto` y `/en/contact`.
6. Asociar `lynxvisualdivision.com` y confirmar que HTTPS y la redirección del dominio funcionen.
7. Revisar después del despliegue `/es`, `/en`, servicios, precios, proyectos, identidad y contacto en móvil y desktop.
8. Confirmar en producción `sitemap.xml`, `robots.txt`, favicon, manifest, canonical y alternates de idioma.
9. Abrir los cuatro enlaces principales del portfolio desde producción y comprobar que se mantengan en pestaña nueva.
10. Ejecutar Lighthouse sobre al menos portada, proyectos y contacto antes de anunciar el lanzamiento.

## Resultado

La Fase 3 queda preparada para despliegue. TypeScript, lint y build están en verde; no quedan errores técnicos bloqueantes conocidos. Los únicos pasos necesarios fuera del repositorio son la configuración del servicio de correo, el dominio y la validación posterior al deploy.
