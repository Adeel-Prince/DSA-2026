// Time and Space Complexity | DSA;
// what is Complexity?
// It is refer how a algorithim or problem is complex like easy, medium or Hard;

// Time Complexity?
// Time complexity measures how fast an algorithm runs as input size grows and it is usually written in Big O notation to show growth rate rather than exact seconds or megabytes. Time complexity tracks the number of operations an algorithm takes as input size (n) increases, independent of hardware speed.
// • O(1) — Constant: Takes the same steps regardless of input size (e.g., reading an array element by index).
// • O(log n) — Logarithmic: Cuts the remaining problem size in half each step (e.g., binary search).
// • O(n) — Linear: Grows directly with input size (e.g., scanning an array once to find the minimum).
// • O(n log n) — Linearithmic: Common in efficient sorting algorithms.
// • O(n²) — Quadratic: Grows with the square of input size, often from nested loops over the data.

// ==============================================================================
// Handling for large input?
//  Always describes time complexity where the large input are used or describes.

// Complexity Representation?
// we can represent complexity into three diffrent ways: includes:
// 01) Big O notaion: reffer the upper bound / worst cases;
// 02) Thetha θ : refer the average;
// 03) Omega Ω : refer the lower bounds.

// Type and Graph?
// • O(1) — Constant: Takes the same steps regardless of input size (e.g., reading an array element by index).
// • O(log n) — Logarithmic: Cuts the remaining problem size in half each step (e.g., binary search).
// • O(n) — Linear: Grows directly with input size (e.g., scanning an array once to find the minimum).
// • O(n²) — Quadratic: Grows with the square of input size, often from nested loops over the data.
// O(2^n) - Exponential time complexity- describes an algorithm whose execution time doubles with each additional element added to the input. It represents a highly inefficient rate of growth, making algorithms that possess it impractical for anything beyond small input sizes.

// Factorial time complexity O(n!) - meaning the execution time of an algorithm grows factorially relative to the size of the input data (n).

// ===================================================================================
// Generating complexity equation?
// we can find the complexity by picking the highest value from an algorithm or from an given equation like: n² is the highest...

// ===================================================================================
// TLE ?
// In competitive programming, TLE stands for Time Limit Exceeded, meaning your solution took longer than the allowed time on at least one test case.
// Why it happens?
// Your algorithm has too high a time complexity for the input size (for example, O(n²) when n = 10⁵ or 10⁶), or it gets stuck in an infinite loop.
// Fixing;
// Optimize the algorithm (e.g., use hash maps/sets instead of nested loops, binary search, or two pointers).

// =========================================================================================
// what is Space Complexity?
// Space complexity measures how much memory an algorithm uses as input size grows. usually written in Big O notation to describe growth rate rather than exact seconds or megabytes on a specific machine.
// • O(1) auxiliary space: Uses a fixed amount of extra memory (e.g., a few counter variables or two pointers).

// • O(n) space: Allocates extra memory proportional to input size (e.g., copying an array, building a frequency map, or a recursion stack of depth n).

// ==========================================================================
// Questions or Problems?
// Explore this Usefull Website for Testing Question and Problems to test your learning Grip on Time and Space Complexity:
// Link: https://launchschool.com/books/dsa/read/introduction_to_big_o_notation#timecomplexity

// =============================================================================================
