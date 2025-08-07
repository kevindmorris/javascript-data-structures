import LinkedList from "./LinkedList";

describe("LinkedList", () => {
  let list;

  beforeEach(() => {
    list = new LinkedList();
  });

  test("should initialize an empty linked list", () => {
    expect(list.isEmpty()).toBe(true);
    expect(list.size()).toBe(0);
  });

  test("should add node to the head", () => {
    list.addFirst("a");
    expect(list.head.value).toBe("a");

    list.addFirst("b");
    expect(list.head.value).toBe("b");
    expect(list.head.next.value).toBe("a");
  });

  test("should add node to the end", () => {
    list.addLast("x");
    list.addLast("y");
    list.addLast("z");

    expect(list.size()).toBe(3);
    expect(list.head.value).toBe("x");
    expect(list.head.next.value).toBe("y");
    expect(list.head.next.next.value).toBe("z");
  });

  test("should add at the correct index", () => {
    list.addLast("a");
    list.addLast("c");
    list.addAt("b", 1); // insert between a and c

    expect(list.size()).toBe(3);
    expect(list.head.value).toBe("a");
    expect(list.head.next.value).toBe("b");
    expect(list.head.next.next.value).toBe("c");
  });

  test("should remove the head", () => {
    list.addLast("a");
    list.addLast("b");
    list.removeFirst();

    expect(list.head.value).toBe("b");
    expect(list.size()).toBe(1);
  });

  test("should remove the last node", () => {
    list.addLast("a");
    list.addLast("b");
    list.addLast("c");
    list.removeLast();

    expect(list.size()).toBe(2);
    expect(list.head.next.value).toBe("b");
    expect(list.head.next.next).toBe(null);
  });

  test("should remove at the correct index", () => {
    list.addLast("a");
    list.addLast("b");
    list.addLast("c");
    list.removeAt(1);

    expect(list.size()).toBe(2);
    expect(list.head.value).toBe("a");
    expect(list.head.next.value).toBe("c");
  });

  test("removeFirst on empty list returns undefined", () => {
    expect(list.removeFirst()).toBe(undefined);
  });

  test("removeLast on empty list returns undefined", () => {
    expect(list.removeLast()).toBe(undefined);
  });

  test("size returns correct count", () => {
    expect(list.size()).toBe(0);
    list.addLast("1");
    list.addLast("2");
    expect(list.size()).toBe(2);
    list.removeFirst();
    expect(list.size()).toBe(1);
  });
});
