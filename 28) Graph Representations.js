// Graph Representations in Code;
//  Graph Adjacency matrix;

// Representation:  Adjacency Matrix
// How It Works: A 2D array of size (V x V) where 1 (or edge weight) marks a connection and 0 marks none.
// Best For: Dense graphs and fast O(1) edge lookups.

//  Code;
let arr = [
  [0, 1, 1, 0],
  [1, 0, 1, 1],
  [1, 1, 0, 0],
  [0, 1, 0, 0],
];

console.log(arr[2][2]);

// ==============================================================================
// Adjacency List Graph;
// How It Works:
// An array or hash map where each vertex stores a list of its connected neighbors.
// // Best For: Sparse graphs and saving memory space.

// Code;
let arrList = {
  a: ["b", "c"],
  b: ["a", "c", "d"],
  c: ["a", "b"],
  d: ["b"],
};
console.log(arrList.b);

// ==============================================================================
