// script.js - Lógica de Tic Tac Toe con IA (fácil/medio/difícil)
const cells = Array.from(document.querySelectorAll('.cell'));
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const modeRadios = Array.from(document.querySelectorAll('input[name="mode"]'));
const difficultySelect = document.getElementById('difficulty');
const startPlayerSelect = document.getElementById('startPlayer');

let board = Array(9).fill(null); // null | 'X' | 'O'
let currentPlayer = 'X';
let running = true;
let mode = 'pvp'; // 'pvp' or 'pvc'
let difficulty = 'easy';
let computerPlayer = 'O';

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function updateStatus(text) {
  if (text) { status.textContent = text; return; }
  if (!running) return;
  status.textContent = `Turno: ${currentPlayer}`;
}

function checkWinner(simBoard = board) {
  for (const combo of winningCombos) {
    const [a,b,c] = combo;
    if (simBoard[a] && simBoard[a] === simBoard[b] && simBoard[a] === simBoard[c]) {
      return simBoard[a];
    }
  }
  if (simBoard.every(cell => cell)) return 'draw';
  return null;
}

function highlightWinningCells(winner) {
  for (const combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] === winner && board[b] === winner && board[c] === winner) {
      [a,b,c].forEach(i => cells[i].classList.add('win'));
    }
  }
}

function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (!running || board[idx]) return;
  if (mode === 'pvc' && currentPlayer === computerPlayer) return; // ignore clicks when PC's turn

  makeMove(idx, currentPlayer);
}

function makeMove(idx, player) {
  board[idx] = player;
  cells[idx].textContent = player;

  const result = checkWinner();
  if (result === 'X' || result === 'O') {
    updateStatus(`Gana: ${result}`);
    running = false;
    highlightWinningCells(result);
    return;
  }
  if (result === 'draw') {
    updateStatus('Empate');
    running = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();

  if (mode === 'pvc' && running && currentPlayer === computerPlayer) {
    // give a small delay for UX
    setTimeout(() => {
      const move = computeAIMove(board.slice(), difficulty, computerPlayer);
      makeMove(move, computerPlayer);
    }, 300);
  }
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = startPlayerSelect.value;
  running = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('win');
  });
  difficulty = difficultySelect.value;
  computerPlayer = (mode === 'pvc' && startPlayerSelect.value === 'X') ? 'O' : 'X';
  updateStatus();

  // If computer starts, trigger its move
  if (mode === 'pvc' && currentPlayer === computerPlayer) {
    setTimeout(() => {
      const move = computeAIMove(board.slice(), difficulty, computerPlayer);
      makeMove(move, computerPlayer);
    }, 350);
  }
}

modeRadios.forEach(r => r.addEventListener('change', (e) => {
  mode = e.target.value;
  difficultySelect.disabled = (mode !== 'pvc');
}));

difficultySelect.addEventListener('change', (e) => {
  difficulty = e.target.value;
});

startPlayerSelect.addEventListener('change', (e) => {
  // Restart so selection takes effect
  resetGame();
});

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', resetGame);

// AI implementations
function computeAIMove(simBoard, level, aiPlayer) {
  const avail = availableMoves(simBoard);
  if (level === 'easy') return easyMove(avail);
  if (level === 'medium') return mediumMove(simBoard, aiPlayer) ?? easyMove(avail);
  return hardMove(simBoard, aiPlayer);
}

function availableMoves(simBoard) {
  const moves = [];
  simBoard.forEach((v, i) => { if (!v) moves.push(i); });
  return moves;
}

function easyMove(avail) {
  return avail[Math.floor(Math.random() * avail.length)];
}

function mediumMove(simBoard, aiPlayer) {
  // 1) Win if possible
  for (const i of availableMoves(simBoard)) {
    const copy = simBoard.slice(); copy[i] = aiPlayer;
    if (checkWinner(copy) === aiPlayer) return i;
  }
  // 2) Block opponent
  const opp = aiPlayer === 'X' ? 'O' : 'X';
  for (const i of availableMoves(simBoard)) {
    const copy = simBoard.slice(); copy[i] = opp;
    if (checkWinner(copy) === opp) return i;
  }
  // 3) Take center if available
  if (!simBoard[4]) return 4;
  // 4) Take a corner if available
  const corners = [0,2,6,8].filter(i => !simBoard[i]);
  if (corners.length) return corners[Math.floor(Math.random()*corners.length)];
  // 5) else random
  const avail = availableMoves(simBoard);
  return avail[Math.floor(Math.random() * avail.length)];
}

// Minimax for perfect play
function hardMove(simBoard, aiPlayer) {
  const best = minimax(simBoard, aiPlayer, aiPlayer, 0);
  return best.index;
}

function minimax(simBoard, player, aiPlayer, depth) {
  const avail = availableMoves(simBoard);
  const winner = checkWinner(simBoard);
  if (winner === aiPlayer) return { score: 10 - depth };
  if (winner === (aiPlayer === 'X' ? 'O' : 'X')) return { score: depth - 10 };
  if (winner === 'draw') return { score: 0 };

  const moves = [];
  for (const i of avail) {
    const move = {};
    move.index = i;
    simBoard[i] = player;

    const result = minimax(simBoard, player === 'X' ? 'O' : 'X', aiPlayer, depth + 1);
    move.score = result.score;

    simBoard[i] = null;
    moves.push(move);
  }

  let bestMove;
  if (player === aiPlayer) {
    // maximize
    let bestScore = -Infinity;
    for (const m of moves) {
      if (m.score > bestScore) { bestScore = m.score; bestMove = m; }
    }
  } else {
    // minimize
    let bestScore = Infinity;
    for (const m of moves) {
      if (m.score < bestScore) { bestScore = m.score; bestMove = m; }
    }
  }
  return bestMove;
}

// Inicializar
currentPlayer = startPlayerSelect.value;
mode = document.querySelector('input[name="mode"]:checked').value;
difficulty = difficultySelect.value;
computerPlayer = (mode === 'pvc' && startPlayerSelect.value === 'X') ? 'O' : 'X';
updateStatus();

// Si la computadora empieza en modo pvc
if (mode === 'pvc' && currentPlayer === computerPlayer) {
  setTimeout(() => {
    const move = computeAIMove(board.slice(), difficulty, computerPlayer);
    makeMove(move, computerPlayer);
  }, 350);
}
