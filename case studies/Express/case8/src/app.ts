import express from "express";
import { BookController } from "./controllers/BookController.js";
import { BookService } from "./services/BookService.js";
import { InMemoryBookRepository } from "./repositories/InMemoryBookRepository.js";

const app = express();
app.use(express.json());

const repo = new InMemoryBookRepository();
const service = new BookService(repo);
const controller = new BookController(service);

app.post("/books/:id/borrow", (req, res) => controller.borrowBook(req, res));
app.post("/books/:id/return", (req, res) => controller.returnBook(req, res));

app.listen(3000, () => console.log("Library running on port 3000"));
