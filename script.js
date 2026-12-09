const readlineSync = require("readline-sync");


const num1 = Number(readlineSync.question("Pehla number likho: "));
const num2 = Number(readlineSync.question("Doosra number likho: "));


console.log("\nOperation chuno:");
console.log("1. Addition (+)");
console.log("2. Subtraction (-)");
console.log("3. Multiplication (*)");
console.log("4. Division (/)");


const choice = readlineSync.question("Apni choice (1-4) likho: ");

let result;

if (choice === "1") {
  result = num1 + num2;
} else if (choice === "2") {
  result = num1 - num2;
} else if (choice === "3") {
  result = num1 * num2;
} else if (choice === "4") {
  result = num1 / num2;
} else {
  console.log("Galat choice!");
}


console.log("Result:", result);