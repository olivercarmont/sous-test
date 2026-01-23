// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function distance(a: number, b: number): number {
  return Math.abs(a - b);
}

export function almostEqual(a: number, b: number, epsilon: number): boolean {
  if (epsilon < 0) {
    throw new Error('Epsilon must be non-negative');
  }
  return Math.abs(a - b) <= epsilon;
}

// TODO: Add multiply and divide functions
