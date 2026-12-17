function drawBoard(container) {
  for (let i = 0; i < 10; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = i;
      cell.dataset.col = j;
      cell.dataset.clicked = false;
      cell.textContent = `${i},${j}`;

      row.appendChild(cell);
    }

    container.appendChild(row);
  }
}

function renderShips(cells, placements) {
  placements.forEach((pos) => {
    if (pos.orientation == "horizontal") {
      for (let i = 0; i < pos.ship.length; i++) {
        let row = pos.row;
        let col = pos.col + i;

        assignShipClass(cells, row, col, pos.ship.length);
      }
    }
    if (pos.orientation == "vertical") {
      for (let i = 0; i < pos.ship.length; i++) {
        let row = pos.row + i;
        let col = pos.col;

        assignShipClass(cells, row, col, pos.ship.length);
      }
    }
  });
}

function assignShipClass(cells, row, col, length) {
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

export { drawBoard, renderShips };
