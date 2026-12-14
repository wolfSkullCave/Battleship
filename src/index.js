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

// assign ship placements to player class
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
// renderShips(enemyGrid.querySelectorAll(".cell"), computer.board.shipPos);

let player = human;
