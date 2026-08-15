// script.js - Lógica simple de Tic Tac Toe (2 jugadores en el mismo dispositivo)
const cells = Array.from(document.querySelectorAll('.cell'));
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let board = Array(9).fill(null); // null | 'X' | 'O'
let currentPlayer = 'X';
let running = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function updateStatus() {
  if (!running) return;
  status.textContent = `Turno: ${currentPlayer}`;
}

function checkWinner() {
  for (const combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(cell => cell)) return 'draw';
  return null;
}

function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (!running || board[idx]) return;
  board[idx] = currentPlayer;
  e.currentTarget.textContent = currentPlayer;

  const result = checkWinner();
  if (result === 'X' || result === 'O') {
    status.textContent = `Gana: ${result}`;
    running = false;
    highlightWinningCells(result);
    return;
  }
  if (result === 'draw') {
    status.textContent = "Empate";
    running = false;
    return;
  }

  // Cambiar turno
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function highlightWinningCells(winner) {
  for (const combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] === winner && board[b] === winner && board[c] === winner) {
      [a,b,c].forEach(i => cells[i].style.background = '#d4f5d4');
    }
  }
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  running = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.style.background = '';
  });
  updateStatus();
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', resetGame);

updateStatus();
