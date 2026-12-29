/**
 * Generates placements for ships of lengths 5 through 1.
 * Returns { row, col, length, orientation } objects and retries duplicate
 * starting coordinates; coordinates are 1-based and ships may overlap.
 */
export default function resetBoard() {
  const numberOfShips = 5;
  const shipSpecs = [];

  for (let i = numberOfShips; i > 0; i--) {
    shipSpecs.push([i, getRandomInt(2) === 1 ? "horizontal" : "vertical"]);
  }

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
      ship[1] === "vertical" ? getRandomInt(max - ship[0]) : getRandomInt(max);

    return { row: row, col: col, length: ship[0], orientation: ship[1] };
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

// function checkForOverlap(coords) {
//   // console.log("checking for overlap:", coords);
//   const keys = new Array(coords.length);
//   // console.log(keys);
//   coords.forEach((key) => {
//     console.log(key);
//     for (let i = key.length; i >= 0; i--) {
//       if (key.orientation === "horizontal")
//         // keys.push([key.row, key.col + (i - 1)]);
//         keys.push({ row: key.row, col: key.col + (i - 1) });

//       if (key.orientation === "vertical")
//         // keys.push([key.row + (i - 1), key.col]);
//         keys.push({ row: key.row + (i - 1), col: key.col });
//     }
//   });

//   console.log(coords, keys);
//   const duplicates = findDuplicateCoordinates(keys);
//   console.log(duplicates);
// }

function checkForOverlap(coords) {
  const occupiedCells = new Set();

  for (const { row, col, length, orientation } of coords) {
    for (let offset = 0; offset < length; offset++) {
      const cell =
        orientation === "horizontal"
          ? `${row},${col + offset}`
          : `${row + offset}, ${col}`;

      if (occupiedCells.has(cell)) return true;
      occupiedCells.add(cell);
    }
  }

  return false;
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max + 1);
}
