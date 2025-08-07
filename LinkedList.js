class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  addFirst(value) {
    let newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  addLast(value) {
    let newNode = new Node(value);
    if (this.isEmpty()) {
      this.head = newNode;
      return;
    }
    let curr = this.head;
    while (curr.next) {
      curr = curr.next;
    }
    curr.next = newNode;
  }

  addAt(value, index) {
    if (index < 0 || index > this.size()) {
      return undefined;
    }

    let newNode = new Node(value);

    if (index === 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let curr = this.head;
    let i = 0;

    while (i < index - 1) {
      curr = curr.next;
      i++;
    }

    newNode.next = curr.next;
    curr.next = newNode;
  }

  removeFirst() {
    if (this.isEmpty()) return undefined;
    this.head = this.head.next;
  }

  removeLast() {
    if (this.isEmpty()) return undefined;

    if (!this.head.next) {
      this.head = null;
      return;
    }

    let curr = this.head;
    while (curr.next.next) {
      curr = curr.next;
    }
    curr.next = null;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size()) {
      return undefined;
    }

    if (index === 0) {
      this.head = this.head.next;
      return;
    }

    let curr = this.head;
    let i = 0;

    while (i < index - 1) {
      curr = curr.next;
      i++;
    }

    curr.next = curr.next.next;
  }

  isEmpty() {
    return !this.head;
  }

  size() {
    if (this.isEmpty()) {
      return 0;
    }
    let curr = this.head;
    let len = 1;
    while (curr.next) {
      curr = curr.next;
      len++;
    }
    return len;
  }
}

export default LinkedList;
