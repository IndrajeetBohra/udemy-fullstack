// cjs vs esm

import * as readline from "node:readline/promises";
// const readline = require("readline");

// Setup readline interface for reading from the command line

import { stdin as input, stdout as output } from "node:process";
const rl = readline.createInterface({ input, output });

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// Function to handle the arithmetic logic
function calculate(num1, operator, num2) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 === 0) return "Error: Division by zero";
      return num1 / num2;
    default:
      return "Invalid operator";
  }
}

// ejs method
const num1 = parseFloat(await rl.question("Enter the first number: "));
const operator = await rl.question("Enter the operator (+, -, *, /): ");
const num2 = parseFloat(await rl.question("Enter the second number: "));

if (isNaN(num1) || isNaN(num2)) {
  console.log("Error: Please enter valid numbers.");
} else {
  const result = calculate(num1, operator, num2);
  console.log(`Result: ${num1} ${operator} ${num2} = ${result}`);
}

rl.close();

// Prompt the user step-by-step CJS METHOD
// rl.question("Enter the first number: ", (answer1) => {
//   const num1 = parseFloat(answer1);

//   rl.question("Enter the operator (+, -, *, /): ", (operator) => {
//     rl.question("Enter the second number: ", (answer2) => {
//       const num2 = parseFloat(answer2);

//       // Check if inputs are valid numbers
//       if (isNaN(num1) || isNaN(num2)) {
//         console.log("Error: Please enter valid numbers.");
//       } else {
//         // Calculate and print the result
//         const result = calculate(num1, operator, num2);
//         console.log(`Result: ${num1} ${operator} ${num2} = ${result}`);
//       }

//       // Close the reading interface to terminate the program
//       rl.close();
//     });
//   });
// });
