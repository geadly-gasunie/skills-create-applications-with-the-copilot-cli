#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations:
 *   add       (+)  - Addition:       a + b
 *   subtract  (-)  - Subtraction:    a - b
 *   multiply  (*)  - Multiplication: a * b
 *   divide    (/)  - Division:       a / b (division by zero is an error)
 *   modulo    (%)  - Modulo:         a % b (modulo by zero is an error)
 *   power     (^)  - Exponentiation: a ** b
 *   sqrt           - Square root:    √a (negative numbers are an error)
 *
 * Usage: node src/calculator.js <operation> <a> [b]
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

// Modulo; throws on modulo by zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

// Exponentiation; throws when the result is not a finite real number
function power(a, b) {
  const result = a ** b;
  if (!Number.isFinite(result)) {
    throw new Error('Exponentiation must produce a finite number.');
  }
  return result;
}

// Square root; throws for negative numbers
function sqrt(a) {
  if (a < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(a);
}

const operations = { add, subtract, multiply, divide, modulo, power, sqrt };

function main(args) {
  const [op, ...rawOperands] = args;
  const fn = operations[op];

  if (!fn || rawOperands.length !== fn.length) {
    console.error('Usage: node calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b> | <sqrt> <a>');
    process.exit(1);
  }

  const operands = rawOperands.map(Number);
  if (operands.some(Number.isNaN)) {
    console.error('Error: operands must be numbers.');
    process.exit(1);
  }

  try {
    console.log(fn(...operands));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, sqrt, squareRoot: sqrt };
