import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play } from "lucide-react";

const SIZE = 14;
interface Point { x: number; y: number }
type Direction = "up" | "down" | "left" | "right";
const startSnake = (): Point[] => [{ x: 5, y: 7 }, { x: 4, y: 7 }, { x: 3, y: 7 }];

function randomFood(body: Point[]): Point {
  let next: Point;
  do { next = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }; }
  while (body.some((point) => point.x === next.x && point.y === next.y));
  return next;
}

function isOpposite(a: Direction, b: Direction): boolean {
  return (a === "up" && b === "down") || (a === "down" && b === "up") || (a === "left" && b === "right") || (a === "right" && b === "left");
}

export function SnakeGame({ onScore }: { onScore: (score: number) => void }) {
  const [snake, setSnake] = useState(startSnake);
  const snakeRef = useRef(snake);
  const [food, setFood] = useState<Point>(() => randomFood(startSnake()));
  const foodRef = useRef(food);
  const directionRef = useRef<Direction>("right");
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;
  const [phase, setPhase] = useState<"ready" | "playing" | "paused" | "over">("ready");
  const finishedRef = useRef(false);

  const reset = useCallback(() => {
    const fresh = startSnake();
    const freshFood = randomFood(fresh);
    snakeRef.current = fresh;
    foodRef.current = freshFood;
    directionRef.current = "right";
    scoreRef.current = 0;
    finishedRef.current = false;
    setSnake(fresh);
    setFood(freshFood);
    setScore(0);
    setPhase("ready");
  }, []);

  const changeDirection = useCallback((direction: Direction) => {
    if (phase !== "playing" || isOpposite(directionRef.current, direction)) return;
    directionRef.current = direction;
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing") return;
    const onKeyDown = (event: KeyboardEvent) => {
      const keyDirections: Record<string, Direction> = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
      const direction = keyDirections[event.key] ?? keyDirections[event.key.toLowerCase()];
      if (direction) {
        event.preventDefault();
        changeDirection(direction);
      }
      if (event.code === "Space" || event.key.toLowerCase() === "p") {
        event.preventDefault();
        setPhase("paused");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, changeDirection]);

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setInterval(() => {
      const current = snakeRef.current;
      const head = current[0];
      const direction = directionRef.current;
      const nextHead = {
        x: head.x + (direction === "right" ? 1 : direction === "left" ? -1 : 0),
        y: head.y + (direction === "down" ? 1 : direction === "up" ? -1 : 0),
      };
      const eats = nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const bodyToCheck = eats ? current : current.slice(0, -1);
      const collision = nextHead.x < 0 || nextHead.y < 0 || nextHead.x >= SIZE || nextHead.y >= SIZE || bodyToCheck.some((point) => point.x === nextHead.x && point.y === nextHead.y);
      if (collision) {
        setPhase("over");
        if (!finishedRef.current) {
          finishedRef.current = true;
          onScoreRef.current(scoreRef.current);
        }
        return;
      }
      const nextSnake = [nextHead, ...(eats ? current : current.slice(0, -1))];
      snakeRef.current = nextSnake;
      setSnake(nextSnake);
      if (eats) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        const nextFood = randomFood(nextSnake);
        foodRef.current = nextFood;
        setFood(nextFood);
      }
    }, 145);
    return () => window.clearInterval(timer);
  }, [phase]);

  const startOrResume = () => setPhase("playing");
  const cells = Array.from({ length: SIZE * SIZE }, (_, index) => ({ x: index % SIZE, y: Math.floor(index / SIZE) }));
  const snakeIndex = (point: Point) => snake.findIndex((part) => part.x === point.x && part.y === point.y);

  return (
    <div className="snake-game" data-testid="snake-game">
      <div className="snake-hud"><span data-testid="snake-score-display">Score <b>{score}</b></span><span>Best <b>{score}</b></span><span className={`snake-phase phase-${phase}`} role="status" data-testid="snake-status">{phase === "ready" ? "Ready" : phase === "playing" ? "In motion" : phase === "paused" ? "Paused" : "Game over"}</span></div>
      <div className={`snake-board${phase === "paused" ? " is-paused" : ""}`} role="grid" aria-label="Snake game board" data-testid="snake-game-board">
        {cells.map((cell) => {
          const partIndex = snakeIndex(cell);
          const isFood = food.x === cell.x && food.y === cell.y;
          return <span key={`${cell.x}-${cell.y}`} className={`snake-cell${partIndex >= 0 ? partIndex === 0 ? " is-head" : " is-body" : ""}${isFood ? " is-food" : ""}`} aria-hidden="true" />;
        })}
        {(phase === "ready" || phase === "paused" || phase === "over") && <div className="snake-overlay" data-testid="snake-overlay"><strong>{phase === "ready" ? "Ready when you are" : phase === "paused" ? "Take a breather" : "Nice run!"}</strong><span>{phase === "ready" ? "Use arrows or WASD to steer" : phase === "paused" ? "Pick up where you left off" : `You scored ${score} points`}</span><button className="button button-primary" type="button" onClick={phase === "over" ? reset : startOrResume} data-testid="snake-start-button">{phase === "over" ? "Play again" : phase === "paused" ? "Resume" : "Start game"}</button></div>}
      </div>
      <div className="snake-controls" aria-label="Touch direction controls" data-testid="snake-virtual-dpad">
        <button type="button" aria-label="Move up" onClick={() => changeDirection("up")} data-testid="snake-direction-up"><ArrowUp size={19} /></button>
        <button type="button" aria-label="Move left" onClick={() => changeDirection("left")} data-testid="snake-direction-left"><ArrowLeft size={19} /></button>
        <button type="button" aria-label="Pause or resume" onClick={() => setPhase((value) => value === "playing" ? "paused" : value === "paused" ? "playing" : value)} data-testid="snake-pause-button">{phase === "playing" ? <Pause size={17} /> : <Play size={17} />}</button>
        <button type="button" aria-label="Move right" onClick={() => changeDirection("right")} data-testid="snake-direction-right"><ArrowRight size={19} /></button>
        <button type="button" aria-label="Move down" onClick={() => changeDirection("down")} data-testid="snake-direction-down"><ArrowDown size={19} /></button>
      </div>
      <div className="game-actions-row"><span className="game-hint" data-testid="snake-instruction">Arrow keys / WASD to move · Space or P to pause</span><button className="button button-secondary" type="button" onClick={reset} data-testid="snake-restart">Restart</button></div>
    </div>
  );
}