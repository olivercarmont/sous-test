// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function pow(base: number, exponent: number): number {
  if (!Number.isInteger(exponent)) {
    throw new Error('Exponent must be an integer');
  }
  return Math.pow(base, exponent);
}

export function factorial(n: number): number {
  if (!Number.isInteger(n)) {
    throw new Error('Factorial input must be an integer');
  }
  if (n < 0) {
    throw new Error('Factorial input must be non-negative');
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// TODO: Add multiply and divide functions
