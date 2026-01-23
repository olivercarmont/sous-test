// Simple calculator module
export function add(a, b) {
    return a + b;
}
export function subtract(a, b) {
    return a - b;
}
export function isPrime(n) {
    if (n <= 1 || !Number.isInteger(n)) {
        return false;
    }
    if (n <= 3) {
        return true;
    }
    if (n % 2 === 0 || n % 3 === 0) {
        return false;
    }
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}
export function nextPrime(n) {
    if (!Number.isInteger(n)) {
        throw new Error('Input must be an integer');
    }
    let candidate = n + 1;
    while (!isPrime(candidate)) {
        candidate++;
    }
    return candidate;
}
// TODO: Add multiply and divide functions
