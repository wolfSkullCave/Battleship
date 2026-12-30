import resetBoard from "../src/resetboard.js";

test("resetBoard returns five ship coordinates", () => {
  const coords = resetBoard();

  expect(coords).toHaveLength(5);
  expect(coords.map(({ length }) => length)).toEqual([5, 4, 3, 2, 1]);
});

test("ships fit within the board", () => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const coords = resetBoard();

    coords.forEach(({ row, col, length, orientation, ship }) => {
      expect(Number.isInteger(row)).toBe(true);
      expect(Number.isInteger(col)).toBe(true);
      expect(ship.length).toBe(length);
      expect(["horizontal", "vertical"]).toContain(orientation);

      if (orientation === "horizontal") {
        expect(row).toBeGreaterThanOrEqual(0);
        expect(row).toBeLessThan(10);
        expect(col).toBeGreaterThanOrEqual(0);
        expect(col + length).toBeLessThanOrEqual(10);
      } else {
        expect(col).toBeGreaterThanOrEqual(0);
        expect(col).toBeLessThan(10);
        expect(row).toBeGreaterThanOrEqual(0);
        expect(row + length).toBeLessThanOrEqual(10);
      }
    });
  }
});

test("ships do not overlap", () => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const coords = resetBoard();
    const occupiedCells = [];

    coords.forEach(({ row, col, length, orientation }) => {
      for (let i = 0; i < length; i++) {
        if (orientation === "horizontal") {
          occupiedCells.push(`${row},${col + i}`);
        } else {
          occupiedCells.push(`${row + i},${col}`);
        }
      }
    });

    expect(new Set(occupiedCells).size).toBe(occupiedCells.length);
  }
});
