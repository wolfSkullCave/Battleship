import Gameboard from "./Gameboard.js";

export default class Player {
  constructor(type) {
    this.type = type;
    this.board = new Gameboard();
    this.attacks = [];
  }

  attack(coords = {}) {
    const { row, col } = coords;

    if (!this.board.validateCoords({ row, col }))
      throw new Error(`Coordinates out of range: [${row},${col}]`);

    if (this.hasAttacked({ row, col }))
      throw new Error(
        `Invalid Coordinates: [${row}, ${col}]. You have already shot this coordinate.`,
      );

    this.attacks.push({ row, col });
    return { row, col };
  }

  reciveAttack(coords = {}) {
    this.board.recieveAttack(coords);
  }

  // helpers
  hasAttacked({ row, col } = {}) {
    return this.attacks.some((a) => a.row === row && a.col === col);
  }
}
