// Cyclic Sorting In DSA;
// Cyclic sort (also known as cycle sort) is an in-place sorting algorithm that places each element directly at its target index by swapping elements through cycles. In coding interviews, it's most commonly used on arrays containing numbers in a known range—like 1 to n or 0 to n-1  where it sorts in O(n) time and O(1) extra space.

let arr = [2, 8, 7, 4, 1, 5, 6, 3, 0];
let i = 0;
while (i < arr.length) {
  let correctIdx = arr[i] - 1;
  if (arr[i] != arr[correctIdx]) {
    let temp = arr[i];
    arr[i] = arr[correctIdx];
    arr[correctIdx] = temp;
  } else i++;
}
console.log(arr);

// ============================================================================
// Question and Problems;
// Q1) Find the Missing Number?
function missingNumber() {
  let i = 0;
  while (i < nums.length) {
    let correctIdx = nums[i];
    if (nums[i] < nums.length && nums[i] != nums[correctIdx]) {
      let temp = nums[i];
      nums[i] = nums[correctIdx];
      nums[correctIdx] = temp;
    } else {
      i++;
    }
  }
  for (let j = 0; j < nums.length; j++) {
    if (j != nums[j]) {
      return j;
    }
  }
  return nums.length;
}
let nums = [3, 0, 1];
console.log(missingNumber(nums));

// ===============================================================================
// Q2) Find all the Number Disappeared?
function findDisapperaNumbers(nums) {
  let i = 0;
  while (i < nums.length) {
    let correctIdx = nums[i] - 1;
    if (nums[i] != nums[correctIdx]) {
      let temp = nums[i];
      nums[i] = nums[correctIdx];
      nums[correctIdx] = temp;
    } else {
      i++;
    }
  }
  let Missing = [];
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] != j + 1) {
      Missing.push(j + 1);
    }
  }
  return Missing;
}
let nums = [4, 3, 2, 7, 8, 2, 3, 1];
console.log(findDisapperaNumbers(nums));

// =========================================================================
// Q3) Set Mismatch?
function findErrorNums(nums) {
  let i = 0;
  while (i < nums.length) {
    let correctIdx = nums[i] - 1;
    if (nums[i] !== nums[correctIdx]) {
      let temp = nums[i];
      nums[i] = nums[correctIdx];
      nums[correctIdx] = temp;
    } else {
      i++;
    }
  }
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i + 1) {
      return [nums[i], i + 1];
    }
  }
  return [-1, -1];
}
let nums = [1, 2, 2, 4];
console.log(findErrorNums(nums));
// ==========================================================================
// Q4) Find All Duplicates in an Array?
function findDuplicates(nums) {
  let i = 0;
  while (i < nums.length) {
    let correctIdx = nums[i] - 1;
    if (nums[i] !== nums[correctIdx]) {
      let temp = nums[i];
      nums[i] = nums[correctIdx];
      nums[correctIdx] = temp;
    } else {
      i++;
    }
  }
  let duplicate = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i + 1) {
      duplicate.push(nums[i]);
    }
  }
  return duplicate;
}
let nums = [4, 3, 2, 7, 8, 2, 3, 1];
console.log(findDuplicates(nums));

// =========================================================================
// Q5) Find the Duplicate Number?
function findDuplicate(nums) {
  let slow = nums[0];
  let fast = nums[0];
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
let nums = [1, 3, 4, 2, 2];
console.log(findDuplicate(nums));

// ==========================================================================
