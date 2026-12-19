import Link from "next/link";
import type { Locale } from "@/data/locales";
import { author } from "@/data/portfolio";
import { siteCopy } from "@/data/site";
import { getLocalizedRoute } from "@/lib/routes";
import { PortfolioShell } from "./PortfolioShell";

const policies = {
  privacy: {
    es: [
      ["Privacidad y cookies", "Puedes recorrer el portafolio sin registrarte. Solo recibimos la información de tu proyecto si decides contactarnos."],
      ["Navegación", "Vercel aloja este sitio y puede procesar la IP, la fecha, la ruta y datos técnicos del navegador para entregar las páginas, detectar errores y proteger el servicio. El código del portafolio no instala píxeles publicitarios ni herramientas de seguimiento comercial."],
      ["Cookies y preferencias", "No configuramos cookies de publicidad ni de analítica. El proveedor de alojamiento puede utilizar cookies técnicas de seguridad. Al cambiar entre COP y USD en Precios, se guarda la preferencia en el almacenamiento local del navegador (lynx-pricing-market), no en una cookie. Puedes cambiarla allí o borrar los datos del sitio en tu navegador."],
      ["Si nos escribes", "Con tu autorización usamos nombre, correo, país, empresa opcional, tipo de proyecto, presupuesto, plazo, idioma y descripción para evaluar y responder tu consulta. No uses el formulario para enviar contraseñas, datos sensibles ni información privada de terceros. No vendemos tus datos ni te suscribimos a publicidad."],
      ["Entrega y conservación", "El formulario usa Resend para enviar la solicitud al correo del estudio. No crea una cuenta ni guarda una copia en una base de datos del portafolio. La correspondencia puede permanecer en el buzón mientras se gestiona la consulta y se atienden obligaciones aplicables. El alojamiento y el correo pueden procesar información fuera de Colombia y conservar registros técnicos según sus políticas."],
      ["Enlaces externos", "Si abres WhatsApp, un proyecto o una demo externa, ese servicio aplica sus propias condiciones y puede guardar datos en tu dispositivo. Las capturas y el video de este portafolio se sirven desde el propio sitio."],
      ["Cómo ejercer tus derechos", "Contacta al responsable indicado abajo con el asunto «Datos personales», identifica la solicitud y explica qué quieres consultar o corregir. Puedes pedir acceso gratuito, actualización, rectificación, prueba de autorización e información sobre el uso, o solicitar eliminación o revocación cuando proceda. Podremos verificar tu identidad. En Colombia puedes acudir a la Superintendencia de Industria y Comercio después de agotar la consulta o reclamo ante el responsable."],
    ],
    en: [
      ["Privacy and cookies", "You can browse this portfolio without registering. We only receive your project details if you choose to contact us."],
      ["Browsing", "Vercel hosts this site and may process your IP address, request time, page path and browser details to deliver pages, diagnose errors and protect the service. The portfolio code does not install advertising pixels or marketing trackers."],
      ["Cookies and preferences", "We do not set advertising or analytics cookies. The host may use technical security cookies. Switching between COP and USD on Pricing saves your choice in browser local storage (lynx-pricing-market), not a cookie. Change it on that page or clear the site data in your browser."],
      ["When you contact us", "With your permission we use your name, email, country, optional company, project type, budget, timeline, language and project description to assess and answer your enquiry. Do not send passwords, sensitive data or private details about others. We do not sell your information or subscribe you to marketing."],
      ["Delivery and retention", "Resend delivers your enquiry to the studio inbox. The form does not create an account or save a copy in a portfolio database. Correspondence may remain in the mailbox while we handle the enquiry and meet applicable obligations. Hosting and email providers may process information outside Colombia and retain technical records under their own policies."],
      ["External links", "When you open WhatsApp, a project or an external demo, that service applies its own terms and may store data on your device. Portfolio screenshots and video are served from this site."],
      ["Your rights", "Contact the controller below with the subject “Personal data”. Identify your enquiry and explain your request. You can ask for free access, updates, corrections, proof of consent or details of use, and request deletion or withdraw consent where applicable. We may verify your identity. In Colombia you can contact the Superintendencia de Industria y Comercio after completing the enquiry or complaint process with the controller."],
    ],
  },
  terms: {
    es: [
      ["Términos de uso", "Este sitio presenta trabajos de Lynx Division y permite solicitar propuestas. Estas condiciones se refieren al portafolio, no sustituyen los acuerdos de cada proyecto."],
      ["Servicios, precios y plazos", "Los precios son orientativos en la moneda indicada. Enviar una consulta no reserva una fecha ni genera un cobro. El alcance, los entregables, licencias, revisiones, soporte, impuestos, gastos de terceros y pagos se definen en una propuesta o contrato aceptado por ambas partes."],
      ["Materiales y autoría", "Las marcas, imágenes, interfaces, textos y obras pertenecen a sus respectivos titulares. Puedes compartir enlaces públicos. La exhibición no concede licencia para reutilizar, distribuir o vender el contenido fuera de los usos permitidos por ley."],
      ["Prototipos y enlaces", "Los conceptos ilustran una propuesta y las demos pueden cambiar o quedar fuera de línea. Las capturas corresponden a una versión concreta. Cada producto externo tiene sus propias reglas. Usa datos de prueba y no introduzcas información confidencial."],
      ["Uso responsable", "No uses estos canales para enviar spam, suplantar a otras personas, acceder sin permiso a sistemas o interferir con el servicio. Si detectas un error o un problema con un material, escríbenos indicando la página."],
      ["Alcance y cambios", "Los ejemplos no garantizan resultados comerciales, posicionamiento ni cumplimiento normativo en otros proyectos. Estas condiciones no limitan derechos irrenunciables. Publicaremos los cambios aquí con su fecha de revisión."],
    ],
    en: [
      ["Terms of use", "This site presents Lynx Division’s work and lets you request a proposal. These terms cover the portfolio and do not replace individual project agreements."],
      ["Services, pricing and timing", "Prices are indicative in the currency shown. An enquiry does not reserve a date or trigger payment. Scope, deliverables, licences, revisions, support, taxes, third-party costs and payment terms are set in a proposal or contract accepted by both parties."],
      ["Materials and ownership", "Brands, images, interfaces, text and other works belong to their respective owners. You may share public links. Display here does not grant a licence to reuse, distribute or sell material beyond what the law allows."],
      ["Prototypes and links", "Concepts illustrate proposals. Demos may change or go offline. Screenshots capture a specific version. External products have separate terms. Use sample data and never enter confidential information."],
      ["Responsible use", "Do not use these channels to spam, impersonate others, access systems without permission or disrupt service. Report errors or concerns about materials with a link to the relevant page."],
      ["Scope and updates", "Examples do not guarantee commercial results, search rankings or regulatory compliance for other projects. These terms do not limit non-waivable rights. We will publish changes here with a revision date."],
    ],
  },
  accessibility: {
    es: [
      ["Accesibilidad", "La meta es que puedas conocer un proyecto, comparar servicios y ponerte en contacto a tu ritmo. Usamos las pautas WCAG 2.2 de nivel AA como referencia de diseño y desarrollo."],
      ["Navegar con teclado", "Usa Tab y Mayús + Tab para recorrer enlaces y controles. El primer enlace permite saltar al contenido. Abre una captura con Intro, cambia de imagen con las flechas izquierda y derecha y vuelve con Escape."],
      ["Movimiento y lectura", "Puedes ampliar la página desde el navegador y activar la reducción de movimiento en tu sistema. El video se inicia bajo tu control y tiene una descripción junto al reproductor. Amplía las capturas para revisar detalles."],
      ["En los proyectos", "Definimos con cada equipo los recorridos críticos, la estructura de encabezados, el contraste, las etiquetas, los errores de formulario y las pruebas con teclado y pantallas pequeñas. La revisión técnica no sustituye una auditoría formal ni la evaluación jurídica de cada mercado."],
      ["¿Encontraste una barrera?", "Las capturas pueden contener texto pequeño. Los juegos WebGL y sitios externos pueden requerir otros controles. Indícanos la página, qué intentabas hacer y, si quieres, el navegador o tecnología de apoyo. Puedes pedir una alternativa por correo o WhatsApp sin usar el formulario."],
    ],
    en: [
      ["Accessibility", "Our goal is to let you explore projects, compare services and get in touch at your own pace. WCAG 2.2 Level AA guides our design and development."],
      ["Keyboard navigation", "Use Tab and Shift + Tab to move through links and controls. The first link skips to the content. Open a screenshot with Enter, move with the left and right arrows and press Escape to return."],
      ["Motion and reading", "Zoom using your browser and turn on reduced motion in your system settings. You control video playback and a description is provided beside the player. Enlarge screenshots to inspect the details."],
      ["Client projects", "We agree on key journeys, heading structure, contrast, labels, form errors and keyboard and small-screen tests with each team. Technical checks do not replace a formal audit or legal advice for a specific market."],
      ["Found a barrier?", "Screenshots may contain small text. WebGL games and external sites may require other controls. Tell us the page, what you tried to do and, optionally, your browser or assistive technology. Request an alternative by email or WhatsApp without using the form."],
    ],
  },
};

