import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

export function WhackMoleGame({ onScore }: { onScore: (score: number) => void }) {
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [activeHole, setActiveHole] = useState(-1);
  const savedScore = useRef(false);
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;

  useEffect(() => {
    if (phase !== "playing") return;
    const clock = window.setInterval(() => {
      setSecondsLeft((time) => {
        if (time <= 1) {
          setPhase("over");
          return 0;
        }
        return time - 1;
      });
    }, 1000);
    const popups = window.setInterval(() => setActiveHole(Math.floor(Math.random() * 9)), 650);
    return () => { window.clearInterval(clock); window.clearInterval(popups); };
  }, [phase]);

  useEffect(() => {
    if (phase === "over" && !savedScore.current) {
      savedScore.current = true;
      onScoreRef.current(scoreRef.current);
    }
  }, [phase]);

  const start = () => {
    scoreRef.current = 0;
    savedScore.current = false;
    setScore(0);
    setSecondsLeft(30);
    setActiveHole(-1);
    setPhase("playing");
  };

  const whack = (hole: number) => {
    if (phase !== "playing" || activeHole !== hole) return;
    scoreRef.current += 10;
    setScore(scoreRef.current);
    setActiveHole(-1);
  };

  return (
    <div className="whack-game" data-testid="whack-mole-game">
      <div className="whack-hud"><span data-testid="whack-mole-score">Score <b>{score}</b></span><span data-testid="whack-mole-timer">Time <b>00:{secondsLeft.toString().padStart(2, "0")}</b></span><span className="whack-phase" role="status" data-testid="whack-mole-status">{phase === "ready" ? "Get set" : phase === "playing" ? "Go go go!" : "Round complete"}</span></div>
      <div className={`whack-grid${phase !== "playing" ? " is-idle" : ""}`} aria-label="Whack-a-Mole play area" data-testid="whack-mole-arena">
        {Array.from({ length: 9 }, (_, hole) => (
          <button key={hole} type="button" className={`mole-hole${activeHole === hole && phase === "playing" ? " has-mole" : ""}`} onClick={() => whack(hole)} aria-label={`Mole hole ${hole + 1}${activeHole === hole ? ", mole up" : ""}`} data-testid={`whack-mole-hole-${hole}`}>
            <span className="mole-shaft" aria-hidden="true" /><span className="mole" aria-hidden="true"><span className="mole-eyes" /></span>
          </button>
        ))}
        {phase !== "playing" && <div className="whack-overlay" data-testid="whack-mole-overlay"><strong>{phase === "ready" ? "Ready, player one?" : "Time’s up!"}</strong><span>{phase === "ready" ? "Tap the mole when it pops up." : `You scored ${score} points.`}</span><button className="button button-primary" type="button" onClick={start} data-testid="whack-mole-start">{phase === "ready" ? "Start round" : "Play again"}</button></div>}
      </div>
      <div className="game-actions-row"><span className="game-hint" data-testid="whack-mole-instruction">Tap or click a mole before it ducks away. 30 seconds on the clock.</span><button className="text-button" type="button" onClick={start} data-testid="whack-mole-restart"><RotateCcw size={14} /> Restart</button></div>
    </div>
  );
}