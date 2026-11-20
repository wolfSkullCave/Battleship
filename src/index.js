import "./styles.css";
import { createGrid } from "./grid.js";
import Gameboard from "./Gameboard.js";
import placeShipsRandomly from "./placeShipsRandomly";
import renderShips from "./renderShips.js";

// set up board
createGrid("player-grid");
createGrid("enemy-grid");

const player = new Gameboard();
const enemy = new Gameboard();

placeShipsRandomly(player);
placeShipsRandomly(enemy);

// Place ships on DOM
renderShips(document.querySelectorAll("#player-grid .cell"), player);

// toggle enemy grid styles on hit or miss
let hit = false;

document.querySelectorAll("#enemy-grid .cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    let row = Number(cell.dataset.row);
    let col = Number(cell.dataset.col);

    hit = enemy.recieveAttack({ row, col });

    cell.classList.toggle("hit", hit === true);
    cell.classList.toggle("miss", hit === false);
  });
});

console.log(enemy.shipGrid);
