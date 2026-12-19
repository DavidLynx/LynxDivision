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
