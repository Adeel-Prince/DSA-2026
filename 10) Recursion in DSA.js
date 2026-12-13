// Recursion | DSA;
//  Stack Visualization; We called it Call Stack also! and it use the method of LIFO (Last In First Out);
//
// |                    |
// |                    |
// |                    |
// |--------------------|
// |      temp()        |
// |--------------------|
// |      enjoy()       |
// |--------------------|
// |      greet()       |
// |____________________|

// example;
greet();
function greet() {
  console.log("Good Morning Engineer's");
  enjoy();
}
function enjoy() {
  console.log("Hope so you are enjoy DSA");
  temp();
}
function temp() {
  console.log("Let's Make Today Something New!");
}

// ================================================================================
// what is Recursion?
// Computer programming: A technique where a function calls itself to solve smaller subproblems until it hits a base case (a stop condition). Without a base case, it can repeat endlessly and cause a stack overflow error.

// |                    |
// |      count(0)      |
// |--------------------|
// |      count(1)      |
// |--------------------|
// |      count(2)      |
// |--------------------|
// |      count(3)      |
// |--------------------|
// |      count(4)      |
// |--------------------|
// |      count(5)      |
// |____________________|

// Q1) Print Hey! Engineer's n times?

function count(n) {
  if (n === 0) return;
  console.log("Hey! Engineer's");
  count(n - 1);
}
count(5);
// ========================================================================
// Q2) Print natural number 1-n / n-1?
function reverse(n) {
  if (n === 0) return;
  console.log(n);
  reverse(n - 1);
}
reverse(10);

// =======================================================================
// Q3) Factorial / Sum?
// sum of n numbers;
function sum(n) {
  if (n === 1) return 1;
  return n + sum(n - 1);
}
console.log(sum(5));

// factorial of n numbers;
function fact(n) {
  if (n === 1) return n;
  return n * fact(n - 1);
}
console.log(fact(5));

// ==========================================================================
// when should be use return keyword while recursive call?
// when the previous state in stack is demand any result or something from the current state for working or execuation then used return keyword.

// ===========================================================================
// What is Fibonacci series?
// The Fibonacci series (usually called the Fibonacci sequence) is a number pattern where each number is the sum of the two numbers right before it. Usually starting with 0 and 1, it goes: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144...

// ==========================================================================
// Q4) Fibonacci series;
// First we used Iterative approach means Loop;
let n = 10;
let first = 0,
  second = 1;

process.stdout.write(first + " " + second + " ");
for (let i = 1; i <= n - 2; i++) {
  let third = first + second;
  first = second;
  second = third;
  process.stdout.write(third + " ");
}

// Second now used the Recursion approach;
function fiboNaTerms(n, first, second) {
  if (n === 0) return;
  let third = first + second;
  process.stdout.write(third + " ");
  fiboNaTerms(n - 1, second, third);
}
let n = 10;
process.stdout.write(0 + " " + 1 + " ");
fiboNaTerms(n - 2, 0, 1);

// Third variant:  sum of n Fibonacci series;
function fibonacciSum(n) {
  if (n === 0 || n === 1) return n;
  return fibonacciSum(n - 1) + fibonacciSum(n - 2);
}
let n = 6;
console.log(fibonacciSum(n));

// ===================================================================================
