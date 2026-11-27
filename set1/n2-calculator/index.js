// Name: [RALPH DAINUEL SADIARIN] | Section: [IV-BSIT-B]
// Activity: N2 - Modular Calculator | Date: [11/26/26]

const operations = require("./operations");
const formatResult = require("./formatter");
const path = require("path");

const [operation, ...rawNumbers] = process.argv.slice(2);
const numbers = rawNumbers.map(Number);

if (!operation || numbers.length < 1 || numbers.some((n) => !Number.isFinite(n))) {
  console.log("Usage: node index.js <add|subtract|multiply|divide|average> <number> [number ...]");
  process.exitCode = 1;
} else {
  try {
    let result;
    if (operation === "average") {
      result = operations.average(numbers);
    } else {
      if (numbers.length !== 2) throw new Error("This operation requires exactly two numbers.");
      const [a, b] = numbers;
      if (!["add", "subtract", "multiply", "divide"].includes(operation)) {
        throw new Error(`Unknown operation: ${operation}`);
      }
      result = operations[operation](a, b);
    }
    console.log(formatResult(operation, numbers, result));
    console.log("Program folder:", path.basename(__dirname));
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  }
}
