import { Book } from "../models/Book.js";
import { IBookRepository } from "./interfaces/IBookRepository.js";

export class InMemoryBookRepository implements IBookRepository {
  private books: Book[] = [
    { id: "1", title: "1984", author: "George Orwell", isBorrowed: false },
    { id: "2", title: "Clean Code", author: "Robert Martin", isBorrowed: false }
  ];

  async findAll(): Promise<Book[]> {
    return this.books;
  }

  async findById(id: string): Promise<Book | null> {
    return this.books.find(b => b.id === id) || null;
  }

  async save(book: Book): Promise<void> {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) this.books[index] = book;
    else this.books.push(book);
  }
}
