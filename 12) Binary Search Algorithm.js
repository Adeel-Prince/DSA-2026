// Binary Search Algorithm In DSA;
//  Binary Search?
// Binary search (also called half-interval search, logarithmic search, or binary chop) is an algorithm that finds a target value inside a sorted list or search space by repeatedly cutting the remaining range in half.

// Time complexity: O(log n) in the average and worst cases (O(1) best case if the first middle check hits);
// Space complexity: O(1) iterative (using a while loop) or O(log n) recursive (using call stack frames).
// Key requirement: The data must be sorted (or monotonic) before you start.

// Question and Problems;
// Q1) Find the target number using Binary Search; Recursive Approach;

let arr = [2, 5, 8, 9, 12, 18, 20, 25, 67, 101, 125];
let index = binarySearch(arr, 0, arr.length - 1, 18);
if (index == -1) console.log("target is not found!");
else console.log("target is found at " + index + " index");

function binarySearch(arr, first, last, target) {
  while (first <= last) {
    let mid = Math.floor((first + last) / 2);
    if (arr[mid] == target) return mid;
    else if (arr[mid] > target) return (last = mid - 1);
    else first = mid + 1;
  }
  return -1;
}

// =======================================================================
// Q2) Find the target number using Binary Search Ittreative Appraoch;
let arr = [2, 5, 8, 9, 12, 18, 20, 25, 67, 101, 125];
let target = 67;
let first = 0;
let last = arr.length - 1;
let position;
while (first <= last) {
  let mid = Math.floor((first + last) / 2);
  if (arr[mid] === target) {
    position = mid;
    break;
  } else if (arr[mid] < target) {
    first = mid + 1;
  } else {
    last = mid - 1;
  }
}
console.log(position);

// ========================================================================
