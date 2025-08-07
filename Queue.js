class Queue {
  constructor(max = Infinity) {
    this.queue = [];
    this.max = typeof max === "number" ? max : Infinity;
  }

  enqueue(e) {
    if (this.isFull()) return undefined;
    return this.queue.push(e);
  }

  dequeue() {
    return this.queue.shift();
  }

  peek() {
    return this.queue[0];
  }

  isEmpty() {
    return this.queue.length === 0;
  }

  isFull() {
    return this.queue.length === this.max;
  }

  size() {
    return this.queue.length;
  }
}

export default Queue;
