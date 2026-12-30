// Linked List in DSA;
// A linked list is a linear data structure made of separate objects called nodes that live anywhere in memory and link to each other with pointers. Unlike an array, elements don't sit side by side in one block of memory—each node holds its own value plus a reference to the next node in the chain.

//
// How It Works:

// • Node: The building block of the list, storing a value (or data) and a next pointer.
// • Head: The pointer to the very first node. If head is null, the list is empty.
// • Tail: The last node in the chain, whose next pointer is null to mark the end.

// Main Types:

// • Singly linked list: Each node only points forward (next), so you walk through it in one direction from head to null.
// • Doubly linked list: Each node holds both prev and next pointers. You can move forward and backward, at the cost of extra memory per node.
// • Circular linked list: The last node links back to the first node instead of null, forming a loop (works with either singly or doubly linked nodes).

// Code:
class LinkedList {
  constructor(list) {
    this.head = {
      value: list,
      next: null,
    };
    this.tail = this.head;
    this.size = 1;
  }
  appendNode(nodelist) {
    let newNode = {
      value: nodelist,
      next: null,
    };
    this.tail.next = newNode;
    this.tail = newNode;
    this.size += 1;
  }
}

let list = new LinkedList(200);
list.appendNode(300);
list.appendNode(400);
list.appendNode(500);
console.log(list);

// ================================================================================
// Traversing Linked List: Search, Insert, Upadte, Delete Node;
class LinkedList {
  constructor(list) {
    this.head = {
      value: list,
      next: null,
    };
    this.tail = this.head;
    this.size = 1;
  }
  appendNode(nodelist) {
    let newNode = {
      value: nodelist,
      next: null,
    };
    this.tail.next = newNode;
    this.tail = newNode;
    this.size += 1;
  }
  traversing() {
    let counter = 0;
    let currentNode = this.head;
    while (counter < this.size) {
      console.log(currentNode);
      currentNode = currentNode.next;
      counter++;
    }
  }
  updateNode(index, value) {
    let counter = 0;
    let currentNode = this.head;
    while (counter <= index) {
      if (counter == index - 1) {
        currentNode.value = value;
      }
      currentNode = currentNode.next;
      counter++;
    }
  }
  deleteNode(index) {
    let counter = 1;
    let lead = this.head;
    if (index === 1) {
      this.head = this.head.next;
    } else {
      while (counter < index - 1) {
        lead = lead.next;
        counter++;
      }
      let nextNode = lead.next.next;
      lead.next = nextNode;
      console.log(lead);
    }
  }
  insertNode(index, list) {
    let counter = 1;
    let currentNode = this.head;
    while (counter < index - 1) {
      counter++;
      currentNode = currentNode.next;
    }
    let nextNode = currentNode.next;
    currentNode.next = {
      value: list,
      next: nextNode,
    };
    this.size++;
  }
  searchNode(list) {
    let result;
    let lead = this.head;
    let loop = true;
    while (loop) {
      lead = lead.next;
      loop = !!lead;
      if (loop && lead.value === list) {
        loop = false;
        result = lead;
      }
    }
    console.log(result);
  }
}

let list = new LinkedList(200);
list.appendNode(300);
list.appendNode(400);
list.appendNode(500);
list.appendNode(600);
list.updateNode(2, 350);
list.traversing();
list.deleteNode(2);
list.insertNode(5, 8000);
list.searchNode(300);
console.log(list);

// ===============================================================================
