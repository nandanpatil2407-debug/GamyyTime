import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock3, Gamepad2, Sparkles, Zap } from "lucide-react";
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
  usePageMeta("Free Online Browser Games", "Play fourteen free browser games on GamyyTime, including Nitro Street Racing, Bubble Blast 3D, Sky Dash Runner, Snake, and Memory Match — no downloads or account needed.");
  const recent = getRecentGames().map((entry) => games.find((game) => game.id === entry.gameId)).filter((game) => game !== undefined).slice(0, 3);
  const featured = [games[0], games[5], games[7]];
  const popular = [games[0], games[4], games[2]];
  const latest = games.slice(-6);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/games${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ""}`);
  };

  return (
    <div className="home-page" data-testid="home-page">
      <section className="hero-section" aria-labelledby="hero-heading" data-testid="hero-section">
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <div className="hero-kicker" data-testid="hero-kicker"><span className="pulse-dot" /> THE ARCADE IS OPEN <span className="hero-kicker-divider" /> 14 FREE GAMES</div>
            <h1 id="hero-heading" data-testid="hero-heading">LEVEL UP<br />YOUR GAMING<br /><span className="hero-emphasis">EXPERIENCE</span></h1>
            <p className="hero-tagline" data-testid="hero-tagline">Your next favorite game is one click away.</p>
            <p className="hero-description" data-testid="hero-description">Jump into quick arcade challenges, clever puzzles, and timeless classics. No downloads, no waiting — just play.</p>
            <form className="hero-search" onSubmit={submitSearch} role="search" data-testid="game-search-form">
              <label className="sr-only" htmlFor="home-game-search">Search games</label>
              <Gamepad2 size={19} aria-hidden="true" />
              <input id="home-game-search" type="search" placeholder="Find your next game..." value={search} onChange={(event) => setSearch(event.target.value)} data-testid="home-game-search-input" />
              <button className="search-submit" type="submit" aria-label="Search games" data-testid="home-game-search-submit"><ArrowRight size={18} /></button>
            </form>
            <div className="hero-ctas">
              <Link to="/games" className="button button-primary hero-play-cta" data-testid="hero-explore-games-cta">Explore Games <ArrowUpRight size={17} /></Link>
              <Link to="/game/snake" className="hero-text-link" data-testid="hero-quick-play-link">Play Neon Snake <ArrowRight size={15} /></Link>
            </div>
            <div className="hero-proof" data-testid="hero-proof-points">
              <span><Zap size={15} /> Instant play</span><span><Gamepad2 size={15} /> No downloads</span><span><Clock3 size={15} /> Any device</span>
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-glow" aria-hidden="true" />
            <div className="hero-visual" aria-label="Original Neon Snake arcade artwork" data-testid="hero-feature-card">
              <div className="hero-visual-topline"><span className="hero-live"><span className="pulse-dot" /> ARCADE FAVORITE</span><span className="hero-visual-index">01 / 14</span></div>
              <div className="hero-art-frame">
                <img className="hero-art-image" src="/assets/hero-arcade.svg" alt="Neon Snake on a glowing purple and cyan arcade board" fetchPriority="high" decoding="async" width="900" height="520" />
                <span className="hero-art-score" aria-hidden="true"><Sparkles size={14} /> +10 points</span>
              </div>
              <div className="hero-visual-caption"><div><span className="eyebrow">YOUR FIRST ROUND IS WAITING</span><h2 data-testid="hero-feature-title">Neon Snake</h2></div><Link to="/game/snake" className="round-arrow" aria-label="Play Neon Snake" data-testid="hero-feature-play"><ArrowUpRight size={21} /></Link></div>
              <span className="hero-side-note" aria-hidden="true">PRESS START</span>
            </div>
            <div className="hero-float-card hero-float-top" aria-hidden="true"><span className="hero-float-icon"><Zap size={16} /></span><span><b>Instant play</b><small>No download needed</small></span></div>
            <div className="hero-float-card hero-float-bottom" aria-hidden="true"><span className="hero-online-dot" /><span><b>14 games</b><small>Ready when you are</small></span></div>
          </div>
        </div>
      </section>

      <div className="wrap home-ad-wrap"><AdSlot location="home" /></div>

      <section className="home-section wrap" id="game-library" aria-labelledby="featured-heading" data-testid="featured-games-section">
        <div className="section-heading-row"><div><span className="eyebrow section-eyebrow">THE ARCADE IS BUZZING</span><h2 id="featured-heading" data-testid="featured-games-heading">Trending <span>now</span></h2></div><Link to="/games" className="arrow-link" data-testid="featured-view-all-link">Browse every game <ArrowUpRight size={16} /></Link></div>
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
        <div className="game-card-grid compact-grid">{latest.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} compact />)}</div>
      </section>

      {recent.length > 0 && <section className="home-section wrap played-section" aria-labelledby="played-heading" data-testid="recently-played-section"><div className="section-heading-row"><div><span className="eyebrow section-eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2 id="played-heading" data-testid="recently-played-heading">Recently <span>played</span></h2></div></div><div className="game-card-grid compact-grid">{recent.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} compact />)}</div></section>}

      <section className="home-bottom-cta wrap" aria-labelledby="bottom-cta-heading" data-testid="bottom-cta-section"><div><span className="eyebrow">YOUR TURN</span><h2 id="bottom-cta-heading" data-testid="bottom-cta-heading">Got a minute?<br /><span>Make it a high score.</span></h2></div><Link to="/games" className="button button-light" data-testid="bottom-cta-play">Find a game <ArrowUpRight size={17} /></Link></section>
      <div className="wrap footer-ad-wrap"><AdSlot location="footer" /></div>
    </div>
  );
}
