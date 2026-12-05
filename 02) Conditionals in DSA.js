// Starting Point...
// Valid Voter
let ans = Number(prompt("What is your age?"));

if (isNaN(ans)) {
  console.log("Wrong Input");
} else if (ans >= 18) {
  console.log("You are Valid Voter");
} else {
  console.log("You are not elligibal for Vote");
}

// ==============================================================
// Shop discount
// Broute Force Method:
let amount = Number(prompt("Final amount you need to Pay."));

if (amount > 0 && amount <= 5000) {
  console.log(amount);
} else if (amount > 5000 && amount <= 7000) {
  console.log(amount - Math.floor((5 * amount) / 100));
} else if (amount > 7000 && amount <= 9000) {
  console.log(amount - Math.floor((10 * amount) / 100));
} else if (amount > 9000) {
  console.log(amount - Math.floor((20 * amount) / 100));
} else {
  console.log("Please enter valid amount!");
}

//  Second Method Using Dry!
let amount = Number(prompt("Final amount you need to Pay."));
let dis = 0;
if (amount > 0 && amount <= 5000) {
  dis = 0;
} else if (amount > 5000 && amount <= 7000) {
  dis = 5;
} else if (amount > 7000 && amount <= 9000) {
  dis = 10;
} else if (amount > 9000) {
  dis = 20;
} else {
  console.log("Please enter valid amount!");
}
console.log(amount - Math.floor(dis * amount) / 100);
// ==============================================================
// Electricity bill
let unit = Number(prompt("Enter your Eelctricity Units"));
let price = 0;
if (unit > 400) {
  price = (unit - 400) * 13;
  unit = 400;
}
if (unit > 200 && unit <= 400) {
  price += (unit - 200) * 8;
  unit = 200;
}
if (unit > 100 && unit <= 200) {
  price += (unit - 100) * 6;
  unit = 100;
}
price += unit * 4;
console.log(price);
// ==============================================================
// PKR denomination
let amount = 4823;
if (amount >= 500) {
  console.log("500 notes:" + Math.floor(amount / 500));
  amount = amount % 500;
}
if (amount >= 100) {
  console.log("100 notes: " + Math.floor(amount / 100));
}
if (amount >= 50) {
  console.log("50 notes: " + Math.floor(amount / 50));
}
if (amount >= 20) {
  console.log("20 notes: " + Math.floor(amount / 20));
}
if (amount >= 10) {
  console.log("10 notes: " + Math.floor(amount / 10));
}
if (amount === 1) {
  console.log("1  notes: " + amount);
}
// ==============================================================
// Ternary operator:  ? :
112 > 15 ? console.log("hello") : console.log("hey");
// single
console.log(112 < 15 ? "helle" : "hey");
// ==============================================================
// Nested ternary operator:
let num = 0;
console.log(num > 0 ? "positive" : num < 0 ? "negative" : "zero");

// ===============================================================
//Switch and One case handling multiple values
// single condition:
let day = 2;
switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("invalid");
}
// multiple condition:
let Days = 3;
switch (Days) {
  case 1:
  case 2:
  case 3:
    console.log("Monday");
    break;

  case 4:
  case 5:
  case 6:
    console.log("Tuesday");
    break;

  default:
    console.log("invalid");
}
// using conditions like if or if else;
switch (true) {
  case 19 > 9:
    console.log("hello");
    break;
  case 8 < 1:
    console.log("hey");
    break;
  default:
    console.log("invalid");
}
// ==================================================================
// Switch case can't handle float value because its precision issues!
let number = 0.1 + 0.2;
switch (number) {
  case 0.3:
    console.log("hello");
    break;

  case 0.5:
    console.log("hey");
    break;

  default:
    console.log("nothing");
}

// if you really want to absolute result first scale the number up to a whole integer first.
let Number = 0.1 + 0.2;
let scaled = Math.round(number * 10); // Turns 0.30000000000000004 into 3

switch (scaled) {
  case 3:
    console.log("hello");
    break;
  case 5:
    console.log("hey");
    break;
  default:
    console.log("nothing");
}
// =============================================================================
