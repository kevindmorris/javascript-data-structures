import Queue from "./Queue";

describe("Queue", () => {
  test("should initialize empty Queue", () => {
    const q = new Queue();
    expect(q.size()).toBe(0);
    expect(q.isEmpty()).toBe(true);
    expect(q.isFull()).toBe(false);
  });

  test("should enqueue and dequeue elements", () => {
    const q = new Queue();
    q.enqueue("a");
    q.enqueue("b");
    expect(q.size()).toBe(2);
    expect(q.peek()).toBe("a");
    expect(q.dequeue()).toBe("a");
    expect(q.dequeue()).toBe("b");
    expect(q.dequeue()).toBe(undefined);
    expect(q.isEmpty()).toBe(true);
  });

  test("should respect max capacity", () => {
    const q = new Queue(2);
    expect(q.enqueue("x")).toBe(1);
    expect(q.enqueue("y")).toBe(2);
    expect(q.isFull()).toBe(true);
    expect(q.enqueue("z")).toBe(undefined);
    expect(q.size()).toBe(2);
  });

  test("should peek", () => {
    const q = new Queue();
    q.enqueue("foo");
    expect(q.peek()).toBe("foo");
    expect(q.size()).toBe(1);
    q.dequeue();
    expect(q.peek()).toBe(undefined);
  });

  test("should handle dequeue from empty queue", () => {
    const q = new Queue();
    expect(q.dequeue()).toBe(undefined);
    expect(q.isEmpty()).toBe(true);
  });
});
