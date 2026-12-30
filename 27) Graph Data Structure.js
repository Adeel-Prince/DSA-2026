// Graph Data Structure
// A graph in data structures is a non-linear collection of vertices (nodes) connected by edges (links), used to represent networks and relationships between objects. Unlike trees, graphs have no root node and can contain cycles or disconnected components.

// Core Components & Terminology:
// • Vertex (Node). The fundamental unit or entity in a graph (e.g., a user on social media or a city on a map).
// • Edge. A line or link connecting two vertices that represents a relationship.
// • Adjacency. Two vertices are adjacent if they are directly connected by an edge.
// • Degree. The total number of edges connected to a vertex.
// • Path. A sequence of vertices connected by edges from a starting point to a destination.

// Common Types of Graphs:
// • Undirected Graph. Edges have no direction; relationships work both ways (e.g., mutual friendships on Facebook).
// • Directed Graph (Digraph). Edges have a specific direction shown by arrows, indicating one-way flow or hierarchy (e.g., following someone on Instagram).
// • Weighted Graph. Edges carry numerical values (weights) representing cost, distance, or time.
// • Cyclic vs. Acyclic. A cyclic graph contains at least one closed loop where you can return to the starting vertex, whereas an acyclic graph has no loops.

// Representation	How It Works	Best For
// Adjacency Matrix	A 2D array of size (V x V) where 1 (or edge weight) marks a connection and 0 marks none.	Dense graphs and fast O(1) edge lookups.
// Adjacency List	An array or hash map where each vertex stores a list of its connected neighbors.	Sparse graphs and saving memory space.

// Essential Algorithms & Real-World Uses:
// • Traversal. Breadth-First Search (BFS) explores neighbors level by level using a queue, while Depth-First Search (DFS) explores as deep as possible along a branch using a stack.
// • Shortest Path. Algorithms like Dijkstra’s and Bellman-Ford power GPS navigation (like Google Maps) to find the fastest route.
// • Minimum Spanning Tree (MST). Algorithms like Prim’s and Kruskal’s optimize network design, such as laying electrical cables or internet fiber at the lowest cost.

// ====================================================================================