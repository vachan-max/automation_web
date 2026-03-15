import express from "express";
import { signup, signin, signout, getMe } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { validateSignup, validateSignin } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/signup", validateSignup, signup);
router.post("/signin", validateSignin, signin);
router.post("/signout", signout);
router.get("/me", protect, getMe);

export default router;