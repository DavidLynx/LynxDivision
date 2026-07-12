import Image from "next/image";
import type { Locale } from "@/data/locales";
import { brand } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function IdentitySection({ locale }: { locale: Locale }) {
  const symbols = [
    { es: "El ojo", en: "The eye", esText: "Representa observacion, enfoque y la capacidad de detectar lo que importa.", enText: "Represents observation, focus and the ability to see what matters." },
    { es: "La Y", en: "The Y", esText: "Aparece dentro de la geometria del simbolo y conecta visualmente el nombre Lynx.", enText: "Appears within the symbol geometry and connects the mark to the Lynx name." },
    { es: "La nariz felina", en: "The feline nose", esText: "La forma central mantiene el origen animal del isotipo sin convertirlo en una ilustracion literal.", enText: "The central shape keeps the animal origin of the mark without turning it into a literal illustration." },
    { es: "La dirección ascendente", en: "The upward direction", esText: "La estructura avanza con tensión controlada: movimiento, progreso y precisión.", enText: "The structure moves upward with controlled tension: movement, progress and precision." },
  ];

  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={locale === "es" ? "El nombre nace del lince: un animal asociado con visión, observación, agilidad y precisión. El sistema traduce esas ideas a una marca útil en web, producto y formatos pequeños." : "The name comes from the lynx: an animal associated with vision, observation, agility and precision. The system translates those ideas into a mark that works across web, product and small formats."}
          eyebrow="Why Lynx?"
          locale={locale}
          title={locale === "es" ? "Una identidad construida alrededor de la visión precisa." : "An identity built around precise vision."}
        />
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid min-h-[24rem] place-items-center rounded-[1rem] border border-border bg-surface p-8 shadow-[var(--shadow-soft)]">
            <Image alt={locale === "es" ? "Isotipo oficial de Lynx Division" : "Official Lynx Division symbol"} className="h-auto w-full max-w-xs object-contain" height={420} src={brand.logos.icon} width={420} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {symbols.map((symbol, index) => (
              <article className="rounded-[0.85rem] border border-border bg-surface/85 p-5" key={symbol.en}>
                <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-semibold">{locale === "es" ? symbol.es : symbol.en}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{locale === "es" ? symbol.esText : symbol.enText}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-8 border-y border-border py-10 lg:grid-cols-2 lg:items-center">
          <Image alt="Lynx Division" className="h-auto w-full max-w-lg object-contain" height={210} src={brand.logos.full} width={560} />
          <div>
            <p className="text-3xl font-semibold md:text-5xl">Design × Code × Impact</p>
            <p className="mt-5 font-mono text-sm uppercase text-accent">Focused vision. Precise solutions.</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{locale === "es" ? "La firma resume el enfoque del estudio: entender el problema, elegir una direccion clara y construir una solucion que pueda usarse y mantenerse." : "The signature summarizes the studio approach: understand the problem, choose a clear direction and build a solution that can be used and maintained."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
