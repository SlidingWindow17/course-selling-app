import express from "express";
import { register, login, preview } from "../controllers/userController.js";
import {
  signUpValidation,
  signInValidation,
} from "../middleware/userValidation.js";

const router = express.Router();

router.post("/signup", signUpValidation, register);
router.post("/signin", signInValidation, login);
router.post("/purchases", login);

export default router;
