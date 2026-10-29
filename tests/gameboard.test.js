import Gameboard from "../src/Gameboard";

describe("Gameboard", () => {
  describe("setup", () => {
    test("creates a 10x10 board", () => {
      const board = new Gameboard();
      expect(board.shipGrid).toHaveLength(10);
      board.shipGrid.forEach((row) => {
        expect(row).toHaveLength(10);
      });

      expect(board.battleGrid).toHaveLength(10);
      board.battleGrid.forEach((row) => {
        expect(row).toHaveLength(10);
      });
    });

    test("keeps shipGrid and battleGrid independent", () => {
      const board = new Gameboard();

      // outer arrays are different references
      expect(board.shipGrid).not.toBe(board.battleGrid);

      // each row is a different reference (catches Array(10).fill(sharedRow) bugs)
      board.shipGrid.forEach((row, r) => {
        expect(row).not.toBe(board.battleGrid[r]);
      });

      // mutating one grid must not affect the other
      board.shipGrid[0][0] = "ship";
      expect(board.battleGrid[0][0]).toBeNull();
      // expect(board.battleGrid[0][0]).toEqual({ ship: null, shot: false });
    });

    test("starts with no ships placed", () => {
      const board = new Gameboard();

      board.shipGrid.forEach((row, r) => {
        row.forEach((cell, c) => {
          expect(cell).toBeNull();
        });
      });
      board.battleGrid.forEach((row, r) => {
        row.forEach((cell, c) => {
          expect(cell).toBeNull();
        });
      });
    });
  });

  describe("placeShip", () => {
    test.todo("places a ship horizontally at the given coordinates");
    test.todo("places a ship vertically at the given coordinates");
    test.todo("rejects a ship that would extend past the board edge");
    test.todo("rejects a ship that overlaps an already placed ship");
  });

  describe("receiveAttack", () => {
    test.todo("registers a hit when a ship occupies the attacked coordinate");
    test.todo("registers a miss when no ship occupies the attacked coordinate");
    test.todo("records missed attacks");
    test.todo("ignores or reports an attack on a coordinate already targeted");
  });

  describe("game state", () => {
    test.todo("reports false when not all ships have been sunk");
    test.todo("reports true once all placed ships have been sunk");
  });
});
