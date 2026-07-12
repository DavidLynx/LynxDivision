import Image from "next/image";
import Link from "next/link";
import { identityLink, navigationItems } from "@/data/navigation";
import { brand, siteCopy } from "@/data/site";
import type { Locale } from "@/data/locales";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="section-dark border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div>
          <span className="inline-flex bg-[color:#fff] p-3">
            <Image
              alt="Lynx Division"
              className="h-auto w-full max-w-[16rem] object-contain"
              height={128}
              src={brand.logos.full}
              width={260}
            />
          </span>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            {siteCopy.footer[locale]}
          </p>
        </div>
        <nav
          aria-label={locale === "es" ? "Navegacion de pie" : "Footer navigation"}
          className="grid grid-cols-2 gap-3 text-sm text-muted sm:grid-cols-3"
        >
          {[...navigationItems, identityLink].map((item) => (
            <Link
              className="inline-flex min-h-10 items-center transition hover:text-foreground"
              href={item.href[locale]}
              key={item.key}
            >
              {item.label[locale]}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
