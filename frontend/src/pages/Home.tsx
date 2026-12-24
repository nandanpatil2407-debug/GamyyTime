import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Clock3, Gamepad2, Sparkles, Zap } from "lucide-react";
import { AdSlot } from "@/components/ads/AdSlot";
import { GameCard } from "@/components/games/GameCard";
import type { GameId } from "@/lib/games";
import { categories, categoryCovers, games } from "@/lib/games";
import { getRecentGames } from "@/lib/localStore";
import { usePageMeta } from "@/lib/usePageMeta";

interface HomeProps {
  favorites: GameId[];
  onToggleFavorite: (id: GameId) => void;
}

export default function Home({ favorites, onToggleFavorite }: HomeProps) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  usePageMeta("Free Online Browser Games", "Play twelve free browser games on GamyyTime, from Sky Dash Runner and Space Shooter to Snake and Memory Match — no downloads or account needed.");
  const recent = getRecentGames().map((entry) => games.find((game) => game.id === entry.gameId)).filter((game) => game !== undefined).slice(0, 3);
  const featured = [games[0], games[1], games[2]];
  const popular = [games[0], games[4], games[2]];
  const latest = games.slice(-6);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/games${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ""}`);
  };

  return (
    <div className="home-page" data-testid="home-page">
      <section className="hero-section wrap" aria-labelledby="hero-heading" data-testid="hero-section">
        <img className="hero-banner-inspiration" src="/assets/categories/gamyytime-hero-banner.webp" alt="" aria-hidden="true" fetchPriority="high" decoding="async" width="1440" height="344" />
        <div className="hero-copy">
          <div className="hero-kicker" data-testid="hero-kicker"><span className="pulse-dot" /> THE ARCADE IS OPEN <span className="hero-kicker-divider" /> 12 FREE GAMES</div>
          <h1 id="hero-heading" data-testid="hero-heading">Welcome to<br /><span className="hero-emphasis">GamyyTime</span></h1>
          <p className="hero-tagline" data-testid="hero-tagline">Unlimited Fun, One Click Away.</p>
          <p className="hero-description" data-testid="hero-description">Big arcade energy. Small loading times. Pick a game, jump right in, and keep your high scores right here.</p>
          <form className="hero-search" onSubmit={submitSearch} role="search" data-testid="game-search-form">
            <label className="sr-only" htmlFor="home-game-search">Search games</label>
            <Gamepad2 size={19} aria-hidden="true" />
            <input id="home-game-search" type="search" placeholder="Find your next game..." value={search} onChange={(event) => setSearch(event.target.value)} data-testid="home-game-search-input" />
            <button className="search-submit" type="submit" aria-label="Search games" data-testid="home-game-search-submit"><ArrowRight size={18} /></button>
          </form>
          <div className="hero-ctas">
            <Link to="/games" className="button button-primary hero-play-cta" data-testid="hero-explore-games-cta">Explore games <ArrowUpRight size={17} /></Link>
            <Link to="/game/snake" className="hero-text-link" data-testid="hero-quick-play-link">Or take a quick lap <ArrowRight size={15} /></Link>
          </div>
          <div className="hero-proof" data-testid="hero-proof-points">
            <span><Zap size={15} /> Instant play</span><span><Gamepad2 size={15} /> No downloads</span><span><Clock3 size={15} /> Any device</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Featured Neon Snake game" data-testid="hero-feature-card" style={{ backgroundImage: "linear-gradient(145deg, rgb(32 28 58 / 94%), rgb(27 24 52 / 82%)), url('/assets/hero-arcade.svg')" }}>
          <div className="hero-visual-topline"><span className="hero-live"><span className="pulse-dot" /> READY TO PLAY</span><span className="hero-visual-index">01 / 12</span></div>
          <div className="hero-orb hero-orb-one" aria-hidden="true" /><div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-showcase-board" aria-hidden="true">
            <span className="showcase-grid-line line-one" /><span className="showcase-grid-line line-two" /><span className="showcase-grid-line line-three" />
            <span className="showcase-snake snake-segment segment-one" /><span className="showcase-snake snake-segment segment-two" /><span className="showcase-snake snake-segment segment-three" /><span className="showcase-snake snake-segment segment-four" /><span className="showcase-snake snake-head" />
            <span className="showcase-food" />
            <span className="showcase-score">+10</span>
          </div>
          <div className="hero-visual-caption"><div><span className="eyebrow">ARCADE PICK</span><h2 data-testid="hero-feature-title">Neon Snake</h2></div><Link to="/game/snake" className="round-arrow" aria-label="Play Neon Snake" data-testid="hero-feature-play"><ArrowUpRight size={21} /></Link></div>
          <span className="hero-side-note" aria-hidden="true">PRESS START</span>
        </div>
        <div className="hero-scroll-note" aria-hidden="true"><ArrowDownRight size={17} /> SCROLL TO PLAY</div>
      </section>

      <div className="wrap home-ad-wrap"><AdSlot location="home" /></div>

      <section className="home-section wrap" id="game-library" aria-labelledby="featured-heading" data-testid="featured-games-section">
        <div className="section-heading-row"><div><span className="eyebrow section-eyebrow">YOUR NEXT FAVORITE</span><h2 id="featured-heading" data-testid="featured-games-heading">Featured <span>games</span></h2></div><Link to="/games" className="arrow-link" data-testid="featured-view-all-link">Browse the arcade <ArrowUpRight size={16} /></Link></div>
        <div className="game-card-grid featured-grid">
          {featured.map((game, index) => <div key={game.id} className={index === 0 ? "featured-card-large" : ""}><GameCard game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} /></div>)}
        </div>
      </section>

      <section className="category-band" aria-labelledby="category-heading" data-testid="home-categories-section">
        <div className="wrap category-band-inner"><div className="category-intro"><span className="eyebrow">PICK YOUR MOOD</span><h2 id="category-heading" data-testid="category-heading">Browse by<br /><span>category</span></h2><p>Something for every kind of break.</p><Link to="/categories" className="arrow-link" data-testid="category-all-link">See all categories <ArrowUpRight size={16} /></Link></div>
          <div className="category-tiles">{categories.map((category, index) => <Link to={`/games?category=${category.id}`} className={`category-tile category-tile-${category.id}`} key={category.id} data-testid={`home-category-${category.id}`}><img className="category-tile-image" src={categoryCovers[category.id]} alt="" aria-hidden="true" loading="lazy" decoding="async" width="360" height="450" /><span className="category-tile-number">0{index + 1}</span><span className="category-tile-title">{category.name}</span><span className="category-tile-description">{category.description}</span><ArrowUpRight size={17} className="category-tile-arrow" /></Link>)}</div>
        </div>
      </section>

      <section className="home-section wrap small-catalog-section" aria-labelledby="popular-heading" data-testid="popular-games-section">
        <div className="section-heading-row"><div><span className="eyebrow section-eyebrow">THE CROWD-PLEASERS</span><h2 id="popular-heading" data-testid="popular-games-heading">Popular <span>games</span></h2></div><span className="section-side-note"><Sparkles size={15} /> No downloads. Just play.</span></div>
        <div className="game-card-grid compact-grid">{popular.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} compact />)}</div>
      </section>

      <section className="home-section recent-section wrap" aria-labelledby="recent-heading" data-testid="recently-added-section">
        <div className="section-heading-row"><div><span className="eyebrow section-eyebrow">FRESH FROM THE ARCADE</span><h2 id="recent-heading" data-testid="recently-added-heading">Recently <span>added</span></h2></div><span className="section-side-note"><Clock3 size={15} /> Always free to play</span></div>
        <div className="game-card-grid compact-grid">
          <article className="game-card game-card-cyan game-card-compact game-card-has-cover" data-testid="game-card-sky-dash-runner">
            <div className="game-card-art" style={{ backgroundImage: "linear-gradient(135deg, rgb(15 20 42 / 74%), rgb(30 24 55 / 58%)), url('/assets/game-card-pattern.svg')" }}>
              <span className="game-card-index">ARCADE</span>
              <img className="game-cover-image" src="/assets/games/sky-dash-runner-cover.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1200" height="675" />
            </div>
            <div className="game-card-copy">
              <div className="game-card-title-line"><h3 data-testid="game-card-title-sky-dash-runner">Sky Dash Runner</h3></div>
              <p data-testid="game-card-description-sky-dash-runner">Dash through a neon skyline, dodge hazards, and collect coins and power-ups in this 3D endless runner.</p>
              <a href="/games/sky-dash-runner/index.html" className="game-card-play" data-testid="game-card-play-sky-dash-runner"><span>Play now</span><span aria-hidden="true">↗</span></a>
            </div>
          </article>
          {latest.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} compact />)}
        </div>
      </section>

      {recent.length > 0 && <section className="home-section wrap played-section" aria-labelledby="played-heading" data-testid="recently-played-section"><div className="section-heading-row"><div><span className="eyebrow section-eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2 id="played-heading" data-testid="recently-played-heading">Recently <span>played</span></h2></div></div><div className="game-card-grid compact-grid">{recent.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} compact />)}</div></section>}

      <section className="home-bottom-cta wrap" aria-labelledby="bottom-cta-heading" data-testid="bottom-cta-section"><div><span className="eyebrow">YOUR TURN</span><h2 id="bottom-cta-heading" data-testid="bottom-cta-heading">Got a minute?<br /><span>Make it a high score.</span></h2></div><Link to="/games" className="button button-light" data-testid="bottom-cta-play">Find a game <ArrowUpRight size={17} /></Link></section>
      <div className="wrap footer-ad-wrap"><AdSlot location="footer" /></div>
    </div>
  );
}
