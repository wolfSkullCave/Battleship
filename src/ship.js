class Ship {
  constructor(length) {
    this.length = length;
    this.hitPoints = 0;
  }

  hit() {
    this.hitPoints += 1;
  }

  isSunk() {
    if (this.length >= this.hitPoints) return true;
    return false;
  }
}
