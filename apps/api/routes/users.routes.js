import { Router } from "express";
import * as usersController from "../controllers/users.controller.js";
import validateUser from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", usersController.getAll);
router.get("/:id", usersController.getById);

router.post("/", validateUser, usersController.create);
router.put("/:id", validateUser, usersController.update);

router.delete("/:id", usersController.remove);

export default router;
