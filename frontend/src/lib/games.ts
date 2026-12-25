export type GameId =
  | "snake"
  | "memory-match"
  | "tic-tac-toe"
  | "guess-the-number"
  | "whack-a-mole"
  | "sky-gunner"
  | "sky-dash-runner"
  | "bubble-blast-3d"
  | "space-shooter"
  | "target-practice"
  | "balloon-pop"
  | "invaders"
  | "turret-defense"
  | "nitro-street-racing"
  | "moto-rush"
  | "city-bus-driver";

export type GameCategory = "arcade" | "puzzle" | "classic";

export interface Game {
  id: GameId;
  title: string;
  description: string;
  category: GameCategory;
  categoryLabel: string;
  difficulty: "Easy" | "Medium" | "Hard";
  accent: "cyan" | "purple" | "lime" | "orange" | "pink";
  launchUrl?: string;
}

export interface Category {
  id: GameCategory;
  name: string;
  description: string;
}

export const categories: Category[] = [
  { id: "arcade", name: "Arcade", description: "Fast reactions and instant action." },
  { id: "puzzle", name: "Puzzle", description: "Think, remember, and solve." },
  { id: "classic", name: "Classics", description: "Old-school favorites, remixed." },
];

export const categoryCovers: Record<GameCategory, string> = {
  arcade: "/assets/categories/arcade-category-card.webp",
  puzzle: "/assets/categories/puzzle-category-card.webp",
  classic: "/assets/categories/classics-category-card.webp",
};

export const games: Game[] = [
  { id: "snake", title: "Neon Snake", description: "Chase the glow, grow longer, and dodge your tail.", category: "classic", categoryLabel: "CLASSIC", difficulty: "Easy", accent: "lime" },
  { id: "memory-match", title: "Memory Match", description: "Flip the cards and find every matching pair.", category: "puzzle", categoryLabel: "PUZZLE", difficulty: "Easy", accent: "purple" },
  { id: "tic-tac-toe", title: "Tic-Tac-Toe", description: "Share the board and line up three marks.", category: "classic", categoryLabel: "CLASSIC", difficulty: "Easy", accent: "cyan" },
  { id: "guess-the-number", title: "Guess the Number", description: "Solve the secret number in ten guesses.", category: "puzzle", categoryLabel: "PUZZLE", difficulty: "Medium", accent: "orange" },
  { id: "whack-a-mole", title: "Whack-a-Mole", description: "Strike every mole before the clock runs out.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Medium", accent: "pink" },
  { id: "sky-gunner", title: "Sky Gunner", description: "Pilot through waves and take down the boss.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Hard", accent: "cyan" },
  { id: "sky-dash-runner", title: "Sky Dash Runner", description: "Dash through a neon skyline, dodge hazards, and collect coins and power-ups in this 3D endless runner.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Medium", accent: "cyan", launchUrl: "/games/sky-dash-runner/index.html" },
  { id: "bubble-blast-3d", title: "Bubble Blast 3D", description: "Aim, pop color matches, and trigger clever power-ups before the bubble ceiling drops.", category: "puzzle", categoryLabel: "PUZZLE", difficulty: "Medium", accent: "purple", launchUrl: "/games/bubble-blast-3d/index.html" },
  { id: "space-shooter", title: "Space Shooter", description: "Hold the line against descending enemy ships.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Medium", accent: "purple" },
  { id: "target-practice", title: "Target Practice", description: "Hit moving targets before they disappear.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Medium", accent: "orange" },
  { id: "balloon-pop", title: "Balloon Pop", description: "Pop rising balloons before they escape.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Easy", accent: "pink" },
  { id: "invaders", title: "Invaders", description: "Clear the formation and survive faster waves.", category: "classic", categoryLabel: "CLASSIC", difficulty: "Hard", accent: "lime" },
  { id: "turret-defense", title: "Turret Defense", description: "Defend the center from enemies on every side.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Hard", accent: "orange" },
  { id: "nitro-street-racing", title: "Nitro Street Racing", description: "A 3D arcade car racing game with three original tracks, traffic, obstacles, checkpoints, nitro boost and lap times. Played with the keyboard or touch buttons in a third-person view.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Hard", accent: "pink" },
  { id: "moto-rush", title: "Moto Rush", description: "A 3D third-person motorcycle racing game. Ride an original bike 4 km through city, forest, desert and night tunnel sections, dodge traffic and obstacles and beat the clock. Keyboard and touch controls.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Hard", accent: "orange" },
  { id: "city-bus-driver", title: "City Bus Driver", description: "A 3D city bus driving simulator. Drive a six-stop route in an original bus, pick up and drop off passengers, pass checkpoints and keep riders happy. Keyboard and touch controls.", category: "arcade", categoryLabel: "ARCADE", difficulty: "Medium", accent: "cyan" },
];

export function getGame(slug: string | undefined): Game | undefined {
  return games.find((game) => game.id === slug);
}
