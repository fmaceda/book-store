import { Router } from "express";
import * as booksController from "../controllers/books.controller.js";
import * as authMiddleware from "../middlewares/auth.middleware.js";

const router = Router();

router.get('/', authMiddleware.authenticate, booksController.getAll);
router.get('/:id', authMiddleware.authenticate, booksController.getById);

router.post('/', authMiddleware.authenticate, booksController.create);
router.put('/:id', authMiddleware.authenticate, booksController.update);

router.delete('/:id', authMiddleware.authenticate, booksController.remove);

export default router;