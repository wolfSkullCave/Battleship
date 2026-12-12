export default class Gameboard {
  constructor(container, placements) {
    this.container = container;
    this.placements = placements;
    this.drawBoard();
    this.renderShips();
  }

  drawBoard() {
    for (let i = 0; i < 10; i++) {
      const row = document.createElement("div");
      row.classList.add("row");

      for (let j = 0; j < 10; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.row = i;
        cell.dataset.col = j;
        cell.textContent = `${i},${j}`;
        row.appendChild(cell);
      }

      this.container.appendChild(row);
    }
  }

  renderShips() {
    const cells = this.container.querySelectorAll(".cell");

    this.placements.forEach((pos) => {
      if (pos.orientation == "horizontal") {
        for (let i = 0; i < pos.ship.length; i++) {
          this.assignShipClass(
            cells,
            pos.row,
            pos.col + i,
            pos.ship.length,
          );
        }
      }

      if (pos.orientation == "vertical") {
        for (let i = 0; i < pos.ship.length; i++) {
          this.assignShipClass(
            cells,
            pos.row + i,
            pos.col,
            pos.ship.length,
          );
        }
      }
    });
  }

  assignShipClass(cells, row, col, length) {
    cells.forEach((cell) => {
      if (cell.dataset.row == row && cell.dataset.col == col) {
        switch (length) {
          case 1:
            cell.classList.add("one");
            break;
          case 2:
            cell.classList.add("two");
            break;
          case 3:
            cell.classList.add("three");
            break;
        }
      }
    });
  }
}
