// Tree Data Stucture in DSA;
// A tree data structure is a non-linear, hierarchical way to store and organize data using connected nodes, similar to an upside-down family tree. Unlike linear structures like arrays or linked lists where elements follow one another sequentially, trees branch out into multiple levels

// Core Terminology:
// • Node. A single unit in the tree that holds data and links (pointers) to other nodes.
// • Edge. The connecting link between two nodes.
// • Root. The topmost node in the hierarchy, which has no parent.
// • Parent and Child. A node with outgoing links to lower nodes is a parent, while the nodes directly connected below it are its children. Every node except the root has exactly one parent.
// • Siblings. Nodes that share the exact same parent.
// • Leaf (External Node). A node at the very bottom of a branch that has no children.
// • Subtree. Any node along with all of its descendants, forming a smaller tree within the main tree.
// • Depth and Height. Depth is the number of edges from the root down to a specific node. Height is the number of edges on the longest path from a node down to a leaf.

// Common Types of Trees:
// • General Tree. A tree with no limit on how many children a single node can have.
// • Binary Tree. A tree where each node can have at most two children, usually called the left and right child.
// • Binary Search Tree (BST). A sorted binary tree where all values in a node's left subtree are smaller than the node, and all values in the right subtree are larger.
// • Self-Balancing Trees (AVL, Red-Black). Variations of a BST that automatically reorganize themselves during insertions and deletions to keep the tree's height small and search times fast.
// • Heap. A specialized tree-based structure that satisfies the heap property (e.g., in a max-heap, every parent is greater than or equal to its children), commonly used for priority queues.
// • Trie (Prefix Tree). A tree used for storing strings where each node represents a single character, making it ideal for autocomplete and spell-checking.

// Tree Traversal Methods:
// To read or search data in a tree, algorithms visit nodes in specific orders:
// • Breadth-First Search (BFS / Level-Order). Visits nodes level by level from top to bottom, moving left to right across each level.
// • Depth-First Search (DFS). Explores as far down a single branch as possible before backtracking. For binary trees, DFS comes in three main forms:
// 	• Pre-order: Root => Left => Right
// 	• In-order: Left => Root => Right (prints a BST in sorted order)
// 	• Post-order: Left => Right => Root

// Real-World Uses:
// • File Systems. Folders and files on a computer are organized as a tree, starting from a root directory.
// • Web Development (DOM). HTML documents are parsed into a Document Object Model tree of nested tags.
// • Databases. B-Trees and B+ Trees index massive amounts of data for quick lookups.
// • Networking. Routers use tree structures to manage IP routing tables.

// ===============================================================================
