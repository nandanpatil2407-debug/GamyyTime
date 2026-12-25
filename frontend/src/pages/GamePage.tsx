import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Bookmark, Hand, Keyboard, Lightbulb, MousePointer2, RotateCcw, Target, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AdSlot } from "@/components/ads/AdSlot";
import { GamePlay } from "@/components/games/GamePlay";
import { GameCard } from "@/components/games/GameCard";
import { getBestScore, getTopScores, recordRecentGame, recordScore } from "@/lib/localStore";
import type { ScoreEntry } from "@/lib/localStore";
import { getGame, games } from "@/lib/games";
import type { GameId } from "@/lib/games";
import { gameCovers } from "@/lib/gameCovers";
import { usePageMeta } from "@/lib/usePageMeta";

interface GamePageProps { favorites: GameId[]; onToggleFavorite: (id: GameId) => void }

interface GameInstructions {
  introduction: string;
  about: string;
  steps: string[];
  keyboard: string;
  mouse: string;
  touch: string;
  objective: string;
  tips: string[];
  scoring: string;
  ending: string;
}

const instructions: Record<GameId, GameInstructions> = {
  snake: {
    introduction: "Guide your growing snake around the neon board and see how long you can last.",
    about: "Neon Snake takes place on a 14-by-14 grid. Food appears in open spaces, and your snake moves continuously in its current direction.",
    steps: ["Start or resume the run.", "Steer into the glowing food to grow.", "Avoid the board edges and your own body.", "Restart after a crash to try for a higher score."],
    keyboard: "Use the Arrow keys or W, A, S, D to steer. Press Space or P to pause.",
    mouse: "There are no mouse-specific gameplay controls.",
    touch: "Use the on-screen direction pad to steer and its pause button to pause or resume.",
    objective: "Eat as much food as you can without crashing.",
    tips: ["Plan turns before the snake reaches a corner.", "Leave yourself room to turn instead of circling tightly."],
    scoring: "Each food adds 10 points.",
    ending: "The run ends when the snake hits a wall or its own body. There is no separate win condition.",
  },
  "memory-match": {
    introduction: "Turn over cards, remember where each icon is, and uncover all six pairs.",
    about: "The board has twelve face-down cards containing six matching pairs. Two cards make one move; matched pairs stay face-up.",
    steps: ["Choose a card to reveal its icon.", "Choose another card to look for its match.", "Remember mismatched card locations as they turn back over.", "Find all six pairs to finish the round."],
    keyboard: "Use Tab to reach a card, then press Enter or Space to reveal it. There are no dedicated game keys.",
    mouse: "Click a card to turn it over.",
    touch: "Tap a card to turn it over.",
    objective: "Find every pair in as few moves and as little time as you can.",
    tips: ["Take a moment to remember each revealed icon and its position.", "Scan for known matches before revealing new cards."],
    scoring: "Finishing awards a performance score based on your moves and elapsed time.",
    ending: "The round ends when every pair is matched. There is no losing condition; the timer starts with your first card.",
  },
  "tic-tac-toe": {
    introduction: "Challenge another player on the same board and try to connect three marks.",
    about: "This is a two-player, local game on a 3-by-3 grid. X takes the first turn and players alternate placing marks in empty squares.",
    steps: ["X chooses an empty square to make the first move.", "O chooses an empty square, then players keep taking turns.", "Make a line of three horizontally, vertically, or diagonally to win.", "Start a new round after a win or a draw."],
    keyboard: "Use Tab to reach a square and press Enter or Space to place your mark. There are no dedicated game keys.",
    mouse: "Click an empty square to place your mark.",
    touch: "Tap an empty square to place your mark.",
    objective: "Make a line of three of your marks before the other player does.",
    tips: ["Take the center or a corner when available.", "Block the other player if they are one move from a line."],
    scoring: "A round win awards 100 points for X or 75 for O. A draw adds no points; the scoreboard tracks round wins and draws.",
    ending: "A player wins by completing a line of three. If all nine squares fill without a line, the round is a draw.",
  },
  "guess-the-number": {
    introduction: "Use higher-or-lower clues to find the hidden number in ten guesses or fewer.",
    about: "Each round chooses a whole number from 1 to 100. After every incorrect guess, the game tells you whether the secret is higher or lower.",
    steps: ["Enter a whole number from 1 to 100.", "Submit the guess and read the higher-or-lower clue.", "Use the clue to narrow the possible range.", "Find the secret before using all ten guesses."],
    keyboard: "Type a number in the input and press Enter to submit it.",
    mouse: "Click the number field, then click Guess to submit.",
    touch: "Tap the number field to open the numeric keypad, then tap Guess.",
    objective: "Identify the secret number within ten guesses.",
    tips: ["Start near the middle of the range.", "Use each clue to discard half of the remaining possibilities."],
    scoring: "A correct answer earns 120 points, reduced by 10 for each earlier guess, with a minimum of 10.",
    ending: "The round ends when you guess correctly or make ten incorrect guesses. A correct answer wins; running out of guesses reveals the number.",
  },
  "whack-a-mole": {
    introduction: "React quickly and tap the mole whenever it pops up during the 30-second round.",
    about: "A mole appears in one of nine holes and moves on quickly. Only hitting the currently raised mole adds points.",
    steps: ["Start the round to begin the 30-second timer.", "Watch the nine holes for the raised mole.", "Click or tap it before it ducks away.", "Keep playing until time runs out."],
    keyboard: "There are no dedicated gameplay keys. Use Tab and Enter or Space to activate the start and restart buttons.",
    mouse: "Click the hole where the mole is currently showing.",
    touch: "Tap the hole where the mole is currently showing.",
    objective: "Score as many successful hits as possible before the timer reaches zero.",
    tips: ["Keep your eyes on the whole grid rather than one hole.", "Aim only at the mole that is raised right now."],
    scoring: "Each successful hit earns 10 points. Empty-hole clicks do not remove points.",
    ending: "The round ends after 30 seconds. There is no separate win condition.",
  },
  "sky-gunner": {
    introduction: "Fly through alien waves, collect power-ups, and take on the bosses for a high score.",
    about: "Your fighter fires automatically while enemies attack in increasingly difficult waves. Pickups can add temporary triple-shot, a shield, or an extra life.",
    steps: ["Launch the game from the playfield.", "Steer to avoid enemies and their shots while your ship auto-fires.", "Fly into power-ups to collect them.", "Survive enemy waves and boss encounters for as long as possible."],
    keyboard: "Use Arrow keys or W, A, S, D to move. Press Space or Enter to launch or resume; press P or Escape to pause.",
    mouse: "Move or drag over the playfield to steer. Use the Pause button to pause or resume.",
    touch: "Drag across the playfield to steer. Tap the playfield to launch or resume, or use the on-screen Pause button.",
    objective: "Survive for as long as possible and build the highest score.",
    tips: ["Keep moving to avoid enemy fire.", "Collect power-ups when it is safe, especially extra lives before a boss."],
    scoring: "Enemy points vary by type: 10, 15, or 30; bosses award 300. Quick successive kills build a combo multiplier.",
    ending: "The run ends when all lives are lost. Bosses arrive during the run, but defeating one does not end the game.",
  },
  "sky-dash-runner": {
    introduction: "Switch lanes, leap over barriers, and slide under hazards as you race through a neon city.",
    about: "Sky Dash Runner is a 3D endless runner with three lanes, coins, and temporary magnet, shield, and double-score power-ups. The pace increases as you travel farther.",
    steps: ["Start a run from the game screen.", "Change lanes to avoid obstacles.", "Jump over low barriers and slide beneath overhead hazards.", "Collect coins and power-ups, then try to beat your best distance."],
    keyboard: "Use Left / Right or A / D to change lanes; Up, W, or Space to jump; Down or S to slide. Press P or Escape to pause, R to restart, and Enter to start or resume.",
    mouse: "There are no mouse-specific gameplay controls.",
    touch: "Swipe left or right to change lanes, swipe up to jump, swipe down to slide, or tap the playfield to jump.",
    objective: "Avoid obstacles and travel as far as you can while collecting coins.",
    tips: ["Look ahead and move to a clear lane before reaching an obstacle.", "Use jumps for low barriers and slides for overhead hazards."],
    scoring: "Distance adds score continuously; each coin is worth 10 points. The double-score power-up doubles both while active.",
    ending: "A collision ends the run unless a shield absorbs it. There is no separate win condition.",
  },
  "bubble-blast-3d": {
    introduction: "Aim carefully, match colorful bubbles, and keep the descending ceiling away from your cannon.",
    about: "Bubble Blast 3D is a bubble-matching puzzle. Connect at least three bubbles of the same color to pop them, build combos, and use bomb, lightning, and rainbow shots as the board gets harder.",
    steps: ["Start a game and aim toward a bubble cluster.", "Shoot to connect three or more matching colors.", "Swap the current and next bubble when another color is a better fit.", "Keep clearing bubbles before the ceiling reaches the danger line."],
    keyboard: "Use Left / Right or A / D to aim, Space / Enter / Up to shoot, S / Down to swap bubbles, P / Escape to pause, and R to restart.",
    mouse: "Move the pointer to aim and click to shoot. Click the small next-bubble preview to swap.",
    touch: "Drag to aim and release to shoot. Tap the small next-bubble preview to swap.",
    objective: "Clear bubbles and advance through levels without letting the ceiling reach the danger line.",
    tips: ["Look for matches that also disconnect bubbles hanging below them.", "Save special shots for dense clusters or difficult rows."],
    scoring: "Matching bubbles awards points, with extra points for larger matches, combos, and dropped bubbles. Clear levels for a bonus.",
    ending: "The run ends when the ceiling reaches the danger line. Clear all bubbles in a level to continue.",
  },
  "nitro-street-racing": {
    introduction: "Race across three original tracks, pass checkpoints, and use nitro to beat the clock.",
    about: "Nitro Street Racing is a 3D arcade racer with traffic, road barriers, checkpoint time bonuses, lap times, and touch controls.",
    steps: ["Choose Harbor Loop, Dune Run, or Neon District.", "Use the gas and steering controls to stay on the road.", "Pass each checkpoint to earn extra time and nitro.", "Finish three laps before the timer reaches zero."],
    keyboard: "Use Left / Right or A / D to steer, Up / W to accelerate, and Down / S to brake. Hold Space or Shift for nitro. Press P or Escape to pause and R to restart.",
    mouse: "There are no mouse-specific gameplay controls.",
    touch: "Use the on-screen arrows, Gas, Brake, and N₂O buttons to drive.",
    objective: "Complete three laps before time runs out while avoiding traffic and barriers.",
    tips: ["Stay near the center of the road to avoid losing speed.", "Use nitro on straights and collect checkpoint bonuses to extend your time."],
    scoring: "Distance and checkpoints add points. Nitro increases distance points, near misses award bonuses, and crashes subtract points.",
    ending: "The race is won after three laps. It ends in defeat if the timer reaches zero first.",
  },
  "moto-rush": {
    introduction: "Ride 4 km across four changing environments while dodging traffic and roadblocks.",
    about: "Moto Rush is a 3D third-person motorcycle racer with city, forest, desert, and night tunnel sections. Checkpoints add time, while three crashes end the run.",
    steps: ["Start a ride from the opening screen.", "Steer around cars and barriers while keeping the bike on the road.", "Pass checkpoints to earn extra time.", "Reach 4 km before the timer expires or you run out of lives."],
    keyboard: "Use Left / Right or A / D to steer, Up / W to accelerate, and Down / S or Space to brake. Press P or Escape to pause and R to restart.",
    mouse: "There are no mouse-specific gameplay controls.",
    touch: "Use the on-screen arrows, Gas, and Brake buttons to ride.",
    objective: "Reach 4 km before the timer expires while avoiding traffic and barriers.",
    tips: ["Stay centered when possible so bends do not push you off the road.", "Avoid collisions to preserve lives and use checkpoints to extend your time."],
    scoring: "Distance adds points, faster riding doubles distance points, close passes and checkpoints add bonuses, and finishing rewards remaining time and lives.",
    ending: "The ride is won at 4 km. It ends in defeat when time expires or all three lives are lost.",
  },
  "city-bus-driver": {
    introduction: "Complete a six-stop city route, collect passengers, and bring them safely to their destinations.",
    about: "City Bus Driver is a 3D bus simulator with passenger pickup and drop-off stops, route checkpoints, traffic, and rider satisfaction. Drive calmly and arrive at each stop to keep the route moving.",
    steps: ["Follow the yellow arrow to the next stop or checkpoint.", "Slow down and stop near a passenger shelter to open the doors.", "Wait for passengers to board and leave before continuing.", "Complete the six-stop route while keeping riders happy."],
    keyboard: "Use Left / Right or A / D to steer, Up / W to accelerate, and Down / S or Space to brake. Press E to switch Drive / Reverse while stopped, C to change camera, H to honk, P or Escape to pause, and R to restart.",
    mouse: "There are no mouse-specific driving controls.",
    touch: "Use the on-screen arrows, Gas, Brake, D / R, View, and Horn buttons.",
    objective: "Complete the six-stop route and safely deliver all passengers before time expires or rider satisfaction reaches zero.",
    tips: ["Stop close to each shelter and wait for the door cycle to finish.", "Keep below 40 km/h and brake gently to avoid upsetting passengers."],
    scoring: "Score is based on rider satisfaction, passengers delivered, and remaining time on a completed route.",
    ending: "The route is complete after the Central Terminus stop. The shift ends if the timer expires or rider satisfaction reaches zero.",
  },
  "space-shooter": {
    introduction: "Dodge descending enemy ships and let your fighter’s automatic fire do the work.",
    about: "Enemies descend from the top of the playfield. Your ship fires automatically; you control its horizontal position.",
    steps: ["Start the round on the playfield.", "Move left or right to line up shots and avoid enemies.", "Stop ships from reaching the bottom of the screen.", "Keep going until all three lives are gone."],
    keyboard: "Use the Left and Right Arrow keys to move. Space or Enter starts or restarts when the round is not running.",
    mouse: "Move or drag the pointer horizontally across the playfield to steer.",
    touch: "Drag across the playfield to steer.",
    objective: "Destroy as many ships as possible while protecting your three lives.",
    tips: ["Watch for ships above and beside your fighter.", "Avoid letting enemies slip past the bottom edge."],
    scoring: "Each destroyed enemy ship adds 1 point.",
    ending: "An enemy reaching the bottom or colliding with your ship costs a life. The round ends when all three lives are lost; there is no separate win condition.",
  },
  "target-practice": {
    introduction: "Hit as many shrinking targets as you can before the 30-second timer runs out.",
    about: "Targets appear in changing positions and gradually shrink before disappearing. This mode is controlled by clicking or tapping them.",
    steps: ["Start the round on the playfield.", "Click or tap a target while it is visible.", "Look for the next target in a different position.", "Continue until the 30-second timer expires."],
    keyboard: "Space or Enter starts or restarts when the round is not running. There are no in-round keyboard controls.",
    mouse: "Click a visible target before it shrinks away.",
    touch: "Tap a visible target before it shrinks away.",
    objective: "Hit as many targets as possible before time expires.",
    tips: ["Move your pointer or finger promptly to each new target.", "Targets disappear quickly, so do not wait for them to stop shrinking."],
    scoring: "Each target hit adds 1 point.",
    ending: "The round ends when its 30-second timer reaches zero. The timer is the only end condition.",
  },
  "balloon-pop": {
    introduction: "Pop rising balloons before they drift away and use up all three chances.",
    about: "Balloons rise from the bottom of the playfield. Every balloon that escapes costs one life; the pace increases as your score grows.",
    steps: ["Start the round on the playfield.", "Click or tap balloons as they rise.", "Keep popping them before they leave the top of the screen.", "Avoid three escaped balloons."],
    keyboard: "Space or Enter starts or restarts when the round is not running. There are no in-round keyboard controls.",
    mouse: "Click a balloon to pop it.",
    touch: "Tap a balloon to pop it.",
    objective: "Pop as many balloons as possible while keeping at least one of your three lives.",
    tips: ["Prioritize balloons that are already high on the screen.", "Stay alert as balloons begin to rise more frequently."],
    scoring: "Each popped balloon adds 1 point.",
    ending: "Each balloon that escapes costs a life. The game ends after three escapes; there is no separate win condition.",
  },
  invaders: {
    introduction: "Move beneath the alien formation, fire back, and survive each faster wave.",
    about: "A formation of invaders moves from side to side and descends at the edges. Invaders fire back, and a formation reaching the danger line ends the run.",
    steps: ["Start the round on the playfield.", "Move left and right to line up beneath the formation.", "Press or hold fire to shoot invaders.", "Clear a wave, then survive the next one."],
    keyboard: "Use Left and Right Arrow keys to move. Press or hold Space to fire. Space or Enter starts or restarts when the round is not running.",
    mouse: "Move or drag the pointer to steer; hold the mouse button down on the playfield to fire.",
    touch: "Drag to move and press or hold on the playfield to fire.",
    objective: "Clear successive waves and survive as long as possible.",
    tips: ["Keep moving to avoid incoming shots.", "Clear invaders quickly before the formation descends to the danger line."],
    scoring: "Each invader is worth 1 point, and clearing a wave adds 5 points.",
    ending: "Enemy shots cost one of three lives. An invader reaching the lower danger line ends the game immediately; losing all lives also ends it. There is no final win condition.",
  },
  "turret-defense": {
    introduction: "Aim from the center and stop enemies approaching from every direction.",
    about: "Enemies spawn beyond the playfield and move toward the central turret. Aim at them and keep firing before they reach the center.",
    steps: ["Start the round on the playfield.", "Aim toward an approaching enemy.", "Hold to fire continuously in that direction.", "Keep the center clear until all three lives are gone."],
    keyboard: "There are no in-round keyboard controls. Space or Enter starts or restarts when the round is not running.",
    mouse: "Point toward an enemy and hold the mouse button to fire continuously.",
    touch: "Aim with a finger and press or hold on the playfield to fire continuously.",
    objective: "Destroy as many enemies as possible before they breach the center.",
    tips: ["Track the closest enemy first.", "Keep aiming where the next threat is coming from."],
    scoring: "Each enemy destroyed adds 1 point.",
    ending: "An enemy reaching the center costs a life. The game ends when all three lives are lost; there is no separate win condition.",
  },
};

