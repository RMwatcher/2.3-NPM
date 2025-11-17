// use ESM in order to use import
import generateName from "sillyname";

import {randomSuperhero} from "superheroes";

let sillyName = generateName();

let randomHero = randomSuperhero();

console.log(`Hello, my name is now ${sillyName}.`);

console.log(`My Hero name is now ${randomHero}!`);