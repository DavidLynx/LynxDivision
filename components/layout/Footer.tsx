import Image from "next/image";
import Link from "next/link";
import { identityLink, navigationItems } from "@/data/navigation";
import { brand, siteCopy } from "@/data/site";
import type { Locale } from "@/data/locales";

type FooterProps = { locale: Locale };

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="section-dark relative overflow-hidden border-t border-border">
      <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 border-b border-border pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Image alt="Lynx Division" className="h-auto w-[min(15rem,75vw)] brightness-0 invert md:w-[clamp(15rem,24vw,22.5rem)]" height={140} src={brand.logos.wordmark} width={360} />
            <p className="mt-7 max-w-2xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {locale === "es" ? "Su próxima web puede hacer mucho más que verse bien." : "Your next website can do much more than look good."}
            </p>
            <a className="mt-7 inline-flex min-h-11 items-center rounded-full border border-accent px-5 text-sm font-semibold text-foreground transition hover:bg-accent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={locale === "es" ? "/es/contacto" : "/en/contact"}>
              {locale === "es" ? "Hablar de mi necesidad" : "Discuss my needs"}
            </a>
          </div>

          <nav aria-label={locale === "es" ? "Navegación de pie" : "Footer navigation"} className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-muted sm:grid-cols-3">
            {[...navigationItems, identityLink].map((item) => (
              <Link className="inline-flex min-h-11 items-center border-b border-transparent transition hover:border-accent hover:text-foreground focus-visible:text-foreground" href={item.href[locale]} key={item.key}>
                {item.label[locale]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs leading-5 text-muted md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">{siteCopy.footer[locale]}</p>
          <p>© {new Date().getFullYear()} Lynx Division</p>
        </div>
      </div>
    </footer>
  );
}
