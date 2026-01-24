// Simple calculator module

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

// TODO: Add multiply and divide functions

// Numeric scaling utilities

export function scale(n: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  if (inMin === inMax) {
    throw new Error('inMin cannot equal inMax');
  }
  
  const ratio = (n - inMin) / (inMax - inMin);
  return outMin + ratio * (outMax - outMin);
}

export function clampScale(n: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  const scaled = scale(n, inMin, inMax, outMin, outMax);
  return Math.min(Math.max(scaled, Math.min(outMin, outMax)), Math.max(outMin, outMax));
}
