// Sorting Algorithms In DSA;
// Bubble Sort?
// Repeatedly steps through the list, swapping adjacent elements if they are in the wrong order.

let arr = [10, 5, 12, 1, 3];
let n = arr.length;

for (i = 0; i < n - 1; i++) {
  for (j = 0; j < n - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      let temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
    }
  }
}
console.log(arr);

// =======================================================================
// Selection Sort?
// Repeatedly finds the smallest unsorted element and moves it to the front.

let arr = [12, 5, 14, 3, 2];
let n = arr.length;

for (let i = 0; i < n - 1; i++) {
  let minindex = i;
  for (let j = i + 1; j < n; j++) {
    if (arr[minindex] > arr[j]) minindex = j;
  }
  if (minindex != i) {
    let temp = arr[minindex];
    arr[minindex] = arr[i];
    arr[i] = temp;
  }
}
console.log(arr);

// ===========================================================================
// Insertion Sort?
// Builds the final sorted list one item at a time by inserting each element into its proper spot.

let arr = [18, 9, 4, 1, 3];
let n = arr.length;

for (let i = 1; i < n; i++) {
  let key = arr[i];
  let j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
}
console.log(arr);

// ===========================================================================
// Insertion Sort with Recursive Approach;
function InsertionSorting(arr) {
  let i, key, j;
  for (i = 1; i < arr.length; i++) {
    key = arr[i];
    j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}
let arr = [18, 9, 4, 1, 3];
InsertionSorting(arr);
console.log(arr);
// =============================================================================
