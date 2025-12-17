import express from "express";
import { registerUser, loginUser, logoutUser, getProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Change /register → /signup
router.post("/signup", registerUser);

router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/profile", protect, getProfile);

export default router;
