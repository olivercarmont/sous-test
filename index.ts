// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function mod(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a % b;
}

export function abs(n: number): number {
  return Math.abs(n);
}

// TODO: Add multiply and divide functions