function ControlCard({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: string }) {
  return (
    <div className="guide-control-card">
      <h4><Icon size={15} aria-hidden="true" />{label}</h4>
      <p>{children}</p>
    </div>
  );
}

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
  const guide = instructions[game.id];
  const nextGames = games.filter((item) => item.id !== game.id).slice(0, 2);
  const isFavorite = favorites.includes(game.id);

  return (
    <div className="game-page wrap" data-testid="game-page">
      <div className="game-page-topline"><Link to="/games" className="back-link" data-testid="game-back-button"><ArrowLeft size={16} /> Back to games</Link><span className="page-kicker" data-testid="game-page-category">{game.categoryLabel}</span></div>
      <section className="game-room-banner" data-testid="game-room-banner">
        <img src={gameCovers[game.id]} alt="" aria-hidden="true" />
        <div className="game-room-banner-copy"><span className="eyebrow"><span className="pulse-dot" /> ARCADE READY</span><strong>One click from your next high score.</strong><span>Pick up, play, and make this round yours.</span></div>
        <a className="game-room-jump" href="#playable-game">Jump into the game <ArrowLeft size={15} /></a>
      </section>
      <div className="game-page-grid">
        <div className="game-main-column">
          <section id="playable-game" className={`game-stage game-stage-${game.accent}`} aria-labelledby="game-title" data-testid="game-stage">
            <div className="game-stage-heading"><div><h1 id="game-title" data-testid="game-title">{game.title}</h1><p data-testid="game-description">{game.description}</p></div><div className="game-stage-actions"><button type="button" className={`icon-button game-favorite-button${isFavorite ? " is-favorite" : ""}`} onClick={() => onToggleFavorite(game.id)} aria-label={`${isFavorite ? "Remove from" : "Add to"} favorites`} aria-pressed={isFavorite} data-testid="game-favorite-toggle"><Bookmark size={17} fill={isFavorite ? "currentColor" : "none"} /></button><button type="button" className="button button-secondary game-page-restart" onClick={() => setRestartKey((key) => key + 1)} data-testid="game-restart-button"><RotateCcw size={15} /> Restart</button></div></div>
            <div className={`game-stage-body${game.id === "nitro-street-racing" ? " game-stage-body-nitro" : game.id === "moto-rush" ? " game-stage-body-moto" : game.id === "city-bus-driver" ? " game-stage-body-city-bus" : ""}`} data-testid="game-stage-body"><GamePlay key={`${game.id}-${restartKey}`} gameId={game.id} onScore={handleScore} /></div>
            <div className="game-stage-bottom"><span data-testid="game-controls-hint">Keyboard, mouse, and touch controls are in the guide below.</span><span className="game-best-score" data-testid="game-best-score"><Trophy size={14} /> Best <b>{bestScore}</b></span></div>
          </section>
          <section className="game-guide" aria-labelledby="instruction-title" data-testid="game-instructions-panel">
            <header className="game-guide-header">
              <span className="eyebrow"><BookOpen size={13} aria-hidden="true" /> PLAYER GUIDE</span>
              <h2 id="instruction-title" data-testid="game-instructions-heading">How to play {game.title}</h2>
              <p className="guide-introduction">{guide.introduction}</p>
            </header>
            <div className="guide-about-card">
              <span className="guide-icon"><BookOpen size={17} aria-hidden="true" /></span>
              <div><h3>About the game</h3><p>{guide.about}</p></div>
            </div>
            <section className="guide-section" aria-labelledby="guide-steps-title">
              <h3 id="guide-steps-title"><span className="guide-icon"><Target size={17} aria-hidden="true" /></span>How to play</h3>
              <ol className="guide-steps">
                {guide.steps.map((step, index) => <li key={step} data-testid={`game-instruction-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}
              </ol>
            </section>
            <section className="guide-section" aria-labelledby="guide-controls-title">
              <h3 id="guide-controls-title">Controls</h3>
              <div className="guide-controls-grid">
                <ControlCard icon={Keyboard} label="Keyboard controls">{guide.keyboard}</ControlCard>
                <ControlCard icon={MousePointer2} label="Mouse controls">{guide.mouse}</ControlCard>
                <ControlCard icon={Hand} label="Mobile / touch controls">{guide.touch}</ControlCard>
              </div>
            </section>
            <div className="guide-facts-grid">
              <section className="guide-fact-card" aria-labelledby="guide-objective-title">
                <h3 id="guide-objective-title"><Target size={16} aria-hidden="true" />Objective</h3>
                <p>{guide.objective}</p>
              </section>
              <section className="guide-fact-card" aria-labelledby="guide-scoring-title">
                <h3 id="guide-scoring-title"><Trophy size={16} aria-hidden="true" />Scoring</h3>
                <p>{guide.scoring}</p>
              </section>
              <section className="guide-fact-card" aria-labelledby="guide-ending-title">
                <h3 id="guide-ending-title"><BookOpen size={16} aria-hidden="true" />Winning and losing</h3>
                <p>{guide.ending}</p>
              </section>
              <section className="guide-fact-card guide-tips-card" aria-labelledby="guide-tips-title">
                <h3 id="guide-tips-title"><Lightbulb size={16} aria-hidden="true" />Tips for beginners</h3>
                <ul>{guide.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
              </section>
            </div>
          </section>
        </div>
        <aside className="game-sidebar" data-testid="game-sidebar">
          <section className="sidebar-panel local-leaderboard" aria-labelledby="local-scores-title" data-testid="local-leaderboard-panel"><div className="sidebar-title-row"><div><span className="eyebrow">ON THIS DEVICE</span><h2 id="local-scores-title" data-testid="local-leaderboard-heading">High scores</h2></div><Trophy size={19} aria-hidden="true" /></div>{scores.length ? <ol className="score-list" data-testid="local-score-list">{scores.slice(0, 5).map((entry, index) => <li key={`${entry.date}-${index}`} data-testid={`local-score-entry-${index}`}><span className="score-rank">0{index + 1}</span><span>{entry.player}</span><b>{entry.score}</b></li>)}</ol> : <p className="score-empty" data-testid="local-score-empty">Finish a round to add your first score to the local hall of fame.</p>}<span className="local-only-note" data-testid="local-score-note">Scores are stored only in this browser.</span></section>
          <div className="game-next-block" data-testid="more-games-panel"><span className="eyebrow">KEEP THE STREAK</span><h2 data-testid="more-games-heading">Play something else</h2>{nextGames.map((item) => <GameCard key={item.id} game={item} favorite={favorites.includes(item.id)} onToggleFavorite={onToggleFavorite} compact />)}<button className="text-button view-all-games" type="button" onClick={() => navigate("/games")} data-testid="game-view-all-link">All games <ArrowLeft size={14} className="arrow-reverse" /></button></div>
        </aside>
      </div>
      <AdSlot location="game" />
    </div>
  );
}