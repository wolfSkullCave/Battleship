import Gameboard from "../src/Gameboard";
import Ship from "../src/Ship";

describe("Gameboard", () => {
  describe("setup", () => {
    test("creates a 10x10 board", () => {
      const board = new Gameboard();
      expect(board.shipGrid).toHaveLength(10);
      board.shipGrid.forEach((row) => {
        expect(row).toHaveLength(10);
      });

      expect(board.attacksGrid).toHaveLength(10);
      board.attacksGrid.forEach((row) => {
        expect(row).toHaveLength(10);
      });
    });

    test("keeps shipGrid and attacksGrid independent", () => {
      const board = new Gameboard();

      // outer arrays are different references
      expect(board.shipGrid).not.toBe(board.attacksGrid);

      // each row is a different reference (catches Array(10).fill(sharedRow) bugs)
      board.shipGrid.forEach((row, r) => {
        expect(row).not.toBe(board.attacksGrid[r]);
      });

      // mutating one grid must not affect the other
      board.shipGrid[0][0] = "ship";
      expect(board.attacksGrid[0][0]).toBeNull();
    });

    test("starts with no ships placed", () => {
      const board = new Gameboard();

      board.shipGrid.forEach((row) => {
        row.forEach((cell) => {
          expect(cell).toBeNull();
        });
      });

      board.attacksGrid.forEach((row) => {
        row.forEach((cell) => {
          expect(cell).toBeNull();
        });
      });
    });
  });

  describe("placeShip", () => {
    test("places a ship horizontally at the given coordinates", () => {
      const board = new Gameboard();
      const destroyer = new Ship(2);

      board.placeShip(destroyer, { row: 2, col: 3 }, "horizontal");

      // the expected cells hold this exact ship instance
      expect(board.shipGrid[2][3]).toBe(destroyer);
      expect(board.shipGrid[2][4]).toBe(destroyer);

      // neighbouring cells were not touched
      expect(board.shipGrid[2][2]).toBeNull();
      expect(board.shipGrid[2][5]).toBeNull();
      expect(board.shipGrid[1][3]).toBeNull();
      expect(board.shipGrid[3][3]).toBeNull();
    });
    test("places a ship vertically at the given coordinates", () => {
      const board = new Gameboard();
      const submarine = new Ship(3);

      board.placeShip(submarine, { row: 7, col: 1 }, "vertical");

      // check if expected rows hold the exact ship
      expect(board.shipGrid[7][1]).toBe(submarine);
      expect(board.shipGrid[8][1]).toBe(submarine);
      expect(board.shipGrid[9][1]).toBe(submarine);

      // check that surrounding rows do not hold the exact ship
      expect(board.shipGrid[6][1]).toBeNull();
      expect(board.shipGrid[5][1]).toBeNull();
      expect(board.shipGrid[4][1]).toBeNull();
      expect(board.shipGrid[7][2]).toBeNull();
      expect(board.shipGrid[8][2]).toBeNull();
      expect(board.shipGrid[9][2]).toBeNull();
    });

    describe("out-of-bounds placement", () => {
      test("rejects a ship that would extend past the right edge", () => {
        const board = new Gameboard();

        expect(() =>
          board.placeShip(new Ship(4), { row: 0, col: 8 }, "horizontal"),
        ).toThrow();
      });

      test("rejects a ship that would extend past the bottom edge", () => {
        const board = new Gameboard();

        expect(() =>
          board.placeShip(new Ship(4), { row: 7, col: 0 }, "vertical"),
        ).toThrow();
      });

      test("does not partially place a rejected ship", () => {
        const board = new Gameboard();

        expect(() =>
          board.placeShip(new Ship(4), { row: 2, col: 8 }, "horizontal"),
        ).toThrow();

        board.shipGrid.forEach((row) => {
          row.forEach((cell) => {
            expect(cell).toBeNull();
          });
        });
      });

      test.each([
        ["right edge", { row: 0, col: 6 }, "horizontal"],
        ["bottom edge", { row: 6, col: 0 }, "vertical"],
      ])(
        "allows a ship that exactly fits at the %s",
        (_label, coords, orientation) => {
          const board = new Gameboard();
          expect(() =>
            board.placeShip(new Ship(4), coords, orientation),
          ).not.toThrow();
        },
      );
    });

    test("rejects a ship that overlaps an already placed ship", () => {
      const board = new Gameboard();
      const carrier = new Ship(5);
      const battleship = new Ship(4);

      board.placeShip(carrier, { row: 1, col: 1 }, "vertical");

      expect(() =>
        board.placeShip(battleship, { row: 1, col: 1 }, "horizontal"),
      ).toThrow();
    });
  });

  describe("receiveAttack", () => {
    let board;
    beforeEach(() => {
      board = new Gameboard();
      const carrier = new Ship(5);

      board.placeShip(carrier, { row: 1, col: 1 }, "vertical");
    });

    test("registers a hit when a ship occupies the attacked coordinate", () => {
      const shot = board.recieveAttack({ row: 1, col: 1 });
      expect(shot).toBe(true);
    });

    test("registers a miss when no ship occupies the attacked coordinate", () => {
      const shot = board.recieveAttack({ row: 1, col: 2 });
      expect(shot).toBe(false);
    });

    test("records missed attacks", () => {
      board.recieveAttack({ row: 1, col: 2 });
      expect(board.attacksGrid[1][2]).toBe(false);
    });

    test("ignores or reports an attack on a coordinate already targeted", () => {
      board.recieveAttack({ row: 1, col: 1 });
      expect(() => {
        board.recieveAttack({ row: 1, col: 1 });
      }).toThrow();
    });
  });

  describe("game state", () => {
    let board;
    beforeEach(() => {
      board = new Gameboard();
      const destroyer = new Ship(2);

      board.placeShip(destroyer, { row: 1, col: 1 }, "horizontal");
    });

    test("reports false when not all ships have been sunk", () => {
      const isSunk = board.allSunk();
      expect(isSunk).toBe(false);
    });
    test("reports true once all placed ships have been sunk", () => {
      board.recieveAttack({ row: 1, col: 1 });
      board.recieveAttack({ row: 1, col: 2 });

      expect(board.allSunk()).toBe(true);
    });
  });

  describe("validate coordinates", () => {
    test("Invalid coordinates", () => {
      const board = new Gameboard();

      expect(board.validateCoords({ row: -1, col: -1 })).toBe(false);
      expect(board.validateCoords({ row: 1, col: -1 })).toBe(false);
      expect(board.validateCoords({ row: -1, col: 1 })).toBe(false);

      expect(board.validateCoords({ row: 10, col: 10 })).toBe(false);
      expect(board.validateCoords({ row: 1, col: 10 })).toBe(false);
      expect(board.validateCoords({ row: 10, col: 1 })).toBe(false);
    });
  });
});
