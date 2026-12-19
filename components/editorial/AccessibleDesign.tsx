import Link from "next/link";
import type { Locale } from "@/data/locales";

export function AccessibleDesign({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <section id="accessibility" className="edition-care ed-width" aria-labelledby="care-title">
      <div>
        <h2 id="care-title">{es ? "¿Se puede pedir una cita sin usar el ratón?" : "Can someone book without a mouse?"}</h2>
        <Link className="edition-link" href={es ? "/es/accesibilidad" : "/en/accessibility"}>{es ? "Accesibilidad en Lynx" : "Accessibility at Lynx"} ↗</Link>
      </div>
      <div>
        <h3>{es ? "Accesibilidad desde el prototipo" : "Accessibility from the first prototype"}</h3>
        <p>{es ? "En Figma revisamos contraste, jerarquía y tamaño de controles. En la web comprobamos el recorrido con teclado, el foco visible y la lectura en pantallas pequeñas. Tomamos WCAG 2.2 AA como referencia." : "In Figma, we review contrast, hierarchy and control sizes. In the browser, we check keyboard navigation, visible focus and small-screen readability. WCAG 2.2 AA guides our work."}</p>
        <h3>{es ? "Qué pasa con los datos" : "Where the data goes"}</h3>
        <p>{es ? "Para una agenda o un SaaS definimos qué pedir, qué guardar en la base de datos y quién necesita verlo. Diseñamos el backend, los permisos y las conexiones con otras herramientas según ese recorrido." : "For a booking system or SaaS product, we map what to ask for, what belongs in the database and who needs access. That shapes the backend, permissions and integrations."}</p>
        <Link className="edition-link" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Quiero revisar mi sitio" : "Discuss a site review"} ↗</Link>
      </div>
    </section>
  );
}
