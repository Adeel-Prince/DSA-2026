// Book Allocation Problem | DSA
// - MAANG level problem;
// Problem: Allocate Minimum Pages?
// Given an array arr[] of integers, where each element arr[i] represents the number of pages in the i-th book. You also have an integer k representing the number of students. The task is to allocate books to each student such that:

// Each student receives atleast one book.
// Each student is assigned a contiguous sequence of books.
// No book is assigned to more than one student.
// All books must be allocated.

// The objective is to minimize the maximum number of pages assigned to any student. In other words, out of all possible allocations, find the arrangement where the student who receives the most pages still has the smallest possible maximum. If it is not possible to allocate books to all students, return -1;

// Solution;
function isValid(arr, mid, k) {
  let numberOfStudent = 1;
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] + sum > mid) {
      numberOfStudent++;
      sum = arr[i];
      if (numberOfStudent > k) return false;
    } else sum += arr[i];
  }
  return true;
}

function findPages(arr, k) {
  if (k > arr.length) return -1;
  let first = 0;
  let last = 0;
  let ans = -1;
  for (let i = 0; i < arr.length; i++) {
    first = Math.max(arr[i], first);
    last += arr[i];
  }
  while (first <= last) {
    let mid = Math.floor((first + last) / 2);
    if (isValid(arr, mid, k)) {
      ans = mid;
      last = mid - 1;
    } else first = mid + 1;
  }
  return ans;
}
let arr = [12, 34, 67, 90];
let k = 2;
console.log(findPages(arr, k));

// Time complexity of it: O(n log(n));
// Space complexity of it: O(1);

// ==============================================================================
