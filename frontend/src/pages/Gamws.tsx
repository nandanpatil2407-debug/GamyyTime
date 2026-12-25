import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { GameCard } from "@/components/games/GameCard";
import { games } from "@/lib/games";
import type { GameId } from "@/lib/games";
import { usePageMeta } from "@/lib/usePageMeta";

interface GamesProps { favorites: GameId[]; onToggleFavorite: (id: GameId) => void }

export default function Games({ favorites, onToggleFavorite }: GamesProps) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "all";
  const favoritesOnly = params.get("view") === "favorites";
  const sort = params.get("sort") ?? "featured";
  usePageMeta("All Games", "Explore every free GamyyTime browser game. Search arcade action, logic puzzles, and retro classics to find your next quick-play favorite.");

  const filtered = useMemo(() => {
    const matches = games.filter((game) => {
    const matchesSearch = `${game.title} ${game.description} ${game.categoryLabel}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" || game.category === category;
    return matchesSearch && matchesCategory && (!favoritesOnly || favorites.includes(game.id));
    });
    if (sort === "name") return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "difficulty") {
      const rank = { Easy: 1, Medium: 2, Hard: 3 };
      return [...matches].sort((a, b) => rank[a.difficulty] - rank[b.difficulty]);
    }
    return matches;
  }, [query, category, favoritesOnly, favorites, sort]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all" || value === "") next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <div className="page-content wrap" data-testid="games-page">
      <div className="page-kicker" data-testid="games-kicker">THE ARCADE <span>/</span> GAME LIBRARY</div>
      <div className="page-title-row"><div><h1 data-testid="games-page-heading">Find your next <span>favorite.</span></h1><p data-testid="games-page-description">Thirteen browser games, from quick arcade rounds to familiar classics. Pick one and you’re already playing.</p></div><span className="game-count-badge" data-testid="games-count">{filtered.length} {filtered.length === 1 ? "game" : "games"}</span></div>
      <div className="catalog-toolbar">
        <label className="catalog-search"><Search size={17} /><span className="sr-only">Search games</span><input type="search" value={query} onChange={(event) => updateParam("q", event.target.value)} placeholder="Search games..." data-testid="games-search-input" />{query && <button type="button" onClick={() => updateParam("q", "")} aria-label="Clear search" data-testid="games-search-clear"><X size={15} /></button>}</label>
        <label className="catalog-sort"><span className="sr-only">Sort games</span><select value={sort} onChange={(event) => updateParam("sort", event.target.value)} aria-label="Sort games" data-testid="games-sort">
          <option value="featured">Featured</option>
          <option value="name">Name A-Z</option>
          <option value="difficulty">Difficulty</option>
        </select></label>
        <div className="catalog-filters" role="group" aria-label="Filter by category" data-testid="game-category-filters">
          {[{ id: "all", label: "All games" }, { id: "arcade", label: "Arcade" }, { id: "puzzle", label: "Puzzle" }, { id: "classic", label: "Classics" }].map((filter) => <button key={filter.id} className={`filter-chip${category === filter.id ? " is-active" : ""}`} type="button" aria-pressed={category === filter.id} onClick={() => updateParam("category", filter.id)} data-testid={`filter-category-${filter.id}`}>{filter.label}</button>)}
          <button className={`filter-chip favorites-filter${favoritesOnly ? " is-active" : ""}`} type="button" aria-pressed={favoritesOnly} onClick={() => updateParam("view", favoritesOnly ? "" : "favorites")} data-testid="filter-favorites">Favorites <span>{favorites.length}</span></button>
        </div>
      </div>
      {filtered.length ? <div className="game-card-grid catalog-grid" data-testid="games-results">{filtered.map((game) => <GameCard key={game.id} game={game} favorite={favorites.includes(game.id)} onToggleFavorite={onToggleFavorite} />)}</div> : <div className="empty-state" data-testid="games-empty-state"><span className="empty-state-icon"><Search size={21} /></span><h2 data-testid="games-empty-heading">No games found</h2><p data-testid="games-empty-description">{favoritesOnly ? "Save a game with the bookmark button and it will show up here." : "Try a different search or browse all of the arcade."}</p><button type="button" className="button button-secondary" onClick={() => { setParams(new URLSearchParams()); }} data-testid="games-clear-filters">Clear filters</button></div>}
      <div className="catalog-footnote" data-testid="games-local-storage-note"><span>All games run in your browser.</span> Favorites and scores stay on this device. <Link to="/privacy" data-testid="games-privacy-link">How that works <span aria-hidden="true">↗</span></Link></div>
    </div>
  );
}