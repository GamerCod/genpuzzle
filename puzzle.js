

const board = document.getElementById('puzzle-board');
const shuffleBtn = document.getElementById('shuffle-btn');
const startBtn = document.getElementById('start-btn');
const usernameInput = document.getElementById('username');
const introText = document.getElementById('intro-text');
const gameContainer = document.querySelector('.game-container');
const winMessage = document.getElementById('win-message');




let startTime;

let playerName = '';

const size = 3;
const tileCount = size * size;

let tiles = [];

function getTileSize() {

  if (window.innerWidth <= 600) {
    return 100;
  }

  return 120;
}

// Create tiles
function createTiles() {
  board.innerHTML = '';

  tiles.forEach((tileValue, index) => {
    const tile = document.createElement('div');

    // Empty tile
    if (tileValue === null) {
      tile.classList.add('tile', 'empty');
    } else {
      tile.classList.add('tile');

      // Background positions
      const row = Math.floor((tileValue - 1) / size);
      const col = (tileValue - 1) % size;

      const tileSize = getTileSize();

      tile.style.backgroundPosition =
        `-${col * tileSize}px -${row * tileSize}px`;

      tile.addEventListener('click', () => moveTile(index));
    }

    board.appendChild(tile);
  });
}

// Move tile if next to empty tile
function moveTile(index) {
  const emptyIndex = tiles.indexOf(null);

  const validMoves = [
    emptyIndex - 1,
    emptyIndex + 1,
    emptyIndex - size,
    emptyIndex + size
  ];

  // Prevent wrap-around movement
  const sameRowLeft = index === emptyIndex - 1 && Math.floor(index / size) === Math.floor(emptyIndex / size);
  const sameRowRight = index === emptyIndex + 1 && Math.floor(index / size) === Math.floor(emptyIndex / size);

  const verticalMove = index === emptyIndex - size || index === emptyIndex + size;

  if (sameRowLeft || sameRowRight || verticalMove) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];

    createTiles();

    checkWin();
  }
}

// Shuffle tiles
function shuffleTiles() {

  startTime = Date.now();

  // Start from solved state
  tiles = [1, 2, null, 4, 5, 6, 7, 8, 9];

  // Make random VALID moves
  for (let i = 0; i < 200; i++) {

    const emptyIndex = tiles.indexOf(null);

    const possibleMoves = [];

    // LEFT
    if (emptyIndex % size !== size - 1) {
      possibleMoves.push(emptyIndex + 1);
    }

    // RIGHT
    if (emptyIndex % size !== 0) {
      possibleMoves.push(emptyIndex - 1);
    }

    // UP
    if (emptyIndex + size < tileCount) {
      possibleMoves.push(emptyIndex + size);
    }

    // DOWN
    if (emptyIndex - size >= 0) {
      possibleMoves.push(emptyIndex - size);
    }

    // Pick random movable tile
    const randomMove =
      possibleMoves[Math.floor(Math.random() * possibleMoves.length)];

    // Swap
    [tiles[emptyIndex], tiles[randomMove]] =
      [tiles[randomMove], tiles[emptyIndex]];
  }

  document.documentElement.style
    .setProperty('--empty-color', 'rgb(114, 9, 114)');

  createTiles();
}

// Win check
function checkWin() {
  const winningState = [1, 2, null, 4, 5, 6, 7, 8, 9];

  const won = tiles.every((tile, index) => tile === winningState[index]);

  const endTime = Date.now();

  const solveTime = ((endTime - startTime) / 1000).toFixed(2);

  if (won) {
    setTimeout(() => {
      winMessage.textContent =
        `🎉 ${playerName} is a Certified GenFren! \n Solved in ${solveTime} seconds`;
    }, 300);

    document.documentElement.style
      .setProperty('--empty-color', 'white');


  }
}


// Initial setup
function init() {
  tiles = [1, 2, null, 4, 5, 6, 7, 8, 9];

  createTiles();

}

startBtn.addEventListener('click', () => {

  playerName = usernameInput.value;

  if (playerName === '') {
    alert('Please enter a username');
    return;
  }
  introText.textContent =
    `Welcome ${playerName}...\n

      This is the final test of being a certified GenFren.
      How fast can you put the Genlayer Logo Together?`;

  setTimeout(() => {

    document.getElementById('start-screen').style.display = 'none';


    gameContainer.style.display = 'block';


  }, 3500);

});

shuffleBtn.addEventListener('click', shuffleTiles);

init();
