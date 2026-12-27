const numberOfShips = 5;
const shipSpecs = [];

for (let i = numberOfShips; i > 0; i--) {
  shipSpecs.push([i, getRandomInt(2) === 1 ? "horizontal" : "vertical"]);
}

let coords = generateCoords(shipSpecs);
while (findDuplicateCoordinates(coords)) coords = generateCoords(shipSpecs);
console.log("coords:", coords);

checkForOverlap(coords);

/////////////////////////////////////////////////////////////

function generateCoords(shipSpecs) {
  const max = 10;
  // console.log(shipSpecs);

  const coords = shipSpecs.map((ship) => {
    let row =
      ship[1] === "horizontal"
        ? getRandomInt(max)
        : getRandomInt(max - ship[0]);
    let col =
      ship[1] === "vertical" ? getRandomInt(max - ship[0]) : getRandomInt(max);

    return { row: row, col: col, length: ship[0], orientation: ship[1] };
  });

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
  const occupiedSpaces = [];
  for (let i = coords.length; i > 0; i--) {
    occupiedSpaces[i] = [];
  }

  coords.forEach((x) => {
    if (x.orientation === "horizontal") {
      for (let i = x.length; i > 0; i--) {
        occupiedSpaces[i].push({ row: (x.row += 1) });
      }
    }
    if (x.orientation === "vertical") {
      for (let i = x.length; i > 0; i--) {
        occupiedSpaces[i].push({ col: (x.col += 1) });
      }
    }
  });

  console.log("check for overlap:", occupiedSpaces);
  return occupiedSpaces;
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max + 1);
}
