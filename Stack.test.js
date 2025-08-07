import Stack from "./Stack";

describe("Stack", () => {
  test("should initialize empty stack", () => {
    const stack = new Stack();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
    expect(stack.isFull()).toBe(false);
  });

  test("should push and pop elements", () => {
    const stack = new Stack();
    stack.push(1);
    stack.push(2);
    stack.push(3);

    expect(stack.size()).toBe(3);
    expect(stack.peek()).toBe(3);

    expect(stack.pop()).toBe(3);
    expect(stack.peek()).toBe(2);
    expect(stack.size()).toBe(2);

    expect(stack.isEmpty()).toBe(false);

    stack.pop();
    stack.pop();
    expect(stack.size()).toBe(0);
    expect(stack.isEmpty()).toBe(true);
    expect(stack.pop()).toBeUndefined();
    expect(stack.peek()).toBeUndefined();
  });

  test("should respect max limit", () => {
    const stack = new Stack(2);
    expect(stack.push("a")).toBe(1);
    expect(stack.push("b")).toBe(2);
    expect(stack.isFull()).toBe(true);
    expect(stack.push("c")).toBeUndefined();
    expect(stack.size()).toBe(2);
  });

  test("should handle non-numeric max", () => {
    const stack = new Stack("invalid");
    expect(stack.max).toBe(Infinity);
    stack.push(1);
    stack.push(2);
    expect(stack.size()).toBe(2);
  });

  test("should store values like objects and arrays", () => {
    const stack = new Stack();
    const obj = { a: 1 };
    const arr = [1, 2, 3];

    stack.push(obj);
    expect(stack.peek()).toEqual(obj);

    stack.push(arr);
    expect(stack.peek()).toEqual(arr);
  });
});
