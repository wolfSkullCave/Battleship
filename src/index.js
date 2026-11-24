import "./styles.css";
import { createGrid } from "./grid.js";
import Gameboard, {
  AlreadyClickedError as AlreadyClickedError,
  OutOfBoundsError,
} from "./Gameboard.js";
import placeShipsRandomly from "./placeShipsRandomly";
import renderShips from "./renderShips.js";

// prep/initialise functions
function setUpBoard(playerBoard, enemyBoard) {
  createGrid("player-grid");
  createGrid("enemy-grid");

  placeShipsRandomly(playerBoard);
  placeShipsRandomly(enemyBoard);

  // Place ships on DOM
  renderShips(document.querySelectorAll("#player-grid .cell"), playerBoard);
}

function clearBoard(playerBoard, enemyBoard) {
  document.getElementById("player-grid").innerHTML = "";
  document.getElementById("enemy-grid").innerHTML = "";
}

const openModal = () => {
  document.querySelector(".modal").classList.remove("hidden");
  document.querySelector(".overlay").classList.remove("hidden");
};

const closeModal = () => {
  document.querySelector(".modal").classList.add("hidden");
  document.querySelector(".overlay").classList.add("hidden");
};

// Game logic starts

const player = new Gameboard();
const enemy = new Gameboard();

setUpBoard(player, enemy);

let gameOver = false;

// toggle enemy grid styles on hit or miss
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

// dev functions

// Usage: open /?test, then call hitAllSpaces() in the browser console.
if (new URLSearchParams(window.location.search).has("test")) {
  window.hitAllSpaces = () => {
    document
      .querySelectorAll("#enemy-grid .cell")
      .forEach((cell) => cell.click());
  };
}

// console.log(enemy.shipGrid);
