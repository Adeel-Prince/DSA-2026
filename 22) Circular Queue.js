// Circular Queue in DSA;
// // 2. Circular Queue: Connects the last position back to the first position to form a circle, which prevents wasted memory space.

//  Code;
class CircularQueue {
  constructor(size) {
    this.max = size;
    this.arr = new Array(size);
    this.currentSize = 0;
    this.rear = -1;
    this.front = -1;
  }
  enqueue(val) {
    if (this.currentSize != this.max) {
      if (this.rear == this.max - 1) {
        this.rear = 0;
      } else {
        this.rear++;
      }
      this.arr[this.rear] = val;
      this.currentSize++;
      if (this.front == -1) {
        this.front = this.rear;
      }
    }
  }
  dequeue() {
    if (this.currentSize != 0) {
      this.arr[this.front] = null;
      if (this.front == this.max - 1) {
        this.front = 0;
      } else {
        this.front++;
      }
      this.currentSize--;
    } else {
      this.front = -1;
      this.rear = -1;
      alert("Queue is empty");
    }
  }
}

let queue = new CircularQueue(5);
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);
queue.dequeue();
queue.dequeue();
queue.dequeue();
queue.enqueue(200);
queue.enqueue(400);
console.log(queue);

// ================================================================================