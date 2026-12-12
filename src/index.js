import Gameboard from "./gameboard.js";
import "./style.css";

const placements = [
  { row: 2, col: 3, orientation: "horizontal", ship: { hit: 0, length: 2 } },
  { row: 5, col: 1, orientation: "vertical", ship: { hit: 0, length: 3 } },
  { row: 5, col: 5, orientation: "vertical", ship: { hit: 0, length: 1 } },
];

const board = new Gameboard(document.querySelector(".container"), placements);
