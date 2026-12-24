const shipLengths = [
  [5, getRandomInt(2) === 1 ? "horizontal" : "vertical"],
  [4, getRandomInt(2) === 1 ? "horizontal" : "vertical"],
  [3, getRandomInt(2) === 1 ? "horizontal" : "vertical"],
  [2, getRandomInt(2) === 1 ? "horizontal" : "vertical"],
  [1, getRandomInt(2) === 1 ? "horizontal" : "vertical"],
];
const max = 10;
// console.log(shipLengths);

const coords = shipLengths.map((ship) => {
  let row =
    ship[1] === "horizontal" ? getRandomInt(max) : getRandomInt(max - ship[0]);
  let col =
    ship[1] === "vertical" ? getRandomInt(max - ship[0]) : getRandomInt(max);

  return { row: row, col: col, length: ship[0] };
});
console.log("coords:", coords);

// check for duplicates

const keys = coords.map(({ row, col }) => `${row}, ${col}`);
console.log(keys);

const dupes = keys.length !== coords.length;
console.log("dupes:", dupes);

// check for overlap

function getRandomInt(max) {
  return Math.floor(Math.random() * max + 1);
}
