class Stack {
  constructor(max = Infinity) {
    this.stack = [];
    this.max = typeof max === "number" ? max : Infinity;
  }

  push(e) {
    if (this.isFull()) return undefined;
    return this.stack.push(e);
  }

  pop() {
    return this.stack.pop();
  }

  peek() {
    return this.stack[this.size() - 1];
  }

  isEmpty() {
    return this.stack.length === 0;
  }

  isFull() {
    return this.stack.length === this.max;
  }

  size() {
    return this.stack.length;
  }
}

export default Stack;