export function StudioPolicy({ kind, locale }: { kind: keyof typeof policies; locale: Locale }) {
  const es = locale === "es";
  const [[title, intro], ...sections] = policies[kind][locale];
  return (
    <PortfolioShell current={kind} locale={locale} pathname={getLocalizedRoute("/en/" + kind, locale)}>
      <article className="edition-paper">
        <div className="ed-width edition-policy">
          <header><h1>{title}</h1><p>{intro}</p><small>{es ? "Revisión: 19 de diciembre de 2026" : "Reviewed 19 December 2026"}</small></header>
          <div>
            {sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
            {kind === "accessibility" && <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 · W3C ↗</a>}
            {kind === "privacy" && <p><a href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981">Ley 1581 de 2012</a> · <a href="https://vercel.com/legal/privacy-policy">Vercel</a> · <a href="https://resend.com/security/gdpr">Resend</a></p>}
            <section><h2>{es ? "Responsable y contacto" : "Operator and contact"}</h2>
              <p>{author} · Lynx Division · Colombia</p>
              <p><a href={"mailto:" + siteCopy.contact.email}>{siteCopy.contact.email}</a><br /><a href={siteCopy.contact.whatsapp.href} rel="noreferrer">WhatsApp · {siteCopy.contact.whatsapp.label}</a></p>
              <Link href={es ? "/es/contacto" : "/en/contact"}>{es ? "Ir a contacto" : "Go to contact"}</Link>
            </section>
          </div>
        </div>
      </article>
    </PortfolioShell>
  );
}
