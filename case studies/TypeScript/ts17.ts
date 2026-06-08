abstract class Content {
  public readonly title: string;
  public readonly author: string;
  private published: boolean = false;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public publish() {
    this.published = true;
  }

  protected isPublished(): boolean {
    return this.published;
  }

  abstract getType(): string;
}

class Assignment extends Content{
    private dueDate: string;
    constructor(title: string, author: string, dueDate: string) {
        super(title, author);
        this.dueDate = dueDate;
    }

    public setDueDate(newDueDate: string, isInstructor: boolean) {
        if (!this.isPublished() && isInstructor) {
            this.dueDate = newDueDate;
            console.log("Edited the due date.")
        } else {
            throw new Error("Cannot edit content after publishing or if not an instructor.");
        }
    }
    getType(): string {
        return "Assignment";
    }
}

let a = new Assignment("Java","Alice","Monday");
a.setDueDate("Tuesday",true);
console.log(a.getType());