import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Bookmark, RotateCcw, Trophy } from "lucide-react";
import { AdSlot } from "@/components/ads/AdSlot";
import { GamePlay } from "@/components/games/GamePlay";
import { GameCard } from "@/components/games/GameCard";
import { getBestScore, getTopScores, recordRecentGame, recordScore } from "@/lib/localStore";
import type { ScoreEntry } from "@/lib/localStore";
import { getGame, games } from "@/lib/games";
import type { GameId } from "@/lib/games";
import { usePageMeta } from "@/lib/usePageMeta";

interface GamePageProps { favorites: GameId[]; onToggleFavorite: (id: GameId) => void }

const instructions: Record<GameId, { title: string; steps: string[]; control: string }> = {
  snake: { title: "How to play", steps: ["Steer into the glowing dot to grow.", "Avoid the walls and your own tail.", "Each dot adds 10 points to your run."], control: "Arrow keys or WASD · Touch pad on mobile" },
  "memory-match": { title: "How to play", steps: ["Flip any two cards to reveal their icons.", "Keep matching pairs face-up.", "Find every pair in as few moves as you can."], control: "Tap or click · Keyboard accessible" },
  "tic-tac-toe": { title: "How to play", steps: ["Two players share the same board.", "Take turns placing X and O.", "Line up three marks to win the round."], control: "Tap or click a square" },
  "guess-the-number": { title: "How to play", steps: ["A secret number is between 1 and 100.", "Enter a whole-number guess.", "Use higher or lower clues to solve it in 10 tries."], control: "Type a number · Press Enter or tap Guess" },
  "whack-a-mole": { title: "How to play", steps: ["Start the 30-second round.", "Tap a mole as soon as it pops up.", "Every hit earns 10 points."], control: "Tap or click · Touch-friendly targets" },
  "sky-gunner": { title: "How to play", steps: ["Steer your fighter through incoming alien waves; your ship fires automatically.", "Collect triple-shot, shield, and extra-life power-ups.", "Defeat bosses and survive as long as you can to raise your score."], control: "Drag or point · Arrow keys/WASD · Space to start · P to pause" },
  "space-shooter": { title: "How to play", steps: ["Move your fighter to line up with the descending ships.", "Your ship fires automatically while you dodge incoming enemies.", "Keep enemies from reaching you to build the highest score."], control: "Arrow keys or drag to move · Auto-fire" },
  "target-practice": { title: "How to play", steps: ["Tap or click each target before it shrinks away.", "Targets appear in changing positions around the canvas.", "Score as many hits as you can in 30 seconds."], control: "Tap or click targets · 30-second round" },
  "balloon-pop": { title: "How to play", steps: ["Tap or click balloons as they rise through the screen.", "A missed balloon costs one of your three chances.", "Pop as many as possible before three escape."], control: "Tap or click balloons · Three misses end the round" },
  invaders: { title: "How to play", steps: ["Move left and right to line up beneath the formation.", "Hold Space or press on the game to fire.", "Clear all invaders and survive the faster waves."], control: "Arrow keys or drag · Hold Space or press to fire" },
  "turret-defense": { title: "How to play", steps: ["Aim from the center toward enemies approaching from the edge.", "Hold your pointer or finger down to fire continuously.", "Stop enemies reaching the center before you lose all chances."], control: "Aim with mouse or touch · Hold to fire" },
};

