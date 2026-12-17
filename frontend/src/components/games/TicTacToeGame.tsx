import { useState } from "react";

type Mark = "X" | "O";
const wins = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function findWinner(board: (Mark | null)[]): Mark | null {
  for (const [a, b, c] of wins) if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  return null;
}

export function TicTacToeGame({ onScore }: { onScore: (score: number) => void }) {
  const [board, setBoard] = useState<(Mark | null)[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<Mark>("X");
  const [message, setMessage] = useState("X goes first — make your move.");
  const [tallies, setTallies] = useState<Record<Mark | "draws", number>>({ X: 0, O: 0, draws: 0 });
  const roundEnded = message.includes("wins this round") || message === "It's a draw. Nice match!";

  const makeMove = (index: number) => {
    if (board[index] || roundEnded) return;
    const next = [...board];
    next[index] = turn;
    setBoard(next);
    const winner = findWinner(next);
    if (winner) {
      setMessage(`${winner} wins this round!`);
      setTallies((current) => ({ ...current, [winner]: current[winner] + 1 }));
      onScore(winner === "X" ? 100 : 75);
      return;
    }
    if (next.every(Boolean)) {
      setMessage("It's a draw. Nice match!");
      setTallies((current) => ({ ...current, draws: current.draws + 1 }));
      return;
    }
    const nextTurn: Mark = turn === "X" ? "O" : "X";
    setTurn(nextTurn);
    setMessage(`${nextTurn}'s turn`);
  };

  const restart = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setMessage("X goes first — make your move.");
  };

  return (
    <div className="tic-game" data-testid="tic-tac-toe-game">
      <div className="tic-score-strip" data-testid="tic-tac-toe-scoreboard">
        <span><b className="mark-x">X</b> {tallies.X}</span><span><b className="mark-o">O</b> {tallies.O}</span><span>Draws {tallies.draws}</span>
      </div>
      <p className="game-live-message" role="status" data-testid="tic-tac-toe-status">{message}</p>
      <div className="tic-board" role="grid" aria-label="Tic-Tac-Toe board" data-testid="tic-tac-toe-board">
        {board.map((mark, index) => (
          <button key={index} type="button" role="gridcell" className={`tic-cell${mark ? ` mark-${mark.toLowerCase()}` : ""}`} disabled={Boolean(mark) || roundEnded} onClick={() => makeMove(index)} aria-label={`Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${mark ? `, ${mark}` : ", empty"}`} data-testid={`tic-tac-toe-cell-${index}`}>
            {mark}
          </button>
        ))}
      </div>
      <div className="game-actions-row">
        <span className="game-hint" data-testid="tic-tac-toe-instruction">Two players · take turns on the same screen</span>
        <button className="button button-secondary" type="button" onClick={restart} data-testid="tic-tac-toe-restart">New round</button>
      </div>
    </div>
  );
}