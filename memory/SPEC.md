# GamyyTime — living specification

## Purpose
GamyyTime is a responsive, free-to-play browser arcade with eleven games. No account, payment, external data service, or ad script is required; game state is kept locally in the browser.

## Routes and user flows
- `/` — branded home, game search, featured/popular/recently-added sections, category links, local recent-played cards, and empty future ad placements.
- `/games` — searchable catalog; filters for arcade, puzzle, classic, and favorites.
- `/categories` — browse game categories.
- `/game/:slug` — dedicated playable game, instructions, restart, best score, local top scores, favorite control, and related games.
- `/game/sky-gunner` — the standalone 2D canvas shooter inside a responsive same-origin frame; completed run scores are relayed to the parent page and stored in the local leaderboard.
- `/game/space-shooter`, `/game/target-practice`, `/game/balloon-pop`, `/game/invaders`, and `/game/turret-defense` — five modes from the uploaded 2D Shooter Arcade, each launched as its own catalog game in a responsive same-origin frame. Completed scores are relayed to the correct local leaderboard.
- `/leaderboard` — local high scores across all games.
- `/about`, `/contact`, `/privacy`, `/terms` — accurate information pages. The contact form is preview-only and does not send or store submissions.
- Theme toggle supports dark/light appearance and persists locally.

## Games
- `tic-tac-toe`: two-player pass-and-play, win/draw tracking, round reset.
- `guess-the-number`: random integer 1–100, higher/lower feedback, ten guesses, restart.
- `memory-match`: 12-card, six-pair game with move counter, timer, and restart.
- `snake`: keyboard (arrows/WASD) and on-screen direction controls, pause, score, restart.
- `whack-a-mole`: 30-second round, tap/click targets, score, restart.
- `sky-gunner`: vertical space shooter with pointer/touch and arrow/WASD controls, auto-fire, power-ups, bosses, pause, locally saved game best, and scores relayed to the shared local leaderboard after game over.
- `space-shooter`: auto-fire survival run with arrow-key/pointer movement.
- `target-practice`: pointer/touch target hits during a 30-second round.
- `balloon-pop`: pointer/touch balloon popping with three-miss limit.
- `invaders`: moving alien formations, pointer/arrow movement, and keyboard/press-to-fire.
- `turret-defense`: center-based turret aiming with pointer/touch hold-to-fire.

## Local data model
- `gamyytime_favorites`: list of game ids.
- `gamyytime_recent_played`: most recent game ids and local timestamps (maximum five).
- `gamyytime_leaderboard`: top scores grouped by game id (maximum ten each).
- `gamyytime_theme`: `dark` or `light`.
- No remote user identity, auth roles, or credentials exist.

## Ads and external services
Ad slots are empty labelled containers outside active game stages. No third-party ad scripts are present or active. No external integrations are configured.