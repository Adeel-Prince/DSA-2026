// Smart Math Problems In DSA;
// What is  GCD?
// GCD stands for Greatest Common Divisor, which is the largest positive whole number that divides two or more numbers evenly with no remainder.

// Question and Problems;
// Q1) Euclidean mathematical formula with iterative approach Loop;
let a = 32;
let b = 20;

while (a != b) {
  if (a > b) a = a - b;
  else b = b - a;
}
console.log(a);

// Euclidean mathematical formula with Recursive approach;
function EuclideanGcd(a, b) {
  if (a == b) return a;
  if (a > b) return EuclideanGcd(a - b, b);
  return EuclideanGcd(b, b - a);
}
let a = 32;
let b = 20;
console.log(EuclideanGcd(a, b));

// Third Efficeint Version Euclidean mathematical formula with Recursive approach;
function GCD(a, b) {
  if (b === 0) return a;
  return GCD(b, a % b);
}
console.log(GCD(32, 20));

// ======================================================================================
// Factors of Numbers?
// A factor of a number is a whole number (or integer) that divides into that number evenly with no remainder.

//  Questions and Problems;
// Q2) Factors of number -(Brute force and optimize);
let n = 100;
for (let i = 1; i < Math.floor(Math.sqrt(n)); i++) {
  if (n % i == 0) {
    process.stdout.write(i + " ");
  }
}
for (let i = Math.floor(Math.sqrt(n)); i >= 1; i--) {
  if (n % i == 0) {
    if (n / i != i) {
      process.stdout.write(n / i + " ");
    }
  }
}

// ============================================================================
// what is sieve of Eratosthenes?
// The sieve of Eratosthenes is an ancient algorithm for finding all prime numbers up to a given limit. Named after the Greek mathematician Eratosthenes (3rd century BC), it works by crossing out multiples of each prime number starting from 2, leaving only the primes behind.

// Q3) Count of n primes Using (Sieve of eratosthenes) with iterative approach Loop;
let n = 30;
let arr = new Array(n + 1).fill(true);

for (let i = 2; i <= Math.floor(Math.sqrt(n)); i++) {
  if (arr[i]) {
    for (let j = i * i; j <= n; j += i) {
      arr[j] = false;
    }
  }
}
for (let i = 2; i < arr.length; i++) {
  if (arr[i]) process.stdout.write(i + " ");
}

// =============================================================================
// Q4) Find the Pow(x,n)?
function myPow(x, n) {
  if (n == 0) return 1.0;
  let ans = temp(x, n);
  return n < 0 ? 1 / ans : ans;
}
function temp(x, n) {
  if (n == 0) return 1;
  let ans = temp(x, parseInt(n / 2));
  if (n % 2 == 0) return ans * ans;
  return ans * ans * x;
}
let x = 2;
let n = 10;

console.log(myPow(2, 10));

// ===============================================================================
