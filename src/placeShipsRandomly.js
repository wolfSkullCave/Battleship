import getRandomInt from "./getRandomInt";
import Ship from "./Ship";

const SHIP_LENGTHS = [5, 4, 3, 1, 2];

export default function placeShipsRandomly(board) {
  for (const length of SHIP_LENGTHS) {
    let placed = false;
    while (!placed) {
      const orientation = Math.random() < 0.5 ? "vertical" : "horizontal";

      const vertical = orientation === "vertical";
      const coords = {
        row: getRandomInt(0, vertical ? 10 - length : 10),
        col: getRandomInt(0, vertical ? 10 : 10 - length),
      };
      try {
        board.placeShip(new Ship(length), coords, orientation);
        placed = true;
      } catch {
        placed = false;
      }
    }
  }
}
