// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function isInteger(n: number): boolean {
  return Number.isInteger(n);
}

export function isFiniteNumber(n: number): boolean {
  return Number.isFinite(n);
}

// TODO: Add multiply and divide functions
