import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/data/locales";
import { projectPath } from "@/lib/routes";

export function ToolsStory({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <div className="studio-tools-story">
      <div className="studio-story-copy">
        <h2>{es ? "De la primera visita al seguimiento de cada venta." : "From the first visit to following up on each sale."}</h2>
        <p>{es ? "Cuando alguien pide una cotización o compra, su información puede pasar al mismo sistema que usan ventas y atención. Así tu equipo sabe qué quedó pendiente y quién debe responder." : "When someone requests a quote or places an order, their details can go straight to the system your sales and support teams use. Everyone can see what is pending and who should follow up."}</p>
        <p>{es ? "Lynx Business OS puede funcionar como plataforma independiente o conectarse a tu sitio con formularios, agenda, CRM y accesos por rol para clientes o empleados." : "Lynx Business OS can run on its own or connect to your website through forms, scheduling, a CRM and role-based access for customers or employees."}</p>
        <div className="ed-actions">
          <Link className="ed-button ed-primary" href={projectPath(locale, "business-os")}>{es ? "Conocer Business OS" : "Explore Business OS"}</Link>
          <Link className="ed-button" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Hablar de una integración" : "Discuss an integration"}</Link>
        </div>
      </div>
      <Link className="studio-story-art studio-tools-art" href={projectPath(locale, "business-os")} aria-label={es ? "Ver caso de Lynx Business OS" : "View the Lynx Business OS case"}>
        <Image src="/assets/projects/lynx-bussiness-os.png" alt={es ? "Panel de operación de Lynx Business OS con clientes, ventas y agenda." : "Lynx Business OS operations dashboard with customers, sales and scheduling."} fill sizes="(max-width: 760px) 94vw, 47vw" />
      </Link>
    </div>
  );
}

export function GamesStory({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const skills = es
    ? [
        ["Concept art y UI/UX", "Diseño pantallas, HUD y flujos que ayudan a entender qué está pasando y qué hacer después."],
        ["Juegos conectados y adaptables", "Trabajo con bases de datos para perfiles, partidas y progreso online. Diseño interfaces para computador y celular, con controles y lectura adaptados al dispositivo."],
        ["Del prototipo al navegador", "Trabajo con Unity, Unreal, Blender y herramientas de edición gráfica y de sonido. Uso WebGL para llevar experiencias compatibles al navegador."],
      ]
    : [
        ["Concept art and UI/UX", "I design screens, HUDs and flows that help players understand what is happening and what to do next."],
        ["Connected, responsive games", "I work with databases for online profiles, saves and progression. I design interfaces for desktop and mobile, adapting controls and readability to each device."],
        ["From prototype to browser", "I work with Unity, Unreal, Blender, and graphics and sound editing tools. I use WebGL to bring compatible experiences to the browser."],
      ];

  return (
    <div className="studio-games-story">
      <Link className="studio-story-art studio-games-art" href={projectPath(locale, "factory-protocol")} aria-label={es ? "Explorar Factory Protocol" : "Explore Factory Protocol"}>
        <Image src="/assets/projects/factory-protocol-workshop.webp" alt={es ? "Robots, estaciones de trabajo y pedidos en una partida de Factory Protocol." : "Robots, workstations and orders in a Factory Protocol game."} fill sizes="(max-width: 880px) 94vw, 55vw" />
        <span>{es ? "Explorar Factory Protocol" : "Explore Factory Protocol"} <span aria-hidden="true">↗</span></span>
      </Link>
      <div className="studio-game-skills">
        <h3>{es ? "Diseño interactivo para videojuegos" : "Interactive design for games"}</h3>
        <dl>{skills.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </div>
  );
}
