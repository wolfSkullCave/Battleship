export function createGrid(id) {
  const grid = document.getElementById(id);
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = row; // row number
      cell.dataset.col = col; // col number
      grid.appendChild(cell);
    }
  }
}
