import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import Player from "./player.js";

const human = new Player("human");
const computer = new Player("computer");

let player = human;
const rl = createInterface({ input: stdin, output: stdout });
const input = await rl.question("Select a row and column to attack: ");
rl.close();

console.log(input);
