export default class Ship {
  constructor(length) {
    this.length = length;
    this.hitPoints = 0;
  }

  hit() {
    this.hitPoints += 1;
  }

  isSunk() {
    return this.hitPoints >= this.length;
  }
}
