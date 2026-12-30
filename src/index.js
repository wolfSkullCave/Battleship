import {
  drawBoard,
  renderShips,
  gameoverModal,
  markCoord,
} from "./renderBoard.js";
import "./style.css";
import Player from "./player.js";
import Ship from "./ship.js";
import resetBoard from "./resetboard.js";

// const placements = [
//   { row: 2, col: 3, orientation: "horizontal", ship: new Ship(1) },
// ];

const placements = resetBoard();
const enemyPlacements = resetBoard();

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

// Turn logic
enemyGrid.querySelectorAll(".cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    if (gameover || player !== human || cell.dataset.clicked === "true") return;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    const match = attack(enemy, row, col);
    markCoord(cell, match);

    if (enemy.gameboard.allSunk()) {
      gameover = true;
      gameoverModal(player);
      return;
    }

    if (!match) {
      player = computer;
      enemy = human;
      // window.setTimeout(() => computerAttackRandom({ row: 2, col: 3 }), 300);
      window.setTimeout(computerAttackRandom, 300);
    }
  });
});

function attack(target, row, col) {
  return target.gameboard.receiveAttack({ row, col });
}

function computerAttackRandom(coord) {
  if (gameover) return;

  const availableCells = [
    ...playerGrid.querySelectorAll('.cell[data-clicked="false"]'),
  ];

  if (availableCells.length === 0) return;

  let cell;

  if (coord) {
    for (let i = 0; i < availableCells.length; i++) {
      const availableCell = availableCells[i];

      if (
        Number(availableCell.dataset.row) === coord.row &&
        Number(availableCell.dataset.col) === coord.col
      ) {
        cell = availableCell;
        break;
      }
    }
  } else {
    const randomIndex = Math.floor(Math.random() * availableCells.length);
    cell = availableCells[randomIndex];
  }

  if (!cell) return;

  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const match = attack(enemy, row, col);

  markCoord(cell, match);

  if (enemy.gameboard.allSunk()) {
    gameover = true;
    gameoverModal(player);
    return;
  }

  if (match) {
    window.setTimeout(computerAttackRandom, 300);
  } else {
    player = human;
    enemy = computer;
  }
}
