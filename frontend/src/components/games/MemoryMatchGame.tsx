import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Brain, Flame, Gamepad2, Gem, Rocket, Star } from "lucide-react";

const faces: LucideIcon[] = [Gamepad2, Brain, Flame, Gem, Rocket, Star];
interface MemoryCard { id: number; pair: number }

function newDeck(): MemoryCard[] {
  return faces.flatMap((_, pair) => [{ id: pair * 2, pair }, { id: pair * 2 + 1, pair }]).sort(() => Math.random() - 0.5);
}

export function MemoryMatchGame({ onScore }: { onScore: (score: number) => void }) {
  const [deck, setDeck] = useState(newDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const mismatchTimer = useRef<number | null>(null);
  const won = matched.length === faces.length * 2;

  useEffect(() => {
    if (!started || won) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, won]);

  useEffect(() => () => { if (mismatchTimer.current !== null) window.clearTimeout(mismatchTimer.current); }, []);

  const chooseCard = (card: MemoryCard) => {
    if (locked || won || matched.includes(card.id) || flipped.includes(card.id)) return;
    if (!started) setStarted(true);
    if (flipped.length === 0) {
      setFlipped([card.id]);
      return;
    }
    const firstCard = deck.find((item) => item.id === flipped[0]);
    setMoves((value) => value + 1);
    if (firstCard?.pair === card.pair) {
      const next = [...matched, firstCard.id, card.id];
      setMatched(next);
      setFlipped([]);
      if (next.length === faces.length * 2) onScore(Math.max(20, 1000 - moves * 35 - seconds * 3));
      return;
    }
    setFlipped([...flipped, card.id]);
    setLocked(true);
    mismatchTimer.current = window.setTimeout(() => {
      setFlipped([]);
      setLocked(false);
      mismatchTimer.current = null;
    }, 750);
  };

  const restart = () => {
    if (mismatchTimer.current !== null) window.clearTimeout(mismatchTimer.current);
    mismatchTimer.current = null;
    setDeck(newDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
  };

  return (
    <div className="memory-game" data-testid="memory-match-game">
      <div className="memory-hud">
        <span data-testid="memory-moves-counter"><b>{moves}</b> moves</span>
        <span data-testid="memory-timer-display"><b>{Math.floor(seconds / 60).toString().padStart(2, "0")}:{(seconds % 60).toString().padStart(2, "0")}</b> time</span>
        <span data-testid="memory-pairs-display"><b>{matched.length / 2}/{faces.length}</b> pairs</span>
      </div>
      <p className="game-live-message" role="status" data-testid="memory-match-status">{won ? "Every pair found — nice memory!" : "Flip two cards and look for a match."}</p>
      <div className="memory-grid" role="grid" aria-label="Memory match cards" data-testid="memory-match-grid">
        {deck.map((card) => {
          const Face = faces[card.pair];
          const visible = flipped.includes(card.id) || matched.includes(card.id);
          return (
            <button key={card.id} type="button" role="gridcell" className={`memory-card${visible ? " is-flipped" : ""}${matched.includes(card.id) ? " is-matched" : ""}`} onClick={() => chooseCard(card)} aria-label={visible ? `Card ${card.id + 1}, ${matched.includes(card.id) ? "matched" : "revealed"}` : `Reveal card ${card.id + 1}`} disabled={matched.includes(card.id)} data-testid={`memory-card-${card.id}`}>
              <span className="memory-card-inner"><span className="memory-card-back" aria-hidden="true">?</span><span className="memory-card-front" aria-hidden="true"><Face size={24} /></span></span>
            </button>
          );
        })}
      </div>
      <div className="game-actions-row">
        <span className="game-hint" data-testid="memory-match-instruction">Remember the icons. Fewer moves earns a better score.</span>
        <button className="button button-secondary" type="button" onClick={restart} data-testid="memory-match-restart">New deck</button>
      </div>
    </div>
  );
}