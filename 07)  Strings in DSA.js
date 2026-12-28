// Strings in JavaScript with DSA;
// introduction; Srting is combination of characters and not a array which is combination of multiple characters but i can behave like array;
let arr = [10, 20, 30, 40];
arr[1] = 100;
console.log(arr);

let s = "adeel";
s[0] = "A"; // Note the string immutable and not assign by using index directly;
console.log(s);

// ================================================================
// -methods of string;
// 01) Length - Returns string length;
let s = "adeelahmad";
console.log(s.length);

// ================================================================
// 02) slice(start, end) - Extracts substring;
let S = "softwareengineer";
console.log(S.slice(0, 4));
console.log(S.slice(-8, -2)); // note! slice method can also work with negative indexes;

// ==================================================================
// 03) substring(start, end) - Similar to slice , but not work with negative indexes;
let S = "softwareengineer";
console.log(S.substring(0, 4));
console.log(S.substring(8));
console.log(S.substring(-8, -2)); // but this does not work this!

// ====================================================================
// 04) substr(start, length) - Extracts part of string with length;
let S = "softwareengineer";
console.log(S.substr(0, 4));
console.log(S.substr(8));
console.log(S.substr(8, 0)); // Note its return nothing or empty output;
console.log(S.substr(0, -4)); //  Note its also return nothing or empty output;

// ======================================================================
// 05) toUpperCase() - Converts to uppercase;
let S = "softwareengineer";
console.log(S.toUpperCase());

// ========================================================================
// 06) toLowerCase()- Converts to lowercase;
let S = "SOFTWAREENGINEER";
console.log(S.toLowerCase());

// =========================================================================
// 07) concat() - Concatenates strings;
let S = "software";
console.log(S.concat(" ", "engineer", " ", "Boy"));

// ========================================================================
// 08) trim() - Removes spaces from both sides;
let S = "              softwareengineer                ";
console.log(S.trim());

// =========================================================================
// 09) indexOf(substring) - Returns first index of substring.
let S = "softwareengineer";
console.log(S.indexOf("engineer"));
console.log(S.indexOf("boy")); // this give -1 because boy is not found;
console.log(S.indexOf("Software")); // this give -1 because S Captitlize and is not found;
console.log(S.indexOf("a"));
console.log(S.indexOf("a", 5));

// ============================================================================
// 10) lastIndexOf(substring) - Returns last index of substring;
let S = "softwareengineer";
console.log(S.lastIndexOf("engine"));
console.log(S.lastIndexOf("boy")); // this give -1 because boy is not found;
console.log(S.lastIndexOf("engine", 8));

// ============================================================================
// 11) includes (substring) - Checks if substring exists;
let S = "softwareengineer";
console.log(S.includes("ware"));
console.log(S.includes("boy")); // return fasle bcz boy is not exists in S;

// ============================================================================
// 12) startsWith(substring) - Checks if string starts with substring.
let S = "softwareengineer";
console.log(S.startsWith("soft"));
console.log(S.startsWith("engineer")); // return false bcz string is not start from it;
console.log(S.startsWith("Soft")); //  // also return false bcz string is not start from capital S;
console.log(S.startsWith("engine", 8));

// =============================================================================
// 13) endsWith(substring) - Checks if string ends with substring.
let S = "softwareengineer";
console.log(S.endsWith("engineer"));
console.log(S.endsWith("soft")); // return false bcz string is not end from it;
console.log(S.endsWith("Engineer")); // also return false bcz string is not end from capital E;

// =============================================================================
// 14) replace(old, new) - Replaces first occurrence of substring.
let S = "softwareengineer";
let updatedS = S.replace("software", "electical");
// console.log(updatedS);
console.log(S); // Note! its still immutable not changed!
console.log(S.replace(/software/g, "electrical")); // using Regex replaced all;
console.log(S.replace("ElectricalEngineer", /Electrical/i, "Software")); // case-insensitive

