// Starting Point...
// let a = 12;
// let b = "13";
// console.log(typeof(a+b));

// let c = 10;
// let d = 20;
// console.log(c+d + " is sum of 10 and 20");

// // type coercion
// console.log("1"-1);
// console.log(1-1);

// let age = Number(prompt("Enter your age"));
// console.log(typeof(age));
// --------------------------------------------------------------
// Swaping 
// let a = 10;
// let b = 20;
// let c;

// c = a;
// a = b;
// b = c;

//  one more concept
// a = a+b;
// b = a-b; 
// a = a-b;
// one more concept destructuring assignment
// [a,b] = [b,a];

// console.log(a,b);
// console.log(a);
// console.log(b);
// ------------------------------------------------------
// Operators and their questions
// let a = 12;
// let b = 22;
// console.log(b%a);
// console.log(a/b);
// console.log(Math.floor(a/b));
//
// let a = 45619;
// console.log(a%10);
// console.log(Math.floor(a/10));
// ------------------------------------------------
// Relational operator = '> , <, ≥, =<, >=, !=, ==, ===
console.log(10>7);
console.log(10<7);
console.log(10>=7);
console.log(10>=7);
console.log(10!=7);
console.log(10!==11);
// -------------------------------------------------
// logical operator:  '&&, || , !'
console.log(10>6 && 15>9);
console.log(12>5 || 9>12);
console.log(!true);

// --------------------------------------------------
// Unary operator: '++, --'
// let i = 11;
// i = i++ + ++i;
// console.log(i);

//Problems : Questions....
// Q1)
// let a = 11, b= 22;
// let c  = a+b + a++ + b++ + ++a + ++b;
// console.log("a= " + a)
// console.log("b= " + b)
// console.log("c= " +  c);

// Q2)
// let b = true; // try true and also false as well
// b++;
// console.log(b);

// Q3)
// let a = 11++;
// console.log(a);  // Give Erro: here we can't apply ++ on constant

// Q4)
// let i = 11;
// let j = --(i++);
// console.log(j);  // Give Erro: here we can't apply -- on constant

// Math Functions...
console.log(Math.round(10.5));
console.log(Math.ceil(10.2));
console.log(Math.floor(10.222));
console.log(Math.trunc(13.78));
console.log(Math.pow(2,8));
console.log(Math.sqrt(64));
console.log(Math.cbrt(64));
console.log(Math.abs(-15));
console.log(Math.max(78,54,20));
console.log(Math.min(78,54,20));
console.log(Math.random());  // By Default its gives 0 - 1 random numbers
console.log(Math.trunc((Math.random()*9000) + 1000));
//  let a = 12.7896
//  console.log(a.toFixed(2));

// Math problems: 
// Q1) Calculate area and perimeter  of ractangle?
let a = 5;
let b = 7;
console.log(a*b);
console.log(2*(a+b));

// Q2) Generate OTP?
console.log(Math.trunc((Math.random()*9000) + 1000));

// Q3) area of trinagle by Heron's fromula?
let x = 5;
let y = 4;
let z = 3;

let s = (x+y+z)/2;
console.log(s);
console.log(Math.sqrt(s* (s-x) * (s-y) * (s-z)));

//  Q4) circumference of circle
 let r = 3
 console.log(Number((2*Math.PI*r).toFixed(2)));

//-------------------------------------------------------------------------------