import GameBoard from "../src/gameboard.js";
import Ship from "../src/ship.js";

test("receiveAttack records misses and hits, and allSunk tracks ships", () => {
  const gameboard = new GameBoard();
  const ship = new Ship(2);
  gameboard.placeShips({ row: 1, col: 1 }, ship, "horizontal");

  expect(gameboard.receiveAttack({ row: 0, col: 0 })).toBe(false);
  expect(gameboard.board[0][0].clicked).toBe(true);

  expect(gameboard.receiveAttack({ row: 1, col: 1 })).toBe(true);
  expect(gameboard.allSunk()).toBe(false);

  expect(gameboard.receiveAttack({ row: 1, col: 2 })).toBe(true);
  expect(gameboard.allSunk()).toBe(true);
});

test("board cells track clicks independently", () => {
  const gameboard = new GameBoard();

  gameboard.receiveAttack({ row: 0, col: 0 });

  expect(gameboard.board[0][0].clicked).toBe(true);
  expect(gameboard.board[0][1].clicked).toBe(false);
});

test("placing a ship outside the board throws an out-of-bounds error", () => {
  const gameboard = new GameBoard();
  const ship = new Ship(3);

  expect(() =>
    gameboard.placeShips({ row: 9, col: 9 }, ship, "vertical"),
  ).toThrow("Ship placement out of bounds");
});
