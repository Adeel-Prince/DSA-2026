// Queue In DSA;
// A queue is a linear data structure that follows the First-In, First-Out (FIFO) principle, meaning the first item added to it is the first one to be removed.
// Think of it just like a real-world line of people waiting to buy tickets or order food: the person who arrives at the front of the line gets served first, while new people join at the back.

// Key Terms:
// • Front (or Head): The end of the queue where items are removed.
// • Rear (or Back/Tail): The end of the queue where new items are added.

// Core Operations:
// A basic queue relies on a few standard actions:
// • Enqueue: Adds a new item to the rear of the queue.
// • Dequeue: Removes and returns the item at the front of the queue.
// • Peek (or Front): Looks at the item at the front without removing it.
// • IsEmpty: Checks if the queue has no items in it.

// Common Types of Queues:
// 1. Simple Queue: Standard FIFO behavior where insertion happens strictly at the rear and deletion at the front.
// 2. Circular Queue: Connects the last position back to the first position to form a circle, which prevents wasted memory space.
// 3. Priority Queue: Assigns each item a priority level, serving high-priority items before lower-priority ones regardless of when they arrived.
// 4. Double-Ended Queue (Deque): Allows items to be added or removed from both the front and the rear.

// Real-World Computing Uses:
// • Print Spooling: Managing documents sent to a printer so they print in the exact order they were submitted.
// • Task Scheduling: Organizing tasks waiting for CPU time or processing network data packets in order.
// • Breadth-First Search (BFS): Exploring nodes layer by layer in graph and tree algorithms.

// Code;
function Enqueue(newVal) {
  if (currentSize >= maxSize) {
    alert("Queue is alreday full!");
  } else {
    queue[currentSize] = newVal;
    currentSize++;
  }
}
function Dequeue() {
  if (!IsEmpty()) {
    for (let i = 0; i < queue.length; i++) {
      queue[i] = queue[i + 1];
    }
    currentSize--;
    queue.length = currentSize;
  } else {
    alert("Queue is alreday empty!");
  }
}
function Front(){
  if(!IsEmpty()){
    console.log(queue[0])
  } else {
    alert("Queue is empty");
  }
}
function Rear(){
  if(!IsEmpty()){
    console.log(queue[currentSize-1])
  } else{
    alert("Queue is empty");
  }
}
function IsEmpty(){
  if(currentSize<=0){
    return true;
  } else {
    return false;
  }
}
function Display() {
  console.log(queue);
}

let queue = [];
currentSize = queue.length;
maxSize = 3;
Enqueue(10);
Enqueue(20);
Enqueue(30);
Display();
Dequeue();
Display();
Front();
Rear();
Dequeue();
Display();
Front();
Rear();
Dequeue();
Display();
// ================================================================================
