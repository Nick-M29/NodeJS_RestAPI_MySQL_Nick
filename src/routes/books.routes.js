import { Router } from "express";

import {
  getBooks,
  getBook,
  createBooks,
  updateBooks,
  deleteBooks,
} from "../controllers/books.controller.js";

const router = Router();

router.get('/books', getBooks);

router.get('/books/:id', getBook);

router.post('/books', createBooks);

router.patch('/books/:id', updateBooks);

router.delete('/books/:id', deleteBooks);

export default router;
