import getRandomInt from "../src/getRandomInt";

describe("getRandomInt", () => {
  test("returns an integer", () => {
    expect(Number.isInteger(getRandomInt())).toBe(true);
  });
  test("returns a value greater than or equal to min", () => {
    for (let i = 0; i < 1000; i++) {
      expect(getRandomInt(3, 8)).toBeGreaterThanOrEqual(3);
    }
  });
  test("returns a value less than max", () => {
    for (let i = 0; i < 1000; i++) {
      expect(getRandomInt(3, 8)).toBeLessThan(8);
    }
  });
  test("uses default min and max when called without arguments", () => {
    for (let i = 0; i < 1000; i++) {
      const n = getRandomInt();
      expect(Number.isInteger(n)).toBe(true);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(10);
    }
  });
});
