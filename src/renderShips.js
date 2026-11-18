import Ship from "./Ship";

export default function renderShips(dom, gameboard) {
  //   console.log("dom: ", dom, "gamebaord:", gameboard);

  const positions = gameboard.getShipPositions();
  console.log("ship positions: ", positions);

  for (const [ships, shipPositions] of positions) {
    shipPositions.forEach(({ row, col }) => {
      dom.forEach((cell) => {
        let cellRow = cell.dataset.row;
        let cellCol = cell.dataset.col;

        if (cellRow == row && cellCol == col) {
          cell.classList.add("ship");
        }
      });
    });
  }
}
