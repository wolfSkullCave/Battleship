import GameBoard from "./gameboard.js";

export default class Player {
  constructor(type) {
    this.type = type;
    this.board = new GameBoard();
  }
}
