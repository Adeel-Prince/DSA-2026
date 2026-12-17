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
// Problem: Capacity To Ship Packages Within D Days?
// A conveyor belt has packages that must be shipped from one port to another within days days.

// The ith package on the conveyor belt has a weight of weights[i]. Each day, we load the ship with packages on the conveyor belt (in the order given by weights). We may not load more weight than the maximum weight capacity of the ship.

// Return the least weight capacity of the ship that will result in all the packages on the conveyor belt being shipped within days days.

// Solution;
function shipWithinDays(weights, days) {
  let left = Math.max(...weights);
  let right = weights.reduce((sum, w) => sum + w, 0);

  let canShip = (capacity) => {
    let daysNedeed = 1;
    let currentLoad = 0;

    for (let weight of weights) {
      if (currentLoad + weight > capacity) {
        daysNedeed++;
        currentLoad = weight;
      } else {
        currentLoad += weight;
      }
    }
    return daysNedeed <= days;
  };
  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    if (canShip(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
}
let weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let days = 5;
console.log(shipWithinDays(weights, days));

// Time Complexity: O(n log(sum-max)): Each binary search step runs an O(n) scan across weights.
// Space Complexity: O(1): Uses only constant extra variables

// ==============================================================================
