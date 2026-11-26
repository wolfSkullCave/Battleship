/*
Battleships logic
Turn Structure
- if ships not placed: place ships
- player attacks
- check for hit
- if hit: check for game over
- while hit: player attacks again
- end turn
*/

import Gameboard, { AlreadyClickedError, OutOfBoundsError } from "./Gameboard";
import Player from "./Player";
import { createGrid } from "./grid";
import renderShips from "./renderShips";
import Ship from "./Ship";
import "./styles.css";
import placeShipsRandomly from "./placeShipsRandomly";

// draw board
createGrid("player-grid");
createGrid("enemy-grid");

const playerOneBoard = new Gameboard();
const enemy = new Gameboard();

// place ships
const playerOneShips = [
  {
    ship: new Ship(5),
    position: { row: 0, col: 0 },
    orientation: "horizontal",
  },
  { ship: new Ship(4), position: { row: 1, col: 0 }, orientation: "vertical" },
  {
    ship: new Ship(3),
    position: { row: 1, col: 1 },
    orientation: "horizontal",
  },
  {
    ship: new Ship(2),
    position: { row: 2, col: 3 },
    orientation: "horizontal",
  },
  {
    ship: new Ship(1),
    position: { row: 5, col: 5 },
    orientation: "horizontal",
  },
];

playerOneShips.forEach((move) =>
  playerOneBoard.placeShip(move.ship, move.position, move.orientation),
);

placeShipsRandomly(enemy);
console.log(enemy.shipGrid);

// render ships
renderShips(document.querySelectorAll("#player-grid .cell"), playerOneBoard);

// Attack logic
let gameOver = false;

document.querySelectorAll("#enemy-grid .cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    let row = Number(cell.dataset.row);
    let col = Number(cell.dataset.col);
    try {
      const hit = enemy.recieveAttack({ row, col });

      cell.classList.toggle("hit", hit === true);
      cell.classList.toggle("miss", hit === false);

      if (!gameOver && enemy.allSunk()) {
        gameOver = true;
        openModal();
      }
    } catch (error) {
      if (error instanceof OutOfBoundsError) {
        console.error("Bad coordinate:", error.message);
      } else if (error instanceof AlreadyClickedError) {
        console.log(error);
      }
    }
  });
});

document.querySelector(".btn-close").addEventListener("click", closeModal);

document.querySelector(".overlay").addEventListener("click", closeModal);

// functions
function openModal() {
  document.querySelector(".modal").classList.remove("hidden");
  document.querySelector(".overlay").classList.remove("hidden");
}

function closeModal() {
  document.querySelector(".modal").classList.add("hidden");
  document.querySelector(".overlay").classList.add("hidden");
}

// dev functions

// Usage: open /?test, then call hitAllSpaces() in the browser console.
if (new URLSearchParams(window.location.search).has("test")) {
  window.hitAllSpaces = () => {
    document
      .querySelectorAll("#enemy-grid .cell")
      .forEach((cell) => cell.click());
  };
}
