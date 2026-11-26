export default function renderShips(domGridVar, gameBoardObj) {
  const positions = gameBoardObj.getShipPositions();

  for (const [ship, shipPositions] of positions) {
    shipPositions.forEach(({ row, col }) => {
      domGridVar.forEach((cell) => {
        const cellRow = Number(cell.dataset.row);
        const cellCol = Number(cell.dataset.col);

        if (cellRow === row && cellCol === col) {
          // cell.classList.add("ship");
          switch (ship.length) {
            case 5:
              cell.classList.add("carrier");
              break;
            case 4:
              cell.classList.add("battleship");
              break;
            case 3:
              cell.classList.add("cruiser");
              break;
            case 2:
              cell.classList.add("destroyer");
              break;
            case 1:
              cell.classList.add("submarine");
              break;
            default:
              cell.classList.add("ship");
          }
        }
      });
    });
  }
}
