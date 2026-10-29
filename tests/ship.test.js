import Ship from "../src/Ship";

describe("Ship", () => {
  test("creates a ship with the given length", () => {
    const four = new Ship(4);
    expect(four.length).toBe(4);
  });

  test("increments hits when the ship is hit", () => {
    const four = new Ship(4);
    four.hit();
    expect(four.hits).toBe(1);
  });

  test("is not sunk before its hits equal its length", () => {
    const two = new Ship(2);
    two.hit();
    expect(two.isSunk()).toBe(false);
  });

  test("is sunk once its hits equal its length", () => {
    const two = new Ship(2);
    two.hit();
    two.hit();
    expect(two.isSunk()).toBe(true);
  });
});
