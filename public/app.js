const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const winnerPopup = document.getElementById("winnerPopup");
const winnerMessage = document.getElementById("winnerMessage");
const closePopup = document.getElementById("closePopup");

let board = Array(9).fill(null);
let currentPlayer = "X";
let winner = null;

function renderBoard() {
  boardEl.innerHTML = "";

  board.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = value || "";
    cell.addEventListener("click", () => handleMove(index));
    if (winner || value) {
      cell.classList.add("disabled");
    }
    boardEl.appendChild(cell);
  });
}

function handleMove(index) {
  if (board[index] || winner) return;

  board[index] = currentPlayer;

  if (checkWinner()) {
  winner = currentPlayer;
  winnerMessage.textContent = `🎉 Congratulations! Player ${winner} wins!`;
  winnerPopup.style.display = "flex";
  } else if (board.every(cell => cell !== null)) {
  winner = "draw";
  winnerMessage.textContent = "🤝 It's a Draw!";
  winnerPopup.style.display = "flex";
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
  }

  renderBoard();
}

function checkWinner() {
  const patterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  return patterns.some(([a,b,c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

resetBtn.addEventListener("click", () => {
  board = Array(9).fill(null);
  currentPlayer = "X";
  winner = null;
  statusEl.textContent = "Player X's turn";
  renderBoard();
});

closePopup.addEventListener("click", () => {
  // Reset game
  board = Array(9).fill(null);
  currentPlayer = "X";
  winner = null;

  statusEl.textContent = "Player X's turn";
  winnerPopup.style.display = "none";

  renderBoard();
});

// Initial Render
renderBoard();
