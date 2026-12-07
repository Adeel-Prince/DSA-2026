// Pattern Programing;
// 01) Process
process.stdout.write("hello ");
process.stdout.write("world");

// using prompt-sync pakage;
let prompt = require("prompt-sync")();
let a = Number(prompt("Enter a number: "));
process.stdout.write(a);

// print stars;
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter your number: "));
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n; j++) {
    process.stdout.write("* ");
  }
  console.log();
}
// =================================================================
// Questions and Probelms;
// Q1) Right Angle Traingle;
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= i; j++) {
    process.stdout.write("* ");
  }
  console.log();
}

//=================================================================
// Q2) Print Numbers as Right Angle Traingle;
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= i; j++) {
    process.stdout.write(`${j}`);
  }
  console.log();
}

//=================================================================
// Q3) Print Characters Letters as Right Angle Traingle;
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter Your Number: "));
for (let i = 1; i <= n; i++) {
  let ascii = 65;
  for (let j = 1; j <= i; j++) {
    process.stdout.write(String.fromCharCode(ascii) + " ");
    ascii++;
  }
  console.log();
}

//=================================================================
// Q4) Inverted Right Angle Triangle...
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter Your Number: "));
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n - i + 1; j++) {
    process.stdout.write("* ");
  }
  console.log();
}

//=================================================================
// Q5) mirror right angle traingle;
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter Your Number: "));
for (let i = 1; i <= n; i++) {
  // inverted
  for (let j = 1; j <= n - i; j++) {
    process.stdout.write("  ");
  }
  // right agnle
  for (let j = 1; j <= i; j++) {
    process.stdout.write("* ");
  }
  console.log();
}

//=================================================================
// Q6) Make a x Pattern; // Note X Pattern only for Odd Numbers;
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter Your Number: "));
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n; j++) {
    if (i == j || i + j == n + 1) {
      process.stdout.write("* ");
    } else {
      process.stdout.write("  ");
    }
  }
  console.log();
}

//=================================================================
// Q7) Make a V x Pattern; // Note!  X Pattern can work for both Odd & Even Numbers;
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter Your Number: "));
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n * 2 - 1; j++) {
    if (i == j || i + j == n * 2) {
      process.stdout.write("* ");
    } else {
      process.stdout.write("  ");
    }
  }
  console.log();
}
// ==============================================================================
