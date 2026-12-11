// Mastering Advance Array Problems | DSA
// Problems and Questions!
// ============================================
// Q1) Left Rotation by one Element!
let arr = [1, 2, 3, 4, 5];
let copy = arr[0];
for (let i = 0; i < arr.length - 1; i++) {
  arr[i] = arr[i + 1];
}
arr[arr.length - 1] = copy;
console.log(arr);

// Right Rotation by one Element!
let arr = [1, 2, 3, 4, 5];
let copy = arr[arr.length - 1];
for (let i = arr.length - 1; i > 0; i--) {
  arr[i] = arr[i - 1];
}
arr[0] = copy;
console.log(arr);

// ===================================================
// Q2) Left and right rotation by k element;
// Left Rotation by K Element;
let arr = [1, 2, 3, 4, 5];
let k = Number(prompt("Enter the vlaue of K: "));
for (let j = 0; j < k; j++) {
  k = k % arr.length;
  console.log(j + " execution");
  let copy = arr[0];
  for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
  }
  arr[arr.length - 1] = copy;
}
console.log(arr);

// Right Rotation by K Element;
let arr = [1, 2, 3, 4, 5];
let K = Number(prompt("Enter the value of K: "));
K = K % arr.length;
for (let j = 0; j < K; j++) {
  console.log(j + " execution");
  let copy = arr[arr.length - 1];
  for (let i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
  }
  arr[0] = copy;
}
console.log(arr);
// =======================================================================
// Left Rotation by K Element one more algorithm where time complexity is less and space complexity bit more!
let arr = [1, 2, 3, 4, 5];
let k = Number(prompt("Enter the value of k: "));
let temp = new Array(arr.length);
k = k % arr.length;
for (let i = 0; i < arr.length; i++) {
  temp[i] = arr[(i + k) % arr.length];
}
console.log(temp);

// ====================================================================
// Right Rotation by K Element one more algorithm where time complexity is less and space complexity bit more!
let arr = [1, 2, 3, 4, 5];
let k = Number(prompt("Enter the value of k: "));
let temp = new Array(arr.length);
k = k % arr.length;
for (let i = arr.length - 1; i >= 0; i--) {
  temp[i] = arr[(i + k) % arr.length];
}
console.log(temp);

// ====================================================================
//  Left Rotation by reversal & Block Swap Algorithm;
let arr = [1, 2, 3, 4, 5];
let k = Number(prompt("Enter the value of K: "));
k = k % arr.length;
reverse(0, k - 1);
reverse(k, arr.length - 1);
reverse(0, arr.length - 1);
console.log(arr);
function reverse(i, j) {
  while (i < j) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    i++;
    j--;
  }
}

// Right Rotation by reversal & Block Swap Algorithm;
let arr = [1, 2, 3, 4, 5];
let k = Number(prompt("Enter the value of k: "));
k = k % arr.length;
reverse(0, arr.length - 1);
reverse(0, k - 1);
reverse(k, arr.length - 1);
console.log(arr);
function reverse(i, j) {
  while (i < j) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    i++;
    j--;
  }
}

// ========================================================
// Q3) Remove duplicates from the sorted array;
let nums = [0, 0, 1, 1, 1, 2, 2, 3];
let j = 1;
for (let i = 0; i < nums.length - 1; i++) {
  if (nums[i] != nums[i + 1]) {
    nums[j] = nums[i + 1];
    j++;
  }
}
console.log(nums);

// =============================================================
// Q4) Merge sorted array;
let arr1 = [2, 5, 6];
let arr2 = [1, 3, 4, 8];
let merge = new Array(arr1.length + arr2.length);
let i = (j = k = 0);
while (i < arr1.length && j < arr2.length) {
  if (arr1[i] < arr2[j]) {
    merge[k++] = arr1[i++];
  } else {
    merge[k++] = arr2[j++];
  }
}
while (j < arr2.length) {
  merge[k++] = arr2[j++];
}
while (i < arr1.length) {
  merge[k++] = arr1[i++];
}

console.log(merge);

// =================================================================
// Q5) Best time to buy and sell stocks;
let prices = [7, 1, 5, 3, 6, 4];
let maxProfit = 0;
let min = prices[0];
for (let i = 0; i < prices.length; i++) {
  if (prices[i] < min) min = prices[i];
  let profit = prices[i] - min;
  maxProfit = Math.max(maxProfit, profit);
}
console.log(maxProfit);

// ===================================================================
// Q6) Sort the color;
let nums = [2, 0, 2, 1, 1, 0];
let i = 0;
let j = 0;
let k = nums.length - 1;

while (i <= k) {
  if (nums[i] == 0) {
    [nums[i], nums[j]] = [nums[j], nums[i]];
    i++;
    j++;
  } else if (nums[i] == 2) {
    [nums[i], nums[k]] = [nums[k], nums[i]];
    k--;
  } else {
    i++;
  }
}
console.log(nums);

// ===========================================================
// Q7) Maximum Subarray / kadane's algorithm;
let nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
let max = -Infinity;
let sum = 0;

for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
  max = Math.max(max, sum);
  if (sum < 0) sum = 0;
}
console.log(max);

// =================================================================
// Q8) Majority Element/ Moore's voting algorithm;
let nums = [2, 2, 1, 1, 1, 2, 2];
let ans = nums[0];
let count = 1;
for (let i = 1; i < nums.length; i++) {
  if (count == 0) {
    ans = nums[i];
    count = 1;
  } else if (count == nums[i]) count++;
  else count--;
}
console.log(ans);

// =========================================================
// Q9) Trapping Rain water;
let height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
let left = new Array(height.length);
let right = new Array(height.length);
let maxLeft = height[0],
  maxRight = height[height.length - 1];
((left[0] = maxLeft), (right[right.length - 1] = maxRight));

for (let i = 1; i < height.length; i++) {
  maxLeft = Math.max(height[i], maxLeft);
  left[i] = maxLeft;
}

for (let i = height.length - 2; i >= 0; i--) {
  maxRight = Math.max(height[i], maxRight);
  right[i] = maxRight;
}

let ans = 0;
for (let i = 0; i < height.length; i++) {
  ans += Math.min(left[i], right[i]) - height[i];
}
console.log(ans);

// =============================================================================
