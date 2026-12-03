#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations:
 *   add       (+)  - Addition:       a + b
 *   subtract  (-)  - Subtraction:    a - b
 *   multiply  (*)  - Multiplication: a * b
 *   divide    (/)  - Division:       a / b (division by zero is an error)
 *
 * Usage: node src/calculator.js <operation> <a> <b>
 * Example: node src/calculator.js add 2 3   -> 5
 */

// Addition
function add(a, b) {
  return a + b;
}

// Subtraction
function subtract(a, b) {
  return a - b;
}

// Multiplication
function multiply(a, b) {
  return a * b;
}

// Division; throws on division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

const operations = { add, subtract, multiply, divide };

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];

  if (!fn || args.length !== 3) {
    console.error('Usage: node calculator.js <add|subtract|multiply|divide> <a> <b>');
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Error: operands must be numbers.');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
