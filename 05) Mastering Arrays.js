// Mastering Arrays | DSA
// Arrays with push, pop;
let arr = [];
arr.push(100);
arr.push(false);
arr.push("adeel");
arr.push(20);
console.log(arr[1]);
arr.pop();
console.log(arr);

// second concepts;
let arr = [];
arr[0] = 10;
arr[1] = 20;
arr[2] = 30;
arr[7] = 40;

console.log(arr);
// Note in JS array are dynamics even that the size is fixed!
let arr = new Array(3);
arr[0] = 10;
arr[1] = 20;
arr[2] = 30;
arr[3] = 40;
console.log(arr);

// By using Prompt window;
let arr = new Array(5);
arr[0] = Number(prompt("Enter a number"));
arr[1] = Number(prompt("Enter a number"));
arr[2] = Number(prompt("Enter a number"));
arr[3] = Number(prompt("Enter a number"));
arr[4] = Number(prompt("Enter a number"));
console.log(arr);

// By Using Loops!
let arr = new Array(5);
for (let i = 0; i < arr.length; i++) {
  arr[i] = Number(prompt("Enter a number"));
}
console.log(arr);

sum of n elements in array;
let arr = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum = arr[i] + sum;
}
console.log(sum);

// ========================================================
// Insertion in Array;
let prompt = require("prompt-sync")();
let newElem = Number(prompt("Enter your number to insert"));
let arr = [60,30,10,77,50];
let position = 2;
for(let i=arr.length-1; i>=0; i--){
  if(i>=position){
    arr[i+1] = arr[i]
    if(i == position){
      arr[i] = newElem;
    };
  };
};
console.log(arr);

// ===================================================
// Deletion in Array;
let RemoveElem = Number(prompt("Enter the number to remove"));
let arr = [60, 30, 10, 77, 50, 211];
for (let i = RemoveElem; i < arr.length; i++) {
  arr[i] = arr[i + 1];
}
arr.length = arr.length - 1;
console.log(arr);

// ===================================================
// Searching in Array;
let arr = [60, 30, 10, 77, 50, 211];
let item = 211;
let index;
for(let i=0; i<arr.length; i++){
  if(arr[i] === item){
    index = i;
    break;
  };
};
console.log(index);
console.log(arr.indexOf(item));

// ==================================================
// Merge two Array;
let arr1 = [60, 30, 10, 77, 50, 211];
let arr2 = [22,55,87,5];
let arr3 = [];
for(let i=0; i<arr1.length; i++){
  arr3[i] = arr1[i]
};
for(let i=0; i<arr2.length; i++){
  arr3[arr1.length + i] = arr2[i];
};
console.log(arr3);

// =====================================================
// Merge Two array with while loop
let arr1 = [60, 30, 10, 77, 50, 211];
let arr2 = [22, 55, 87, 5];
let arr3 = [];
let a1 = 0;
let a2 = 0;
let a3 = 0;
while (a1 < arr1.length && a2 < arr2.length) {
  if (arr1[a1] < arr2[a2]) {
    arr3[a3] = arr1[a1];
    a1++;
  } else {
    arr3[a3] = arr2[a2];
    a2++;
  }
  a3++;
}
while (a1 < arr1.length) {
  arr3[a3] = arr1[a1];
  a1++;
  a3++;
}
console.log(arr3);
// ===================================================
// Questions and Problems;
// Find maximum;
let arr = [10, 4, 100, 69, 2];
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (max < arr[i]) {
    max = arr[i];
  }
}
console.log(max);

// Find Mimimum;
let arr = [10, 1, 4, 2, 88];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (min > arr[i]) {
    min = arr[i];
  }
}
console.log(min);

// second maximum;
let arr = [10, 30, 40, 40, 40];
let max = Math.max(arr[0], arr[1]);
let sMax = Math.min(arr[0], arr[1]);
for (let i = 2; i < arr.length; i++) {
  if (arr[i] > max) {
    sMax = max;
    max = arr[i];
  } else if (arr[i] > sMax && max != arr[i]) {
    sMax = arr[i];
  }
}
console.log(sMax);

// ===========================================================
// Reverse Arrays; with exta space or array;
let arr = [10, 20, 30, 40, 50];
let temp = new Array(arr.length);

let j = 0;
for (let i = arr.length - 1; i >= 0; i--) {
  temp[j] = arr[i];
  j++;
}
console.log(temp);

// Reverse Arrays; without exta space or array;
let arr = [10, 20, 30, 40, 50];

let i = 0;
j = arr.length - 1;

while (i != j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
  i++;
  j--;
}
console.log(arr);

// ===================================================
// Two pointer algorithm;
let arr = [1, 1, 0, 1, 0, 1, 0, 0, 1];

let i = 0;
let j = 0;
while (i < arr.length) {
  if (arr[i] == 0) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[i] = temp;
    i++;
  }
  j++;
}
console.log(arr);

// ============================================================
