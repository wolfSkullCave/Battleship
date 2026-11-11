import Player from "./Player.js";
import Ship from "./Ship.js";
import Gameboard from "./Gameboard.js";

const one = new Player("human");
const two = new Player("computer");

// const carrier = new Ship(5);
// const battleShip = new Ship(4);
// const cruiser = new Ship(3);
// const submarine = new Ship(3);
// const destroyer = new Ship(2);

const horizontal = "horizontal";
const vertical = "vertical";

one.board.placeShip(new Ship(2), { row: 0, col: 0 }, horizontal);
two.board.placeShip(new Ship(2), { row: 0, col: 0 }, vertical);

// attacks
one.attack({ row: 0, col: 0 });
two.reciveAttack(one.attacks[0]);

two.reciveAttack({ row: 0, col: 1 });
two.reciveAttack({ row: 1, col: 0 });

// board state
console.log("Player One:", one.board.getShipPositions());
console.log("Player Two:", two.board.getShipPositions());

// Is there a winner
let winner = "No winner yet";
if (one.board.allSunk()) winner = "Player Two wins!";
if (two.board.allSunk()) winner = "Player One wins!";

console.log(winner);
