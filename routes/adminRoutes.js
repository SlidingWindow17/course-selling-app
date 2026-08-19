import express from "express";
import {
  signInValidation,
  signUpValidation,
} from "../middleware/userValidation.js";
import {
  login,
  register,
  submit_course,
} from "../controllers/userController.js";
const router = express.Router();

router.post("/register", signUpValidation, register);
router.post("/login", signInValidation, login);
router.post("/submit-course", submit_course);

export default router;
