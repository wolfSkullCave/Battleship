import Ship from "./Ship";

export default function renderShips(dom, gameboard) {
  //   console.log("dom: ", dom, "gamebaord:", gameboard);

  const positions = gameboard.getShipPositions();
  // console.log("ship positions: ", positions);

  for (const [ships, shipPositions] of positions) {
    shipPositions.forEach(({ row, col }) => {
      dom.forEach((cell) => {
        let cellRow = cell.dataset.row;
        let cellCol = cell.dataset.col;

        if (cellRow == row && cellCol == col) {
          // cell.classList.add("ship");
          switch (ships.length) {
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
