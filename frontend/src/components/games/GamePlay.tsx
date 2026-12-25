import type { GameId } from "@/lib/games";
import { GuessNumberGame } from "@/components/games/GuessNumberGame";
import { MemoryMatchGame } from "@/components/games/MemoryMatchGame";
import { SnakeGame } from "@/components/games/SnakeGame";
import { TicTacToeGame } from "@/components/games/TicTacToeGame";
import { WhackMoleGame } from "@/components/games/WhackMoleGame";
import { SkyGunnerGame } from "@/components/games/SkyGunnerGame";
import { ShootingGamesGame } from "@/components/games/ShootingGamesGame";
import { NitroStreetRacingGame } from "@/components/games/NitroStreetRacingGame";
import { MotoRushGame } from "@/components/games/MotoRushGame";
import { CityBusDriverGame } from "@/components/games/CityBusDriverGame";

export function GamePlay({ gameId, onScore }: { gameId: GameId; onScore: (score: number) => void }) {
  switch (gameId) {
    case "tic-tac-toe": return <TicTacToeGame onScore={onScore} />;
    case "guess-the-number": return <GuessNumberGame onScore={onScore} />;
    case "memory-match": return <MemoryMatchGame onScore={onScore} />;
    case "snake": return <SnakeGame onScore={onScore} />;
    case "whack-a-mole": return <WhackMoleGame onScore={onScore} />;
    case "sky-gunner": return <SkyGunnerGame onScore={onScore} />;
    case "sky-dash-runner": return <a className="button button-primary" href="/games/sky-dash-runner/index.html">Open Sky Dash Runner</a>;
    case "bubble-blast-3d": return <a className="button button-primary" href="/games/bubble-blast-3d/index.html">Open Bubble Blast 3D</a>;
    case "nitro-street-racing": return <NitroStreetRacingGame />;
    case "moto-rush": return <MotoRushGame />;
    case "city-bus-driver": return <CityBusDriverGame />;
    case "space-shooter":
    case "target-practice":
    case "balloon-pop":
    case "invaders":
    case "turret-defense": return <ShootingGamesGame gameId={gameId} onScore={onScore} />;
  }
}