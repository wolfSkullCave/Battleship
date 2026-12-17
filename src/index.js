import { drawBoard, renderShips } from "./renderBoard.js";
import "./style.css";
import Player from "./player.js";

const placements = [
  { row: 2, col: 3, orientation: "horizontal", ship: { hit: 0, length: 2 } },
  { row: 5, col: 1, orientation: "vertical", ship: { hit: 0, length: 3 } },
  { row: 5, col: 5, orientation: "vertical", ship: { hit: 0, length: 1 } },
];

const enemyPlacements = [
  { row: 0, col: 0, orientation: "horizontal", ship: { hit: 0, length: 2 } },
  { row: 3, col: 1, orientation: "vertical", ship: { hit: 0, length: 3 } },
  { row: 8, col: 5, orientation: "horizontal", ship: { hit: 0, length: 1 } },
];

const human = new Player("human");
const computer = new Player("computer");

// assign ship placements to player classes
placements.forEach((pos) => {
  human.board.placeShips(
    { row: pos.row, col: pos.col },
    pos.ship,
    pos.orientation,
  );
});

enemyPlacements.forEach((pos) => {
  computer.board.placeShips(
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

renderShips(playerGrid.querySelectorAll(".cell"), human.board.shipPos);
renderShips(enemyGrid.querySelectorAll(".cell"), computer.board.shipPos);

// game logic starts
let gameover = false;
let player = human;

while (!gameover) {
  if (player.board.allSunk()) gameover = true;
  player = player === human ? computer : human;
}

//////////////////////////////////////////////////////////////

const cells = document.querySelectorAll(".cell");

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (cell.dataset.clicked === true) return;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    const match = hitDetection(row, col, player.board.getShipPos());
    markCoord({ row, col }, match);

    cell.dataset.clicked = true;
  });
});

function hitDetection(row, col, shipPos) {
  let match = false;
  shipPos.forEach((ship) => {
    if (ship[0] === row && ship[1] === col) match = true;
  });
  return match;
}

function markCoord(coord, match) {
  const cells = document.querySelectorAll(".cell");
  let matchedCell = undefined;

  cells.forEach((cell) => {
    if (cell.dataset.row == coord.row && cell.dataset.col == coord.col) {
      matchedCell = cell;
    }
  });

  if (match) {
    matchedCell.classList.add("hit");
  } else {
    matchedCell.classList.add("miss");
  }
}

console.log("ship positions:", computer.board.getShipPos());
