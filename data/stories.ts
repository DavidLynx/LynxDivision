import type { Locale } from "./locales";

const plates: Record<string, [string,string]> = {
  "my-astrology-app": [
    "Carta natal|Datos de nacimiento|Rueda astral|Lectura personal|Relaciones del mapa|Diccionario|Documento|Escritorio y móvil|Carta en el celular|Planes|Recorrido completo",
    "Birth chart|Birth details|Chart wheel|Personal reading|Chart relationships|Dictionary|Document|Desktop and mobile|Mobile chart|Plans|Full journey"],
  commentra: [
    "Comentarios animados|Editor y vista previa|Seis estilos|Conversación|Sobre el video|Pausa entre respuestas|Línea de tiempo|Editor móvil|Variaciones|Exportación|Secuencia de cuadros",
    "Animated comments|Editor and preview|Six styles|Conversation|Video overlay|Reply timing|Timeline|Mobile editor|Variations|Export|Frame sequence"],
  "qr-studio-generator": [
    "QR Studio|Antes de imprimir|Enlace directo|Edición|Color de marca|Vista previa|Versión móvil|Listo para imprimir",
    "QR Studio|Before printing|Direct link|Editing|Brand colours|Preview|Mobile layout|Ready to print"],
  "life-xp": [
    "Resumen diario|Hábitos|Objetivos|Frecuencia|Temporizador|Sesión|Notas|Semana|Rutinas|Recompensas|Versión móvil",
    "Daily overview|Habits|Goals|Frequency|Timer|Session|Notes|Week|Routines|Rewards|Mobile layout"],
  "business-os": [
    "Panel de Bruma|Agenda|Clientes|Seguimiento|Formularios|Catálogo|Historial|Estado de ventas|Cobros|Inventario",
    "Bruma dashboard|Schedule|Customers|Follow-up|Forms|Catalogue|History|Sales status|Payments|Inventory"],
  divinitas: [
    "Portada|Catálogo|Detalle|Selección de producto|Pedido asistido|Tallas|Historias|Escritorio y móvil",
    "Home|Catalogue|Details|Product selection|Assisted order|Sizes|Stories|Desktop and mobile"],
  "yeff-style": [
    "Portada|Balayage|Resultados|Valoración|Selección móvil|Reserva",
    "Home|Balayage|Results|Consultation|Mobile selection|Booking"],
};

export function storyPages(slug: string, locale: Locale) {
  return plates[slug]?.[locale === "es" ? 0 : 1].split("|").map((caption,i)=>({
    src: `/assets/stories/${slug}-${i+1}.webp`, caption, mobile: false,
  })) ?? [];
}

export function demo(slug: string) {
  if (slug === "lynx-beats") return "/assets/edition/lynx-beats.webm";
  return plates[slug] || slug === "pliego" ? `/assets/stories/${slug}.mp4` : null;
}

export const serviceExamples: Record<string, string> = {
  websites: "yeff-style", ecommerce: "divinitas", "business-systems": "business-os",
  "web-apps": "commentra", "digital-products": "pliego", "gaming-experiences": "skyway-rush",
};
