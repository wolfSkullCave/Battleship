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

  recieveAttack(coords) {
    if (this.validateCoords(coords) === false)
      throw new Error("Coordinates invalid");

    const { row, col } = coords;
    const ship = this.board[row][col];

    if (ship.content === undefined) ship.clicked = true;
    else ship.clicked = true;
    ship.content.hit();
  }

  allSunk() {
    const ships = new Set(this.board);
    let sunkShips = 0;
    let lives = 0;

    ships.forEach((ship) => {
      if (ship.content && ship.content.isSunk()) {
        sunkShips += 1;
      }

      if (ship.content) lives += 1;
    });

    if (sunkShips >= lives) return true;
    return false;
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
      new Array(cols).fill({ clicked: false, content: undefined }),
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
