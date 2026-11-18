import "./styles.css";
import { createGrid } from "./grid.js";
import Gameboard from "./Gameboard.js";
import Ship from "./Ship.js";
import getRandomInt from "./getRandomInt.js";
import renderShips from "./renderShips.js";

function randOrient() {
  if (Math.random() * 100 < 50) return "vertical";
  else return "horizontal";
}

// set up board
createGrid("player-grid");
createGrid("enemy-grid");

const player = new Gameboard();

const length = 5;
const orientation = randOrient();
const maxRow = orientation === "vertical" ? 10 - length : 9;
const maxCol = orientation === "horizontal" ? 10 - length : 9;

const coords = {
  row: getRandomInt(0, maxRow + 1),
  col: getRandomInt(0, maxCol + 1),
};

player.placeShip(new Ship(length), coords, orientation);

// Place ships on DOM
renderShips(document.querySelectorAll("#player-grid .cell"), player);

// toggle enemy grid styles on hit or miss
const hit = false;

document.querySelectorAll(".cell").forEach((cell) => {
  cell.addEventListener("click", () => {
    cell.classList.toggle("hit", hit === true);
    cell.classList.toggle("miss", hit === false);
  });
});