export default function GamePage({ favorites, onToggleFavorite }: GamePageProps) {
  const { slug } = useParams();
  const game = getGame(slug);
  const navigate = useNavigate();
  const [restartKey, setRestartKey] = useState(0);
  const [bestScore, setBestScore] = useState(game ? getBestScore(game.id) : 0);
  const [scores, setScores] = useState<ScoreEntry[]>(game ? getTopScores(game.id) : []);
  usePageMeta(game ? game.title : "Game not found", game ? game.description : "This game could not be found in the GamyyTime arcade.");

  useEffect(() => {
    if (game) recordRecentGame(game.id);
  }, [game]);

  if (!game) return <div className="page-content wrap" data-testid="game-not-found"><div className="page-kicker">GAME NOT FOUND</div><h1 data-testid="game-not-found-heading">That game isn’t in this arcade.</h1><Link to="/games" className="button button-primary" data-testid="game-not-found-back">Back to all games</Link></div>;

  const handleScore = (score: number) => {
    if (score <= 0) return;
    recordScore(game.id, score);
    setScores(getTopScores(game.id));
    setBestScore(Math.max(getBestScore(game.id), score));
  };
  const tips = instructions[game.id];
  const nextGames = games.filter((item) => item.id !== game.id).slice(0, 2);
  const isFavorite = favorites.includes(game.id);

  return (
    <div className="game-page wrap" data-testid="game-page">
      <div className="game-page-topline"><Link to="/games" className="back-link" data-testid="game-back-button"><ArrowLeft size={16} /> Back to games</Link><span className="page-kicker" data-testid="game-page-category">{game.categoryLabel}</span></div>
      <div className="game-page-grid">
        <section className={`game-stage game-stage-${game.accent}`} aria-labelledby="game-title" data-testid="game-stage">
          <div className="game-stage-heading"><div><h1 id="game-title" data-testid="game-title">{game.title}</h1><p data-testid="game-description">{game.description}</p></div><div className="game-stage-actions"><button type="button" className={`icon-button game-favorite-button${isFavorite ? " is-favorite" : ""}`} onClick={() => onToggleFavorite(game.id)} aria-label={`${isFavorite ? "Remove from" : "Add to"} favorites`} aria-pressed={isFavorite} data-testid="game-favorite-toggle"><Bookmark size={17} fill={isFavorite ? "currentColor" : "none"} /></button><button type="button" className="icon-button game-reset-button" onClick={() => setRestartKey((key) => key + 1)} aria-label="Restart game" title="Restart game" data-testid="game-restart-button"><RotateCcw size={17} /></button></div></div>
          <div className="game-stage-body" data-testid="game-stage-body"><GamePlay key={`${game.id}-${restartKey}`} gameId={game.id} onScore={handleScore} /></div>
          <div className="game-stage-bottom"><span data-testid="game-controls-hint">{tips.control}</span><span className="game-best-score" data-testid="game-best-score"><Trophy size={14} /> Best <b>{bestScore}</b></span></div>
        </section>
        <aside className="game-sidebar" data-testid="game-sidebar">
          <section className="sidebar-panel instruction-panel" aria-labelledby="instruction-title" data-testid="game-instructions-panel"><span className="eyebrow">QUICK GUIDE</span><h2 id="instruction-title" data-testid="game-instructions-heading">{tips.title}</h2><ol>{tips.steps.map((step, index) => <li key={step} data-testid={`game-instruction-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol></section>
          <section className="sidebar-panel local-leaderboard" aria-labelledby="local-scores-title" data-testid="local-leaderboard-panel"><div className="sidebar-title-row"><div><span className="eyebrow">ON THIS DEVICE</span><h2 id="local-scores-title" data-testid="local-leaderboard-heading">High scores</h2></div><Trophy size={19} aria-hidden="true" /></div>{scores.length ? <ol className="score-list" data-testid="local-score-list">{scores.slice(0, 5).map((entry, index) => <li key={`${entry.date}-${index}`} data-testid={`local-score-entry-${index}`}><span className="score-rank">0{index + 1}</span><span>{entry.player}</span><b>{entry.score}</b></li>)}</ol> : <p className="score-empty" data-testid="local-score-empty">Finish a round to add your first score to the local hall of fame.</p>}<span className="local-only-note" data-testid="local-score-note">Scores are stored only in this browser.</span></section>
          <div className="game-next-block" data-testid="more-games-panel"><span className="eyebrow">KEEP THE STREAK</span><h2 data-testid="more-games-heading">Play something else</h2>{nextGames.map((item) => <GameCard key={item.id} game={item} favorite={favorites.includes(item.id)} onToggleFavorite={onToggleFavorite} compact />)}<button className="text-button view-all-games" type="button" onClick={() => navigate("/games")} data-testid="game-view-all-link">All games <ArrowLeft size={14} className="arrow-reverse" /></button></div>
        </aside>
      </div>
      <AdSlot location="game" />
    </div>
  );
}