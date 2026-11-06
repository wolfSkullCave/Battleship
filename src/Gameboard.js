import Ship from "./Ship";

export default class Gameboard {
  constructor() {
    this.shipGrid = this.createBoard();
    this.battleGrid = this.createBoard();
  }

  placeShip(ship, coords = {}, orientation = "horizontal") {
    const { row, col } = coords;
    const cells = [];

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

  recieveAttack(coords = {}) {
    const { row, col } = coords;
    let ship = this.shipGrid[row][col];

    if (this.validateCoords({ row, col }) === false)
      throw new Error(`Coordinates out of range: [${row},${col}]`);

    // Check if coords have already been shot at
    if (this.battleGrid[row][col] !== null)
      throw new Error(
        `Invalid Coordinates: [${row}, ${col}]. You have already shot this coordinate.`,
      );

    if (ship) {
      ship.hit();
      this.battleGrid[row][col] = true;
      return true;
    } else {
      this.battleGrid[row][col] = false;
      return false;
    }
  }

  // allSunk() {
  //   const ships = new Set(this.shipGrid.flat().filter(Boolean));
  //   return ships.size > 0 && [...ships].every((ship) => ship.isSunk());
  // }

  // helpers
  createBoard() {
    return Array.from({ length: 10 }, () => Array(10).fill(null));
  }

  validateCoords(coords = {}) {
    switch (coords) {
      case coords.row < 0:
        return false;
        break;
      case coords.row > 9:
        return false;
        break;
      case coords.col < 0:
        return false;
        break;
      case coords.col > 9:
        return false;
        break;
      default:
        return true;
    }
  }
}
