// Koko Eating Banana | DSA
// MAANG level problem;
// Problem: Koko Eating Bananas?
// Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours.

// Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour.

// Koko likes to eat slowly but still wants to finish eating all the bananas before the guards return.

// Return the minimum integer k such that she can eat all the bananas within h hours.

// Solution;
function isValid(piles, speed, h) {
  let totalHours = 0;
  for (let i = 0; i < piles.length; i++) {
    if (piles[i] % speed == 0) totalHours += piles[i] / speed;
    else totalHours += Math.ceil(piles[i] / speed);

    if (totalHours > h) return false;
  }
  return true;
}
function minEatingSpeed(piles, h) {
  let first = 1;
  let last = 0;
  let ans = -1;
  for (let i = 0; i < piles.length; i++) {
    last = Math.max(piles[i], last);
  }
  while (first <= last) {
    let mid = Math.floor((first + last) / 2);
    if (isValid(piles, mid, h)) {
      ans = mid;
      last = mid - 1;
    } else first = mid + 1;
  }
  return ans;
}
let piles = [3, 6, 7, 11];
let h = 8;
console.log(minEatingSpeed(piles, h));

// Time Complexity = O(n log(n));
// Space Complexity = O(1);

// ==================================================================================
