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
  for (let p = 0; p < placements.length; p++) {
    const pos = placements[p];

    for (let i = 0; i < pos.ship.length; i++) {
      if (pos.orientation === "horizontal") {
        assignShipClass(cells, pos.row, pos.col + i, pos.ship.length);
      }

      if (pos.orientation === "vertical") {
        assignShipClass(cells, pos.row + i, pos.col, pos.ship.length);
      }
    }
  }
}

function assignShipClass(cells, row, col, length) {
  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];

    if (Number(cell.dataset.row) === row && Number(cell.dataset.col) === col) {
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
        case 4:
          cell.classList.add("four");
          break;
        case 5:
          cell.classList.add("five");
          break;
      }
    }
  }
}

function gameoverModal(player) {
  const modal = document.getElementById("game-modal");
  const closeBtn = document.getElementById("close-modal");

  document.getElementById("gameoverMsg").textContent =
    player && player.type === "human" ? "You Win!" : "You lose";
  closeBtn.addEventListener("click", () => modal.close());

  // Optional: close when clicking the dimmed backdrop outside the box
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  modal.showModal();
}

function markCoord(cell, match) {
  if (match) {
    cell.classList.add("hit");
  } else {
    cell.classList.add("miss");
  }

  cell.dataset.clicked = "true";
}

export { drawBoard, renderShips, gameoverModal, markCoord };
