const { spawnSync } = require('child_process');
const path = require('path');
const { add, subtract, multiply, divide, modulo, power, sqrt, squareRoot } = require('../calculator');

const cli = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [cli, ...args], { encoding: 'utf8' });

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('negative numbers', () => expect(add(-2, -3)).toBe(-5));
  test('mixed signs', () => expect(add(-2, 5)).toBe(3));
  test('zero is identity', () => expect(add(7, 0)).toBe(7));
  test('decimals', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result can be negative', () => expect(subtract(4, 10)).toBe(-6));
  test('negative operand', () => expect(subtract(5, -3)).toBe(8));
  test('zero is identity', () => expect(subtract(7, 0)).toBe(7));
  test('decimals', () => expect(subtract(1.5, 0.25)).toBeCloseTo(1.25));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('by zero is zero', () => expect(multiply(9, 0)).toBe(0));
  test('by one is identity', () => expect(multiply(9, 1)).toBe(9));
  test('negative * positive', () => expect(multiply(-3, 4)).toBe(-12));
  test('negative * negative', () => expect(multiply(-3, -4)).toBe(12));
  test('decimals', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('non-integer result', () => expect(divide(1, 4)).toBe(0.25));
  test('negative divisor', () => expect(divide(10, -2)).toBe(-5));
  test('zero numerator', () => expect(divide(0, 5)).toBe(0));
  test('division by zero throws', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed.');
  });
  test('zero divided by zero throws', () => {
    expect(() => divide(0, 0)).toThrow();
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('remainder of positive numbers', () => expect(modulo(10, 3)).toBe(1));
  test('negative dividend', () => expect(modulo(-10, 3)).toBe(-1));
  test('evenly divisible numbers have no remainder', () => expect(modulo(6, 3)).toBe(0));
  test('modulo by zero throws', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed.');
  });
});

describe('power', () => {
  test('raises a number to a positive power', () => expect(power(2, 3)).toBe(8));
  test('zero exponent returns one', () => expect(power(2, 0)).toBe(1));
  test('supports negative powers', () => expect(power(2, -2)).toBe(0.25));
  test('rejects a non-real result', () => {
    expect(() => power(-1, 0.5)).toThrow('Exponentiation must produce a finite number.');
  });
  test('rejects a non-finite result', () => {
    expect(() => power(2, 1024)).toThrow('Exponentiation must produce a finite number.');
  });
});

describe('sqrt', () => {
  test('square root of a perfect square', () => expect(sqrt(9)).toBe(3));
  test('square root of zero', () => expect(sqrt(0)).toBe(0));
  test('negative input throws', () => {
    expect(() => sqrt(-1)).toThrow('Square root of a negative number is not allowed.');
  });
});

describe('squareRoot', () => {
  test('square root of 16 is 4', () => expect(squareRoot(16)).toBe(4));
  test('returns a non-integer square root', () => expect(squareRoot(2)).toBeCloseTo(Math.SQRT2));
  test('square root of zero is zero', () => expect(squareRoot(0)).toBe(0));
  test('negative input throws', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number is not allowed.');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['modulo', '5', '2'], '1'],
    [['power', '2', '3'], '8'],
    [['sqrt', '16'], '4'],
  ])('%j prints %s', (args, expected) => {
    const res = run(...args);
    expect(res.status).toBe(0);
    expect(res.stdout.trim()).toBe(expected);
  });

  test.each([
    [['modulo', '1', '0'], 'Modulo by zero'],
    [['power', '2', '1024'], 'finite number'],
    [['sqrt', '-1'], 'negative number'],
  ])('%j exits with an error', (args, message) => {
    const res = run(...args);
    expect(res.status).toBe(1);
    expect(res.stderr).toContain(message);
  });

  test('division by zero exits with error', () => {
    const res = run('divide', '1', '0');
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('Division by zero');
  });

  test('unknown operation prints usage', () => {
    const res = run('ad', '10', '5');
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('Usage');
  });

  test('non-numeric operand is rejected', () => {
    const res = run('add', 'x', '5');
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('operands must be numbers');
  });

  test('missing operand prints usage', () => {
    const res = run('add', '5');
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('Usage');
  });
});
