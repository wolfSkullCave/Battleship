/**
 * Generates placements for ships of lengths 5 through 1.
 * Returns { row, col, length, orientation } objects and retries duplicate
 * starting coordinates; coordinates are 1-based and ships may overlap.
 */

import Ship from "./ship";

export default function resetBoard() {
  const numberOfShips = 5;
  const shipSpecs = [];

  for (let i = numberOfShips; i > 0; i--) {
    shipSpecs.push([i, getRandomInt(2) === 1 ? "horizontal" : "vertical"]);
  }
  // Example: ship specs [[ 5, 'horizontal' ],[ 4, 'vertical' ], ...]

  let coords;
  do {
    coords = generateCoords(shipSpecs);
  } while (checkForOverlap(coords));

  // Example: [{ row: 2, col: 4, length: 5, orientation: "horizontal" }, ...]
  return coords;
}

function generateCoords(shipSpecs) {
  const max = 10;

  const coords = shipSpecs.map((ship) => {
    let row =
      ship[1] === "horizontal"
        ? getRandomInt(max)
        : getRandomInt(max - ship[0]);
    let col =
      ship[1] === "vertical" ? getRandomInt(max) : getRandomInt(max - ship[0]);

    return {
      row: row,
      col: col,
      length: ship[0],
      orientation: ship[1],
      ship: new Ship(ship[0]),
    };
  });

  // Example output: [{ row: 2, col: 4, length: 5, orientation: "horizontal" }, ...]
  return coords;
}

function findDuplicateCoordinates(coords) {
  let dupes = false;
  const keys = coords.map(({ row, col }) => `${row}, ${col}`);
  const set = new Set(keys);
  if (set.size !== keys.length) {
    // console.error("Duplicate coords present", keys);
    dupes = true;
  }
  return dupes;
}

function checkForOverlap(coords) {
  const occupiedCells = new Set();

  for (const { row, col, length, orientation } of coords) {
    for (let offset = 0; offset < length; offset++) {
      const cell =
        orientation === "horizontal"
          ? `${row},${col + offset}`
          : `${row + offset},${col}`;

      if (occupiedCells.has(cell)) return true;
      occupiedCells.add(cell);
    }
  }

  return false;
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}
