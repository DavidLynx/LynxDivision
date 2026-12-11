import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/data/locales";
import { author } from "@/data/portfolio";
import { brand } from "@/data/site";
import { getLocalizedRoute } from "@/lib/routes";
import { DocumentLanguage } from "@/components/layout/DocumentLanguage";
import "./editorial.css";
import "./studio.css";

type Page = "home" | "work" | "about" | "case" | "contact" | "services" | "pricing" | "identity";

export function PortfolioShell({ children, current, locale, pathname }: { children: ReactNode; current: Page; locale: Locale; pathname: string }) {
  const es = locale === "es";
  const nav = [
    { key: "services", href: es ? "/es/servicios" : "/en/services", label: es ? "Servicios" : "Services" },
    { key: "work", href: es ? "/es/proyectos" : "/en/work", label: es ? "Proyectos" : "Projects" },
    { key: "games", href: `/${locale}#games`, label: es ? "Juegos" : "Games" },
    { key: "pricing", href: es ? "/es/precios" : "/en/pricing", label: es ? "Precios" : "Pricing" },
    { key: "about", href: es ? "/es/nosotros" : "/en/about", label: es ? "Perfil / CV" : "Profile / CV" },
  ];
  const alternate = es ? "en" : "es";

  return (
    <div className="lynx-editorial" lang={locale}>
      <DocumentLanguage locale={locale} />
      <a className="ed-skip" href="#main-content">{es ? "Saltar al contenido" : "Skip to content"}</a>
      <header className="ed-header">
        <div className="ed-width ed-header-inner">
          <Link className="ed-brand" href={`/${locale}`} aria-label={es ? "Lynx Division, inicio" : "Lynx Division, home"}>
            <Image src={brand.logos.icon} alt="" width={29} height={29} />
            <span>LYNX <span>DIVISION</span></span>
          </Link>
          <nav aria-label={es ? "Navegación principal" : "Main navigation"}>
            {nav.map(({ key, href, label }) => (
              <Link key={key} href={href} aria-current={current === key ? "page" : undefined} className={current === "case" && key === "work" ? "ed-nav-section" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="studio-header-actions">
            <Link className="ed-lang" href={getLocalizedRoute(pathname, alternate)} hrefLang={alternate} aria-label={es ? "View in English" : "Ver en español"}>{alternate.toUpperCase()}</Link>
            <Link className="ed-button ed-primary" href={es ? "/es/contacto" : "/en/contact"} aria-current={current === "contact" ? "page" : undefined}>{es ? "Contacto" : "Contact"}</Link>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="ed-footer">
        <div className="ed-width ed-footer-inner">
          <div>
            <Image src={brand.logos.wordmark} alt="Lynx Division" width={225} height={87} />
            <p>{author} · Colombia</p>
          </div>
          <nav aria-label={es ? "Enlaces del estudio" : "Studio links"}>
            {nav.map(({ key, href, label }) => <Link key={key} href={href}>{label}</Link>)}
            <Link href={es ? "/es/contacto" : "/en/contact"}>{es ? "Contacto" : "Contact"}</Link>
            <Link href={es ? "/es/identidad" : "/en/identity"}>{es ? "Identidad" : "Identity"}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
