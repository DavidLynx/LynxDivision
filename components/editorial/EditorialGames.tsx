import { GameReel } from "./GameReel";
import { projectViews } from "@/data/projectViews";
import Image from "next/image";
import Link from "next/link";
import { statusLabels, type Locale } from "@/data/locales";
import { portfolioCategory, portfolioProjects } from "@/data/portfolio";
import { gamesPath, projectPath } from "@/lib/routes";
import { PortfolioShell } from "./PortfolioShell";
import { GamesStory } from "./StudioStories";

export function EditorialGames({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const games = portfolioProjects.filter((project) => portfolioCategory(project) === "games");
  return (
    <PortfolioShell current="games" locale={locale} pathname={gamesPath(locale)}>
      <div className="ed-width studio-games-page">
        <header className="ed-intro ed-work-intro">
          <h1>{es ? "Juegos y desarrollo" : "Games & development"}</h1>
          <div className="ed-intro-aside"><p>{es ? "Narrativa, simulación y estrategia. Explora cómo construyo sus mundos y las interfaces con las que se juegan." : "Narrative, simulation and strategy. Explore how I build their worlds and the interfaces people play through."}</p></div>
        </header>
        <section className="game-lab">
          <svg viewBox="0 0 260 200" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="bevel">
            <path d="M32 11 90 44 167 38 226 8 213 75 239 101 214 107 194 154 134 189 60 154 41 116 19 113 48 72Z"/>
            <path d="M37 75 206 62 218 89 193 119 149 120 130 103 110 125 64 130 40 109Z" fill="currentColor"/>
            <path d="M69 100h32m-16-16v32m72-16 10-10m10 0 10-10" stroke="#111210" strokeWidth="10"/>
            <path d="m108 144 22 9 22-13M61 36l15 33m122-37-12 31"/>
          </svg>
          <div><h2>{es?"Del personaje a la partida":"From character to gameplay"}</h2>
          <p>{es?"Elige una especialidad para ver cómo la aplico. Los juegos de esta colección son conceptos y prototipos.":"Choose a discipline to see how I apply it. These games are concepts and prototypes."}</p>
          {[
            ["Personajes y dirección de arte","Characters and art direction","Diseño siluetas, expresiones y diálogos para que el jugador reconozca a cada personaje incluso en una pantalla vertical. Conoce a Berta en Aftertown.","I design silhouettes, expressions and dialogue that make characters recognisable even on a narrow screen. Meet Berta in Aftertown.","aftertown"],
            ["Automatización y simulación","Automation and simulation","Defino reglas para que los objetos reaccionen entre sí. En Factory Protocol, los robots conectan estaciones y el panel muestra dónde se detiene la producción.","I design rules that let objects react to each other. In Factory Protocol, robots connect stations and the interface shows where production stops.","factory-protocol"],
            ["Cuentas y juego en línea","Accounts and online play","Diseño perfiles, guardado de progreso y sincronización con servidores activos. Astropunk ilustra cómo presentar recursos y misiones al volver a una partida.","I design accounts, progress saves and synchronisation with live servers. Astropunk illustrates how returning players can review resources and missions.","astropunk"]
          ].map(([label,en,copy,english,slug])=><details key={slug} name="disciplines"><summary>{es?label:en}</summary><p>{es?copy:english}</p><a href={"#game-"+slug}>{es?"Ver el prototipo":"See prototype"} ↓</a></details>)}
          <Link className="edition-link" href={(es?"/es/precios":"/en/pricing")+"?plan=gaming-experiences"}>{es?"Planear un prototipo":"Plan a prototype"} ↗</Link></div>
        </section>
        <nav className="studio-jumps" aria-label={es ? "Saltar a un juego" : "Jump to a game"}>
          {games.map((game) => <a key={game.slug} href={`#game-${game.slug}`}>{game.title}</a>)}
        </nav>
        <div className="studio-game-list">
          {games.map((game, index) => (
            <article className={`studio-game-feature studio-item-${game.slug}`} id={`game-${game.slug}`} key={game.slug}>
              <GameReel locale={locale} slug={game.slug} title={game.title} cover={game.coverImage} first={index===0} />
              <div className="studio-game-detail">
                <p className="studio-project-label">{statusLabels[game.status][locale]}</p>
                <h2>{game.title}</h2>
                <p>{game.description[locale]}</p>
                <p>{game.impact[locale]}</p>
                <div className="ed-actions">
                  <Link className="ed-button" href={projectPath(locale, game.slug)}>{es ? "Ver el caso" : "Read the case"}</Link>
                  {game.liveUrl ? <a className="ed-button ed-primary" href={game.liveUrl} target="_blank" rel="noreferrer">{es ? "Abrir demo" : "Open demo"} ↗</a> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
        <section className="game-wall">
          <h2>{es ? "Dentro de los juegos" : "Inside the games"}</h2>
          <div>{[1,2,0].flatMap(i=>games.map(game=>{
            const view = projectViews(game.slug,locale)[i];
            return view && <Link key={view.src} href={projectPath(locale,game.slug)}>
              <Image src={view.src} width={480} height={300} alt={game.title + ": " + view.caption} unoptimized />
              <span>{game.title}</span>
            </Link>;
          }))}</div>
        </section>
        <GamesStory locale={locale} />
      </div>
    </PortfolioShell>
  );
}
