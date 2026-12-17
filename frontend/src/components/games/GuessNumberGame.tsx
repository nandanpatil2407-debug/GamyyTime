import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

function makeSecret(): number {
  return Math.floor(Math.random() * 100) + 1;
}

export function GuessNumberGame({ onScore }: { onScore: (score: number) => void }) {
  const secret = useRef(makeSecret());
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState<number[]>([]);
  const [feedback, setFeedback] = useState("Pick a number between 1 and 100.");
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  const submitGuess = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const number = Number(guess);
    if (!Number.isInteger(number) || number < 1 || number > 100) {
      setError("Enter a whole number from 1 to 100.");
      return;
    }
    setError("");
    const nextAttempts = [...attempts, number];
    setAttempts(nextAttempts);
    setGuess("");
    if (number === secret.current) {
      setFeedback(`You got it in ${nextAttempts.length} ${nextAttempts.length === 1 ? "guess" : "guesses"}!`);
      setFinished(true);
      onScore(Math.max(10, 120 - (nextAttempts.length - 1) * 10));
    } else if (nextAttempts.length >= 10) {
      setFeedback(`Out of guesses — the number was ${secret.current}. Try another round!`);
      setFinished(true);
    } else {
      setFeedback(number < secret.current ? "Higher! Try a bigger number." : "Lower! Try a smaller number.");
    }
  };

  const restart = () => {
    secret.current = makeSecret();
    setGuess("");
    setAttempts([]);
    setFeedback("Pick a number between 1 and 100.");
    setFinished(false);
    setError("");
  };

  return (
    <div className="guess-game" data-testid="guess-number-game">
      <div className="guess-range" data-testid="guess-number-range"><span>LOW</span><span className="range-line" aria-hidden="true" /><span>HIGH</span><strong>1 — 100</strong></div>
      <p className={`game-live-message guess-feedback${finished ? " is-finished" : ""}`} role="status" data-testid="guess-number-feedback">{feedback}</p>
      <form className="guess-form" onSubmit={submitGuess}>
        <label htmlFor="guess-number-input" data-testid="guess-number-label">Your guess</label>
        <div className="guess-input-row">
          <input id="guess-number-input" type="number" min="1" max="100" inputMode="numeric" value={guess} onChange={(event) => setGuess(event.target.value)} placeholder="e.g. 42" disabled={finished} aria-describedby="guess-number-error" data-testid="guess-number-input" />
          <button className="button button-primary guess-submit" type="submit" disabled={finished} data-testid="guess-number-submit"><span>Guess</span><ArrowRight size={17} /></button>
        </div>
        <p className="form-error" id="guess-number-error" role="alert" data-testid="guess-number-error">{error}</p>
      </form>
      <div className="guess-footer-row">
        <span data-testid="guess-number-attempts">{Math.max(0, 10 - attempts.length)} guesses left</span>
        <button className="text-button" type="button" onClick={restart} data-testid="guess-number-restart"><RotateCcw size={14} /> Start over</button>
      </div>
      <div className="guess-history" aria-label="Previous guesses" data-testid="guess-number-history">
        {attempts.map((attempt, index) => <span className="guess-chip" key={`${attempt}-${index}`} data-testid={`guess-number-history-${index}`}>{attempt}</span>)}
        {attempts.length === 0 && <span className="game-hint" data-testid="guess-number-empty-history">Your guesses will appear here</span>}
      </div>
    </div>
  );
}