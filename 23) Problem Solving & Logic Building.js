// Problem Solving and Logic Building;

//  How to Build Logical Skills in Data Structure and Algorithm;
// - Understand Complete Problem.
// - Find Solution in General Way.
// - Break the Problem in parts.
// - Think Coding Solution.
// - Re-Analyse Solution.
// - Then Write Code.

// - Example
// Find Even Values from array, Make Double of every element and Find Array length manually?
let arr = [10, 19, 6, 18, 45, 68, 90, 35, 100];
let EvenArr = [];
let count = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 == 0) {
    count++;
    EvenArr.push(arr[i] * 2);
  }
}
// for(let i=0; i<EvenArr.length; i++){
//     EvenArr[i] = EvenArr[i] * 2;
// };

// for(let i=0; i<EvenArr.length; i++){
//     count++;
// }
console.log(EvenArr);
console.log(count);

// ========================================================================
