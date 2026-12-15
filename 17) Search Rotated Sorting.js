// Search in Rotated Sorted Array In DSA;
// Search in rotated Sorted array ?
// Search in Rotated Sorted Array is a classic algorithm problem where you find the index of a target value inside an originally sorted array that has been shifted around a pivot point, returning -1 if it isn't there

// Question and Problems;
// Find Target index Using Search in Rotated Sorted Array;
function SearchRSA(nums) {
  let first = 0,
    last = nums.length - 1,
    target = 0;
  while (first <= last) {
    let mid = Math.floor((first + last) / 2);
    if (nums[mid] == target) return mid;
    if (nums[first] <= nums[mid]) {
      if (target >= nums[first] && target <= nums[mid]) last = mid;
      else first = mid + 1;
    } else {
      if (target >= nums[mid + 1] && target <= nums[last]) first = mid + 1;
      else last = mid;
    }
  };
  return -1;
};
let nums = [4, 5, 6, 7, 0, 1, 2];
console.log(SearchRSA(nums));

// ==================================================================================
