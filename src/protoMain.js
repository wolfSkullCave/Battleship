import Player from "./Player.js";
import Ship from "./Ship.js";
import Gameboard from "./Gameboard.js";
import getRandomInt from "./getRandomInt.js";

const one = new Player("human");
const two = new Player("computer");

// const carrier = new Ship(5);
// const battleShip = new Ship(4);
// const cruiser = new Ship(3);
// const submarine = new Ship(3);
// const destroyer = new Ship(2);

const horizontal = "horizontal";
const vertical = "vertical";

let coords = { row: getRandomInt(), col: getRandomInt() };

one.board.placeShip(new Ship(2), coords, horizontal);
two.board.placeShip(new Ship(2), coords, vertical);

// attacks
one.attack(coords);
two.reciveAttack(one.attacks[0]);

two.reciveAttack(coords);
two.reciveAttack(coords);

// board state
console.log("Player One:", one.board.getShipPositions());
console.log("Player Two:", two.board.getShipPositions());

// Is there a winner
let winner = "No winner yet";
if (one.board.allSunk()) winner = "Player Two wins!";
if (two.board.allSunk()) winner = "Player One wins!";

console.log(winner);
