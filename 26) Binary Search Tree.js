// Binary Search Tree in DSA
// Binary Search Tree (BST). A sorted binary tree where all values in a node's left subtree are smaller than the node, and all values in the right subtree are larger.

// Code:
class PNode {
  constructor(val) {
    this.value = val;
    this.left = null;
    this.right = null;
  }
}
class BSTree {
  constructor() {
    this.root = null;
  }
  isTreeEmpty() {
    return this.root === null;
  }
}

let BST = new BSTree();
console.log(BST.isTreeEmpty());

// ==============================================================
// Traversing BST: Search, Insert, Upadte, Delete Node;
// Depth First Search in Tree;
// Breadth First Search in Tree;
// Min and Max in Binary Search Tree;
// Delete Node in Binary Search Tree;
class PNode {
  constructor(val) {
    this.value = val;
    this.left = null;
    this.right = null;
  }
}
class BSTree {
  constructor() {
    this.root = null;
  }
  isTreeEmpty() {
    return this.root === null;
  }
  makeTree(val) {
    let newNode = new PNode(val);
    if (this.root === null) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
  }
  insertNode(root, newNode) {
    if (root.value > newNode.value) {
      if (root.left === null) {
        root.left = newNode;
      } else {
        this.insertNode(root.left, newNode);
      }
    } else {
      if (root.right === null) {
        root.right = newNode;
      } else {
        this.insertNode(root.right, newNode);
      }
    }
  }
  searchNode(root, val) {
    if (root === null) {
      return false;
    } else if (root.value == val) {
      return true;
    } else if (root.value > val) {
      return this.searchNode(root.left, val);
    } else {
      return this.searchNode(root.right, val);
    }
  }
  // Depth First Search in Tree;
  preOrder(root) {
    if (root) {
      console.log(root.value);
      this.preOrder(root.left);
      this.preOrder(root.right);
    }
  }
  inOrder(root) {
    if (root) {
      this.inOrder(root.left);
      console.log(root.value);
      this.inOrder(root.right);
    }
  }
  postOrder(root) {
    if (root) {
      this.postOrder(root.left);
      this.postOrder(root.right);
      console.log(root.value);
    }
  }
  // Breadth First Search in Tree
  BFSTraversing() {
    let queue = [];
    queue.push(this.root);
    while (queue.length) {
      let currnet = queue.shift();
      if (currnet.left) {
        queue.push(currnet.left);
      }
      if (currnet.right) {
        queue.push(currnet.right);
      }
      console.log(currnet.value);
    }
  }
  // Min and Max in Binary Search Tree
  minValue(root) {
    if (!root.left) {
      return root.value;
    } else {
      return this.minValue(root.left);
    }
  }
  maxValue(root) {
    if (!root.right) {
      return root.value;
    } else {
      return this.maxValue(root.right);
    }
  }
  // Delete Node in Binary Search Tree;
  RemoveNode(value) {
    this.root = this.deleteNode(this.root, value);
  }
  deleteNode(root, value) {
    if (root === null) {
      return null;
    }
    if (value < root.value) {
      root.left = this.deleteNode(root.left, value);
    } else if (value > root.value) {
      root.right = this.deleteNode(root.right, value);
    } else {
      if (!root.left && !root.right) {
        return null;
      } else if (!root.left) {
        return root.right;
      } else if (!root.right) {
        return root.left;
      }
      root.value = this.minValue(root.right);
      root.right = this.deleteNode(root.right, root.value);
    }
    return root;
  }
}

let BST = new BSTree();
console.log(BST.isTreeEmpty());
BST.makeTree(20);
BST.makeTree(10);
BST.makeTree(5);
BST.makeTree(11);
BST.makeTree(30);
console.log(BST.searchNode(BST.root, 30));
BST.preOrder(BST.root);
BST.inOrder(BST.root);
BST.postOrder(BST.root);
BST.BFSTraversing();
console.log(BST.minValue(BST.root));
console.log(BST.maxValue(BST.root));
BST.RemoveNode(20);
BST.BFSTraversing(BST.root);
console.log(BST);

// =====================================================================================