// ===============================================================================
// 15) replaceAll(old, new) - Replaces all occurrences;
let S = "software engineer boy";
console.log(S.replaceAll("software", "electrical"));

// ==============================================================================
// 16) split(separator) - Splits string into an array;
let S = "softwareengineer";
console.log(S.split(" ")); // return array with whole one element;
console.log(S.split()); // return array with whole one element;
console.log(S.split(""));
console.log(S.split("", 8)); //  Using the limit parameter

// ===============================================================================
// 17) charAt (index) - Returns character at index;
let S = "softwareengineer";
console.log(S.charAt(4));

// ===============================================================================
// 18) charCodeAt (index) - Returns Unicode value of character;
let S = "softwareengineer";
console.log(S.charCodeAt(8));

// ================================================================================
// Problems and Questions;
// Q1) print each character on new line;
let S = "softwareengineer";
for (let i = 0; i < S.length; i++) {
  console.log(S[i]);
}

// reverse of these characters;
for (let i = S.length - 1; i >= 0; i--) {
  console.log(S.charAt(i));
}

// =============================================================================
// Q2) print in reverse order;
let S = "softwareengineer";
let reverse = "";
for (let i = S.length - 1; i >= 0; i--) {
  reverse = reverse + S.charAt(i);
}
console.log(reverse);

// ===============================================================================
// Q3) check if string is palindrome or not;
let S = prompt("Enter your word or string");
let reverse = "";
for (let i = S.length - 1; i >= 0; i--) {
  reverse = reverse + S.charAt(i);
}
if (reverse == S) {
  console.log("it is Palindrome");
} else {
  console.log("it is not Palindrome"); // this approach takes more space!
}

// Now By Use reversal & Block Swap Algorithm; No Extra Space;
let S = prompt("Enter your word or string");
let isPalindrome = true;

let i = 0,
  j = S.length - 1;
while (i < j) {
  if (S.charAt(i) != S.charAt(j)) {
    isPalindrome = false;
    break;
  }
  i++;
  j--;
}
if (isPalindrome) {
  console.log("it is Palindrome");
} else {
  console.log("it is not Palindrome");
}

// ========================================================================
// Q4) Toggle each character;
let S = prompt("Enter letter or character");
console.log(S);

let Toggle = "";
for (let i = 0; i < S.length; i++) {
  let ch = S.charCodeAt(i);

  if (ch >= 65 && ch <= 90) {
    Toggle = Toggle + String.fromCharCode(ch + 32);
  } else if (ch >= 97 && ch <= 122) {
    Toggle = Toggle + String.fromCharCode(ch - 32);
  }
}
console.log(Toggle);

// ==========================================================================
// Q5) frequency of each character;
let S = prompt("Enter Characters");
let arr = new Array(128).fill(0);

for (let i = 0; i < S.length; i++) {
  let index = S.charCodeAt(i);
  arr[index] = arr[index] + 1;
}

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    console.log(String.fromCharCode(i) + " appears at " + arr[i] + " times");
  }
}

//  Second Version where the characters are sorted in same given order like "hello";
let S = prompt("Enter Characters");
let arr = new Array(128).fill(0);

for (let i = 0; i < S.length; i++) {
  let index = S.charCodeAt(i);
  arr[index] = arr[index] + 1;
}

for (let i = 0; i < S.length; i++) {
  let index = S.charCodeAt(i);
  if (arr[index] > 0) {
    console.log(S[i] + " appears at " + arr[index] + " times");
    arr[index] = 0; // Reset to 0 so duplicate letters aren't printed again;
  }
}

// ======================================================================================
// Q6) Check Strings are Anagram?
function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  let objStr1 = {};

  for (let ch of str1) {
    objStr1[ch] = (objStr1[ch] || 0) + 1;
  }

  for (let ch of str2) {
    if (!objStr1[ch]) {
      return false;
    }
    objStr1[ch]--;
  }

  return true;
}
console.log(isAnagram("hello", "ollhe"));

// =================================================================================
