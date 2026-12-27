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

// // Third variant:  sum of n Fibonacci series;
function fibonacciSum(n) {
  if (n === 0 || n === 1) return n;
  return fibonacciSum(n - 1) + fibonacciSum(n - 2);
}
let n = 6;
console.log(fibonacciSum(n));

// ===================================================================================

// Reverse array with recursion in Stack;
function reverseArray(arr, i, j) {
  // console.log(arr);
  if (i <= j) {
    temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    reverseArray(arr, i + 1, j - 1);
  }
}
let arr = [5, 12, 65, 89, 100, 0];
let temp;
reverseArray(arr, 0, arr.length - 1);
console.log(arr);

// ===============================================================================
//  Reverse String with recursion in Stack;
function push(newVal) {
  arr[currentSize] = newVal;
  currentSize += 1;
}
function pop() {
  RemovedItmes = arr[currentSize - 1];
  currentSize -= 1;
  arr.length = currentSize;
  return RemovedItmes;
}

function reverseString(string) {
  for (let i = 0; i < string.length; i++) {
    push(string[i]);
  }
  for (let i = 0; i < string.length; i++) {
    // console.log(pop());
    string[i] = pop();
    // pop();
  }
}
let arr = [];
currentSize = arr.length;
let string = "Adeel";
string = string.split("");
reverseString(string);
console.log(string);
console.log(string.join(""));
console.log("strack", arr);

// ================================================================================
// Stack with Class;
class Stack {
  arr = [];
  currentSize;
  maxSize;
  constructor(size) {
    this.maxSize = size;
    this.currentSize = this.arr.length;
  }
  push(newVal) {
    if (this.currentSize >= this.maxSize) {
      alert("stack is over flow");
    } else {
      this.arr[this.currentSize] = newVal;
      this.currentSize++;
    }
  }
  pop() {
    if (this.currentSize > 0) {
      this.currentSize--;
      this.arr.length = this.currentSize;
    } else {
      alert("Stack is already empty");
    }
  }
  dispaly() {
    console.log(this.arr);
  }
}
st = new Stack(5);
st.push(10);
st.push(20);
st.push(30);
st.dispaly();
st.pop();
st.pop();
st.dispaly();

// ======================================================================================
