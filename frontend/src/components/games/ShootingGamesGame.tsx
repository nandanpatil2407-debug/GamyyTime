import { useEffect } from "react";
import type { GameId } from "@/lib/games";

const gameModes = {
  "space-shooter": 0,
  "target-practice": 1,
  "balloon-pop": 2,
  invaders: 3,
  "turret-defense": 4,
} as const satisfies Partial<Record<GameId, number>>;

type ShootingGameId = keyof typeof gameModes;

interface ShootingGameScoreMessage {
  source: "gamyytime-shooting-arcade";
  type: "game-over";
  gameIndex: number;
  score: number;
}

export function ShootingGamesGame({ gameId, onScore }: { gameId: ShootingGameId; onScore: (score: number) => void }) {
  const gameIndex = gameModes[gameId];

  useEffect(() => {
    const handleMessage = (event: MessageEvent<unknown>) => {
      if (event.origin !== window.location.origin || typeof event.data !== "object" || event.data === null) return;
      const message = event.data as Partial<ShootingGameScoreMessage>;
      if (message.source !== "gamyytime-shooting-arcade" || message.type !== "game-over" || message.gameIndex !== gameIndex || typeof message.score !== "number" || !Number.isFinite(message.score)) return;
      onScore(Math.max(0, Math.floor(message.score)));
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [gameIndex, onScore]);

  return (
    <div className="shooting-game-frame-shell" data-testid={`shooting-game-shell-${gameId}`}>
      <iframe
        className="shooting-game-frame"
        src={`/games/shooting-arcade/index.html?mode=${gameIndex}`}
        title={`${gameId.replaceAll("-", " ")} arcade game`}
        data-testid={`shooting-game-frame-${gameId}`}
      />
    </div>
  );
}