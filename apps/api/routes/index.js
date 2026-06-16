import { Router } from "express";
import usersRoutes from "./users.routes.js";
import booksRoutes from "./books.routes.js";
import authRoutes from "./auth.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", usersRoutes);
router.use("/books", booksRoutes);

export default router;
