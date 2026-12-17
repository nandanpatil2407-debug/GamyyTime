import { Link } from "react-router-dom";
import { ArrowUpRight, Medal, Trophy } from "lucide-react";
import { games } from "@/lib/games";
import { getScores } from "@/lib/localStore";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Leaderboard() {
  usePageMeta("Local Leaderboard", "See your best scores from GamyyTime games. Leaderboard entries are stored only on this device.");
  const scoreMap = getScores();
  const entries = games.flatMap((game) => (scoreMap[game.id] ?? []).map((entry) => ({ ...entry, game }))).sort((a, b) => b.score - a.score).slice(0, 20);
  return (
    <div className="page-content wrap leaderboard-page" data-testid="leaderboard-page">
      <div className="page-kicker" data-testid="leaderboard-kicker">THE ARCADE <span>/</span> YOUR PERSONAL BESTS</div>
      <div className="page-title-row"><div><h1 data-testid="leaderboard-heading">Hall of <span>high scores.</span></h1><p data-testid="leaderboard-description">A little friendly competition, saved right here on your device.</p></div><span className="leaderboard-local-badge" data-testid="leaderboard-local-badge"><Trophy size={16} /> LOCAL SCORES</span></div>
      {entries.length ? <div className="leaderboard-table-wrap" data-testid="leaderboard-results"><table className="leaderboard-table"><thead><tr><th scope="col">Rank</th><th scope="col">Game</th><th scope="col">Player</th><th scope="col">Score</th><th scope="col">Date</th></tr></thead><tbody>{entries.map((entry, index) => <tr key={`${entry.game.id}-${entry.date}-${index}`} data-testid={`leaderboard-row-${index}`}><td><span className={`leaderboard-rank${index < 3 ? " is-medal" : ""}`}>{index < 3 ? <Medal size={17} /> : `#${index + 1}`}</span></td><td><Link to={`/game/${entry.game.id}`} data-testid={`leaderboard-game-link-${index}`}>{entry.game.title}</Link></td><td>{entry.player}</td><td><b className="leaderboard-score">{entry.score}</b></td><td>{new Date(entry.date).toLocaleDateString()}</td></tr>)}</tbody></table></div> : <div className="empty-state leaderboard-empty" data-testid="leaderboard-empty"><span className="empty-state-icon"><Trophy size={21} /></span><h2 data-testid="leaderboard-empty-heading">Your first high score is waiting.</h2><p data-testid="leaderboard-empty-description">Play a round, set a new personal best, and it’ll show up here automatically.</p><Link to="/games" className="button button-primary" data-testid="leaderboard-start-playing">Find a game <ArrowUpRight size={16} /></Link></div>}
      <div className="leaderboard-footnote" data-testid="leaderboard-storage-note">Scores stay in this browser’s local storage. They aren’t uploaded or shared.</div>
    </div>
  );
}