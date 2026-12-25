import type { LucideIcon } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { Bookmark, Brain, Crosshair, Grid2X2, Lightbulb, PartyPopper, Rocket, Shield, Target, Worm, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import type { Game, GameId } from "@/lib/games";

const gameIcons: Record<GameId, LucideIcon> = {
  snake: Worm,
  "memory-match": Brain,
  "tic-tac-toe": Grid2X2,
  "guess-the-number": Lightbulb,
  "whack-a-mole": Target,
  "sky-gunner": Rocket,
  "sky-dash-runner": Rocket,
  "bubble-blast-3d": Target,
  "space-shooter": Rocket,
  "target-practice": Crosshair,
  "balloon-pop": PartyPopper,
  invaders: Zap,
  "turret-defense": Shield,
};

const gameCovers: Partial<Record<GameId, string>> = {
  "whack-a-mole": "/assets/games/whack-a-mole-thumbnail.png",
  "guess-the-number": "/assets/games/guess-the-number-thumbnail.png",
  "memory-match": "/assets/games/memory-match-thumbnail.png",
  "tic-tac-toe": "/assets/games/tic-tac-toe-thumbnail.png",
  snake: "/assets/games/snake-thumbnail.png",
  "sky-gunner": "/games/sky-gunner/assets/sky-gunner-game-thumbnail.png",
  "sky-dash-runner": "/assets/games/sky-dash-runner-cover.svg",
  "bubble-blast-3d": "/assets/games/bubble-blast-3d-cover.svg",
  "space-shooter": "/assets/games/space-shooter-cover.svg",
  "target-practice": "/assets/games/target-practice-cover.svg",
  "balloon-pop": "/assets/games/balloon-pop-cover.svg",
  invaders: "/assets/games/invaders-cover.svg",
  "turret-defense": "/assets/games/turret-defense-cover.svg",
};

interface GameCardProps {
  game: Game;
  favorite: boolean;
  onToggleFavorite: (id: GameId) => void;
  compact?: boolean;
}

export function GameCard({ game, favorite, onToggleFavorite, compact = false }: GameCardProps) {
  const Icon = gameIcons[game.id];
  const cover = gameCovers[game.id];
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    cardRef.current?.style.setProperty("--tilt-x", "0deg");
    cardRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article ref={cardRef} onPointerMove={handlePointerMove} onPointerLeave={resetTilt} className={`game-card game-card-${game.accent}${compact ? " game-card-compact" : ""}${cover ? " game-card-has-cover" : ""}`} data-testid={`game-card-${game.id}`}>
      <div className="game-card-art" data-testid={`game-card-art-${game.id}`} style={{ backgroundImage: `linear-gradient(135deg, rgb(15 20 42 / 74%), rgb(30 24 55 / 58%)), url('/assets/game-card-pattern.svg')` }}>
        <span className="game-card-index" data-testid={`game-card-category-${game.id}`}>{game.categoryLabel}</span>
        {cover && <img className="game-cover-image" src={cover} alt="" aria-hidden="true" />}
        <span className="game-icon-orbit" aria-hidden="true"><Icon size={compact ? 28 : 37} strokeWidth={1.7} /></span>
        <span className="game-art-lines" aria-hidden="true" />
        <button
          className={`favorite-toggle${favorite ? " is-favorite" : ""}`}
          type="button"
          aria-label={`${favorite ? "Remove" : "Add"} ${game.title} ${favorite ? "from" : "to"} favorites`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(game.id)}
          data-testid={`favorite-toggle-${game.id}`}
        ><Bookmark size={17} fill={favorite ? "currentColor" : "none"} /></button>
        <span className="game-art-word" aria-hidden="true">{game.id === "snake" ? "SCORE UP" : game.id === "memory-match" ? "FLIP IT" : game.id === "tic-tac-toe" ? "YOUR MOVE" : game.id === "guess-the-number" ? "THINK FAST" : game.id === "sky-gunner" ? "LOCK ON" : game.id === "space-shooter" ? "BLAST OFF" : game.id === "target-practice" ? "BULLSEYE" : game.id === "balloon-pop" ? "POP!" : game.id === "invaders" ? "WAVE INBOUND" : game.id === "turret-defense" ? "HOLD THE LINE" : "GO! GO!"}</span>
      </div>
      <div className="game-card-copy">
        <div className="game-card-title-line">
          <h3 data-testid={`game-card-title-${game.id}`}>{game.title}</h3>
          {!compact && <span className="game-difficulty" data-testid={`game-card-difficulty-${game.id}`}>{game.difficulty}</span>}
        </div>
        <p data-testid={`game-card-description-${game.id}`}>{game.description}</p>
        <Link to={game.launchUrl ?? `/game/${game.id}`} reloadDocument={Boolean(game.launchUrl)} className="game-card-play" data-testid={`game-card-play-${game.id}`}>
          <span>Play now</span><span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}