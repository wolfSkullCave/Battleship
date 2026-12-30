export default class GameBoard {
  constructor() {
    this.board = this.createBoard();
    this.shipPos = []; // [{row, col, ship, orientation}]
  }

  placeShips(coords = {}, ship, orientation) {
    const { row, col } = coords;

    if (this.validateCoords(coords) === false)
      throw new Error("Coordinates invalid");

    for (let i = 0; i < ship.length; i++) {
      if (orientation == "horizontal") {
        this.board[row][col + i].content = ship;
        // console.log(ship);
      }
      if (orientation == "vertical") {
        this.board[row + i][col].content = ship;
      }
    }

    this.shipPos.push({
      row: row,
      col: col,
      ship: ship,
      orientation: orientation,
    });
  }

  receiveAttack(coords) {
    if (this.validateCoords(coords) === false)
      throw new Error("Coordinates invalid");

    const { row, col } = coords;
    const ship = this.board[row][col];

    let hit = false;

    if (ship.content) {
      ship.content.hit();
      hit = true;
    }

    ship.clicked = true;
    return hit;
  }

  allSunk() {
    const ships = new Set();

    this.board.forEach((row) => {
      row.forEach((cell) => {
        if (cell.content !== undefined) ships.add(cell.content);
      });
    });

    return ships.size > 0 && [...ships].every((ship) => ship.isSunk());
  }

  getShipPos() {
    let arr = [];

    this.shipPos.forEach((pos) => {
      for (let i = 0; i < pos.ship.length; i++) {
        if (pos.orientation === "horizontal") {
          arr.push([pos.row, pos.col + i]);
        }

        if (pos.orientation === "vertical") {
          arr.push([pos.row + i, pos.col]);
        }
      }
    });

    return arr;
  }

  // helper functions
  createBoard() {
    const rows = 10;
    const cols = 10;
    return Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => ({
        clicked: false,
        content: undefined,
      })),
    );
  }

  validateCoords(coords) {
    const { row, col } = coords;

    if (row < 0 || row > 9) return false;
    if (col < 0 || col > 9) return false;
    if (this.board[row][col].clicked === true) return false;

    return true;
  }
}
