class FeedbackBox<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  getAllItems(): T[] {
    return this.items;
  }
}

const fb = new FeedbackBox<string>();
fb.addItem("Great service!");
fb.addItem("Very helpful!");

console.log("Feedbacks:", fb.getAllItems());

const r = new FeedbackBox<number>();
r.addItem(5);
r.addItem(4);

console.log("Ratings:", r.getAllItems());

function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const ff = getFirstItem(["Good", "Average", "Excellent"]);
console.log("First Feedback:", ff);

const fr = getFirstItem([10, 20, 30]);
console.log("First Rating:", fr);
