import resetBoard from "../src/resetboard.js";

test("resetBoard returns five ship coordinates", () => {
  const coords = resetBoard();

  expect(coords).toHaveLength(5);
  expect(coords.map(({ length }) => length)).toEqual([5, 4, 3, 2, 1]);
  expect(
    coords.every(
      ({ row, col, orientation }) =>
        Number.isInteger(row) &&
        Number.isInteger(col) &&
        ["horizontal", "vertical"].includes(orientation),
    ),
  ).toBe(true);
});

test("check for overlapping coordinates", () => {
  const coords = resetBoard();
  console.log(coords);
});
