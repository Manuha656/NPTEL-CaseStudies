import { Book } from "../models/Book.js";
import { IBookRepository } from "../repositories/interfaces/IBookRepository.js";

export class BookService {
  constructor(private bookRepository: IBookRepository) {}

  async borrowBook(id: string): Promise<Book> {
    const book = await this.bookRepository.findById(id);
    if (!book) throw new Error("Book not found");
    if (book.isBorrowed) throw new Error("Book already borrowed");

    const updated = { ...book, isBorrowed: true };
    await this.bookRepository.save(updated);
    return updated;
  }

  async returnBook(id: string): Promise<Book> {
    const book = await this.bookRepository.findById(id);
    if (!book) throw new Error("Book not found");
    if (!book.isBorrowed) throw new Error("Book was not borrowed");

    const updated = { ...book, isBorrowed: false };
    await this.bookRepository.save(updated);
    return updated;
  }
}
