import { Request, Response } from "express";
import { BookService } from "../services/BookService.js";

export class BookController {
  constructor(private bookService: BookService) {}

  async borrowBook(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const book = await this.bookService.borrowBook(id);
      res.json(book);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async returnBook(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const book = await this.bookService.returnBook(id);
      res.json(book);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
