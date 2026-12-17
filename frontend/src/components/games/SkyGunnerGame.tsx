import { useEffect } from "react";

interface SkyGunnerScoreMessage {
  source: "gamyytime-sky-gunner";
  type: "game-over";
  score: number;
}

export function SkyGunnerGame({ onScore }: { onScore: (score: number) => void }) {
  useEffect(() => {
    const handleMessage = (event: MessageEvent<unknown>) => {
      if (event.origin !== window.location.origin || typeof event.data !== "object" || event.data === null) return;
      const message = event.data as Partial<SkyGunnerScoreMessage>;
      if (message.source !== "gamyytime-sky-gunner" || message.type !== "game-over" || typeof message.score !== "number" || !Number.isFinite(message.score)) return;
      onScore(Math.max(0, Math.floor(message.score)));
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onScore]);

  return (
    <div className="sky-gunner-frame-shell" data-testid="sky-gunner-game-shell">
      <iframe
        className="sky-gunner-frame"
        src="/games/sky-gunner/index.html"
        title="Sky Gunner space shooter"
        data-testid="sky-gunner-game-frame"
      />
    </div>
  );
}