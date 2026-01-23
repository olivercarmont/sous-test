// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function clamp(n: number, min: number, max: number): number {
  if (min > max) {
    throw new Error('min cannot be greater than max');
  }
  return Math.min(Math.max(n, min), max);
}

export function inRange(n: number, min: number, max: number): boolean {
  if (min > max) {
    throw new Error('min cannot be greater than max');
  }
  return n >= min && n <= max;
}

// TODO: Add multiply and divide functions
