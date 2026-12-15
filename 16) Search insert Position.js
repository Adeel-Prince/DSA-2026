// Search insert Position In DSA;
// Search Insert Position is a classic array problem (famously LeetCode 35. Search Insert Position) where you find the index of a target value in a sorted array of distinct integers or return the index where it would be inserted to keep the array sorted.
// Because the array is sorted, you solve it in O(log n) time and O(1) extra space using binary search (finding the lower bound, or the first index where nums[i] >= target).

// Question and Probelms;
// Find target index using Search Insert Position;
function searchInsert(nums, target) {
  let first = 0,
    last = nums.length - 1;
  target = 5;

  while (first <= last) {
    let mid = Math.floor((first + last) / 2);
    if (nums[mid] == target) return mid;
    else if (nums[mid] < target) first = mid + 1;
    else last = mid - 1;
  }
  return first;
}
let nums = [1, 3, 5, 6];
console.log(searchInsert(nums));

// =====================================================================
