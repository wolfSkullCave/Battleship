import Ship from "./Ship";

export default class Gameboard {
  constructor() {
    this.shipGrid = this.createBoard();
    this.battleGrid = this.createBoard();
  }

  placeShip(ship, coords = {}, orientation = "horizontal") {
    const cells = [];
    const { row, col } = coords;

    if (orientation === "horizontal") {
      for (let i = 0; i < ship.length; i++) {
        cells.push({ row: row, col: col + i });
      }
    }

    if (orientation === "vertical") {
      for (let i = 0; i < ship.length; i++) {
        cells.push({ row: row + i, col });
      }
    }

    // validate cells
    cells.forEach((cell) => {
      // check that coords are not undefined
      if (!Number.isInteger(cell.row) || !Number.isInteger(cell.col))
        throw new Error(
          `cell (${cell.row}, ${cell.col}) is not a valid coordinate`,
        );

      // out of bounds check
      if (cell.row > 9 || cell.row < 0 || cell.col > 9 || cell.col < 0)
        throw new Error(
          `cell (${cell.row}, ${cell.col}) is not on the gameboard (less than 0 or greater than 9)`,
        );

      // check if cell positions on shipBoard are already occupied
      if (this.shipGrid[cell.row][cell.col] !== null)
        throw new Error(`cell (${cell.row}, ${cell.col}) is already occupied`);
    });

    // place ships
    cells.forEach((cell) => {
      this.shipGrid[cell.row][cell.col] = ship;
    });
  }

  // helpers
  createBoard() {
    return Array.from({ length: 10 }, () => Array(10).fill(null));
  }
}
