export function createGame(roomId) {
  const game = {
    roomId,
    board: Array(9).fill(null),
    currentPlayer: "X",
    winner: null,
    players: {}
  };
  global.games = global.games || {};
  global.games[roomId] = game;
  return game;
}

export function getGame(roomId) {
  global.games = global.games || {};
  return global.games[roomId];
}

export function removeGame(roomId) {
  global.games = global.games || {};
  delete global.games[roomId];
}

function checkWinner(board) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (const [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(Boolean)) return "draw";
  return null;
}

export function makeMove(game, symbol, index) {
  if (game.winner) return { error: "Game already finished", gameOver: true };
  if (game.currentPlayer !== symbol) return { error: "Not your turn" };
  if (index < 0 || index > 8) return { error: "Invalid move" };
  if (game.board[index]) return { error: "Cell already taken" };

  game.board[index] = symbol;
  const w = checkWinner(game.board);
  if (w) {
    game.winner = w;
    return { ok: true, gameOver: true, game };
  }
  game.currentPlayer = game.currentPlayer === "X" ? "O" : "X";
  return { ok: true, gameOver: false, game };
}
