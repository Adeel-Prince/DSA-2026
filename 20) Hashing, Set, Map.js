// Hashing, Set, Objects, Map In DSA;
// what, how to work, why used and which use hashing?
// Hashing is a technique that turns input data of any size into a fixed-size output (called a hash or hash value) using a mathematical algorithm called a hash function. In computer science, it powers ultra-fast lookups; in security, it acts like a one-way fingerprint to verify integrity.

// How Hashing Works?
// 1. Compute the hash: A hash function takes an input (a string, key, object, or file) and deterministically maps it to a number or fixed-length string.
// 2. Map to storage (in data structures): A hash table compresses that hash into an array index—for example, index = key % 10 maps values into slots 0–9.

// Why It's Used ?
// • Speed: Average O(1) time for insert, lookup, and delete in hash tables instead of scanning everything.
// • Tamper detection: Re-hashing a file or message lets you immediately spot edits or transmission errors.

// What Uses Hashing?
// • Data structures & runtimes: Hash maps/sets, Python dict/set, Java HashMap, JavaScript Map/Set internals, and frequency/dedup counting.

// ===================================================================
// what is Set?
// A Set is an abstract data type and data structure that stores a collection of unique elements without any duplicates. Modeled after the mathematical concept of a set, it focuses on membership testing rather than element order or indexing.

// Common Operations & Time Complexity?

// Assuming a standard hash-based Set (like Set in JavaScript or set in Python):

// Operation: 	Description	Average Time Complexity
// Add / Insert: 	Adds a new element if it is not already present	(O(1))
// Delete / Remove:	Removes a specific element from the Set	(O(1))
// Has / Contains:	Checks whether an element exists in the Set	(O(1))
// Size	Returns the total number of unique elements	(O(1))

// Example Set() and its methods;
let set = new Set();
set.add(19);
set.add(20);
set.add(56);
set.add(22);
set.add(19);
console.log(set);
set.delete(56);
console.log(set);
console.log(set.has(200));
console.log(set);
console.log(set.size);

// we can also itterate set like Array;
for (let a of set) {
  console.log(a);
}
// =======================================================================
// Questions and Probelms;
// Q1) Romove the Duplicate Frequency using set or print the unique element;
let arr = [10, 45, 18, 9, 9, 10, 45, 10, 10];
let set = new Set();

for (let i = 0; i < arr.length; i++) {
  if (set.has(arr[i])) {
    set.delete(arr[i]);
  } else set.add(arr[i]);
}
console.log(set);

// =========================================================================
// Q2) Check if sentence is Pangram?
function checkIfPangram(sentence) {
  let set = new Set();
  for (let i = 0; i < sentence.length; i++) {
    let ch = sentence.charAt(i);
    set.add(ch);
  }
  return set.size == 26;
}
let sentence = "thequickbrownfoxjumpsoverthelazydog";
console.log(checkIfPangram(sentence));

// ===========================================================================
// What is Map?
// A Map (also known as a dictionary, associative array, or hash map) is a data structure that stores data as a collection of key-value pairs. Each unique key points directly to a specific value, allowing you to retrieve, update, or delete data rapidly without searching through the entire collection.

// Core Characteristics

// • Unique Keys: Every key in a Map must be unique. If you insert a new value using an existing key, it overwrites the old value.
// • Fast Lookups: Most Maps use a hashing mechanism under the hood, providing an average time complexity of \(O(1)\) (constant time) for insertions, deletions, and lookups.
// • Flexible Types: Unlike standard arrays (which use sequential integer indexes), a Map's keys can be strings, numbers, objects, or other data types depending on the programming language.

// Example Map() and its methods;;
let map = new Map();

map.set("name", "Adeel");
map.set("newname", "Ahmad");
map.set("age", 24);
map.set("isPassed", true);
map.set("contact", [1029773711]);
map.delete("newname");
console.log(map);
console.log(map.has("name"));
console.log(map.size);

// we can also itterate Map like Set and Arrays;
for (let [key, value] of map) {
  console.log(key + " -> " + value);
}

// // we can also itterate keys of Map;
for (let key of map.keys()) {
  console.log(key);
}

// // we can also itterate values of Map;
for (let values of map.values()) {
  console.log(values);
}

// ================================================================================
// Question and Problems;
// Q1) Print the frequency of each number;
let arr = [10, 3, 5, 6, 10, 1, 3, 5, 5, 7];
let map = new Map();

for (let i = 0; i < arr.length; i++) {
  if (map.has(arr[i])) {
    map.set(arr[i], map.get(arr[i]) + 1);
  } else {
    map.set(arr[i], 1);
  }
}
console.log(map);

// ==============================================================================
// Q2) Sort the people?
function sortPeople(names, heights) {
  let map = new Map();
  for (let i = 0; i < names.length; i++) {
    map.set(heights[i], names[i]);
  }

  heights.sort((a, b) => b - a);

  for (let i = 0; i < heights.length; i++) {
    names[i] = map.get(heights[i]);
  }
  return names;
}
let names = ["Mary", "John", "Emma"];
let heights = [180, 165, 170];
console.log(sortPeople(names, heights));

// =================================================================================
// Q3) Two Sum?
function twoSum(nums, target) {
  let map = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (map.has(target - nums[i])) {
      return [i, map.get(target - nums[i])];
    } else map.set(nums[i], i);
  }
  return [-1, -1];
}
let nums = [2, 7, 11, 15];
let target = 9;
console.log(twoSum(nums, target));

// =================================================================================
// Q4) Intersection of Two Arrays;
function intersection(nums1, nums2) {
  let set = new Set(nums1);
  let ans = [];
  for (let i = 0; i < nums2.length; i++) {
    if (set.has(nums2[i]) && !ans.includes(nums2[i])) {
      ans.push(nums2[i]);
    }
  }
  return ans;
}
let nums1 = [1, 2, 2, 1];
let nums2 = [2, 2];
console.log(intersection(nums1, nums2));

// ==================================================================================
// Q5) Subarray sum equal to K;
function subarraySum(nums, k) {
  let map = new Map();
  let sum = 0;
  let count = 0;
  map.set(sum, 1);
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    if (map.has(sum - k)) count += map.get(sum - k);
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}
let nums = [1, 2, 3];
let k = 3;
console.log(subarraySum(nums, k));

// =================================================================================
// Q6) Longest Subarray with sum K;
function longestSubarray(arr, k) {
  let map = new Map();
  let sum = 0;
  let longest = 0;
  map.set(0, -1);
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (map.has(sum - k)) {
      let length = i - map.get(sum - k);
      longest = Math.max(length, longest);
    }
    if (!map.has(sum)) {
      map.set(sum, i);
    }
  }
  return longest;
}
let arr = [10, 5, 2, 7, 1, -10];
let k = 15;
console.log(longestSubarray(arr, k));

// ===============================================================================
// Q7) Longest Consecutive sequence;
function longestConsecutive(nums) {
  let set = new Set(nums);
  let longest = 0;
  for (let i = 0; i < nums.length; i++) {
    set.add(nums[i]);
  }
  for (let a of set) {
    if (!set.has(a - 1)) {
      let currentNum = a;
      let length = 1;

      while (set.has(currentNum + 1)) {
        currentNum++;
        length++;
      }
      longest = Math.max(longest, length);
    }
  }
  return longest;
}
let nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1];
console.log(longestConsecutive(nums));

// Time Complexity = O(n);
// Space Complexity = O(n);

// =================================================================================
