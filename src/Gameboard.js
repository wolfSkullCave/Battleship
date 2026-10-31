import Ship from "./Ship";

export default class Gameboard {
  constructor() {
    this.shipGrid = this.createBoard();
    this.battleGrid = this.createBoard();
  }

  placeShip(ship, coords = {}, orientation = "horizontal") {
    // validate bounds
    if (coords.row > 9 || coords.row < 0 || coords.col > 9 || coords.col < 0)
      throw new Error("Ship extends past board's edge");

    // place ship
    for (let i = 0; i < ship.length; i++) {
      if (orientation === "horizontal") {
        this.shipGrid[coords.row][coords.col + i] = ship;
      }

      if (orientation === "vertical") {
        this.shipGrid[coords.row + i][coords.col] = ship;
      }
    }
  }

  // helpers
  createBoard() {
    return Array.from({ length: 10 }, () => Array(10).fill(null));
  }
}
