import Ship from "./Ship";

export default class Gameboard {
  constructor() {
    this.shipGrid = this.createBoard();
    this.battleGrid = this.createBoard();
  }

  // helpers
  createBoard() {
    return Array.from({ length: 10 }, () => Array(10).fill(null));
  }
}
