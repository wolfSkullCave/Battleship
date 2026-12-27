import { drawBoard, renderShips } from "./renderBoard.js";
import "./style.css";
import Player from "./player.js";
import Ship from "./ship.js";

const placements = [
  { row: 2, col: 3, orientation: "horizontal", ship: new Ship(2) },
  { row: 5, col: 1, orientation: "vertical", ship: new Ship(3) },
  { row: 5, col: 5, orientation: "vertical", ship: new Ship(1) },
];

const enemyPlacements = [
  { row: 0, col: 0, orientation: "horizontal", ship: new Ship(2) },
  { row: 3, col: 1, orientation: "vertical", ship: new Ship(3) },
  { row: 8, col: 5, orientation: "horizontal", ship: new Ship(1) },
];

const human = new Player("human");
const computer = new Player("computer");

// assign ship placements to player classes
placements.forEach((pos) => {
  human.gameboard.placeShips(
    { row: pos.row, col: pos.col },
    pos.ship,
    pos.orientation,
  );
});

enemyPlacements.forEach((pos) => {
  computer.gameboard.placeShips(
    { row: pos.row, col: pos.col },
    pos.ship,
    pos.orientation,
  );
});

// render specific boards eg. player
const playerGrid = document.querySelector(".player-grid");
const enemyGrid = document.querySelector(".enemy-grid");

drawBoard(playerGrid);
drawBoard(enemyGrid);

renderShips(playerGrid.querySelectorAll(".cell"), human.gameboard.shipPos);
renderShips(enemyGrid.querySelectorAll(".cell"), computer.gameboard.shipPos);

// game logic starts
let gameover = false;
let player = human;
let enemy = computer;

//////////////////////////////////////////////////////////////

// Turn logic
enemyGrid.querySelectorAll(".cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    if (gameover || player !== human || cell.dataset.clicked === "true") return;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    const match = attack(enemy, row, col);
    cell.dataset.clicked = true;
    markCoord(cell, match);

    if (enemy.gameboard.allSunk()) {
      gameover = true;
      gameoverModal();
      return;
    }

    if (!match) {
      player = computer;
      enemy = human;
      window.setTimeout(computerAttack, 300);
    }
  });
});

function attack(target, row, col) {
  return target.gameboard.receiveAttack({ row, col });
}

function computerAttack() {
  if (gameover) return;

  const availableCells = [
    ...playerGrid.querySelectorAll('.cell[data-clicked="false"]'),
  ];

  if (availableCells.length === 0) return;

  const cell =
    availableCells[Math.floor(Math.random() * availableCells.length)];
  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const match = attack(enemy, row, col);

  cell.dataset.clicked = true;
  markCoord(cell, match);

  if (enemy.gameboard.allSunk()) {
    gameover = true;
    gameoverModal();
    return;
  }

  if (match) {
    window.setTimeout(computerAttack, 300);
  } else {
    player = human;
    enemy = computer;
  }
}

function markCoord(cell, match) {
  if (match) {
    cell.classList.add("hit");
  } else {
    cell.classList.add("miss");
  }
}

function gameoverModal() {
  const modal = document.getElementById("game-modal");
  const closeBtn = document.getElementById("close-modal");

  closeBtn.addEventListener("click", () => modal.close());

  // Optional: close when clicking the dimmed backdrop outside the box
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  modal.showModal();
}
