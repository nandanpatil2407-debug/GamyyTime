import { Link } from "react-router-dom";
import { ArrowUpRight, Brain, Clock3, Gamepad2, Zap } from "lucide-react";
import { categories, categoryCovers, games } from "@/lib/games";
import { usePageMeta } from "@/lib/usePageMeta";

const categoryIcons = [Zap, Brain, Gamepad2, Clock3];

export default function Categories() {
  usePageMeta("Game Categories", "Browse free arcade, puzzle, and classic browser games on GamyyTime.");
  return (
    <div className="page-content wrap categories-page" data-testid="categories-page">
      <div className="page-kicker" data-testid="categories-kicker">THE ARCADE <span>/</span> BROWSE BY MOOD</div>
      <div className="page-title-row"><div><h1 data-testid="categories-heading">Choose your <span>kind of fun.</span></h1><p data-testid="categories-description">Quick reflexes, clever thinking, or a little nostalgia — start anywhere.</p></div></div>
      <div className="category-page-grid" data-testid="category-list">
        {categories.map((category, index) => {
          const Icon = categoryIcons[index];
          const count = games.filter((game) => game.category === category.id).length;
          return <Link to={`/games?category=${category.id}`} key={category.id} className={`category-page-card category-tile-${category.id}`} data-testid={`category-card-${category.id}`}><img className="category-card-image" src={categoryCovers[category.id]} alt="" aria-hidden="true" loading="lazy" decoding="async" width="360" height="450" /><span className="category-card-topline"><span className="category-icon-wrap"><Icon size={22} /></span><span className="category-tile-number">0{index + 1}</span></span><span className="category-page-name" data-testid={`category-name-${category.id}`}>{category.name}</span><span className="category-tile-description">{category.description}</span><span className="category-page-bottom"><span>{count} {count === 1 ? "game" : "games"}</span><ArrowUpRight size={17} /></span></Link>;
        })}
        <Link to="/games" className="category-page-card category-tile-all" data-testid="category-card-all"><img className="category-card-image" src="/assets/categories/all-games-category-card.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" width="360" height="450" /><span className="category-card-topline"><span className="category-icon-wrap"><Gamepad2 size={22} /></span><span className="category-tile-number">04</span></span><span className="category-page-name" data-testid="category-name-all">All games</span><span className="category-tile-description">Can’t pick? See everything the arcade has to offer.</span><span className="category-page-bottom"><span>{games.length} games</span><ArrowUpRight size={17} /></span></Link>
      </div>
      <div className="category-bottom-note" data-testid="categories-bottom-note"><span className="pulse-dot" /> No account, no downloads. Just choose and play.</div>
    </div>
  );
}