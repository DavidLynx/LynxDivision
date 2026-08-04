import Image from "next/image";
import type { Locale } from "@/data/locales";
import { brand } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function StudioTeaserSection({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-border px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <Image alt="Lynx Division" className="h-auto w-full max-w-sm object-contain" height={154} src={brand.logos.full} width={400} />
        <div>
          <p className="font-mono text-xs uppercase text-accent">{locale === "es" ? "El estudio" : "The studio"}</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{locale === "es" ? "Su necesidad se mantiene en el centro de cada decisión." : "Your needs stay at the center of every decision."}</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{locale === "es" ? "Juan David Suárez dirige Lynx Division junto a un equipo pequeño con experiencia en programación, operación empresarial, recursos humanos y artes visuales." : "Juan David Suárez leads Lynx Division with a small team experienced in programming, business operations, human resources and the visual arts."}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={locale === "es" ? "/es/nosotros" : "/en/about"}>{locale === "es" ? "Conocer cómo trabajamos" : "See how we work"}</Button>
            <Button href={locale === "es" ? "/es/identidad" : "/en/identity"} variant="secondary">{locale === "es" ? "Conocer la identidad" : "Discover the identity"}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
