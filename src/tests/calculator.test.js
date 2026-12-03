const { spawnSync } = require('child_process');
const path = require('path');
const { add, subtract, multiply, divide } = require('../calculator');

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

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
  ])('%j prints %s', (args, expected) => {
    const res = run(...args);
    expect(res.status).toBe(0);
    expect(res.stdout.trim()).toBe(expected);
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
