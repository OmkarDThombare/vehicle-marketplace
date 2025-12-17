import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminOnly.js";

import {
    getAllUsers,
    getAllVehiclesAdmin,
    adminDeleteVehicle,
    adminDeleteUser
} from "../controllers/adminControllers.js";

const router = express.Router();

router.get("/users", protect, adminOnly, getAllUsers);
router.get("/vehicles", protect, adminOnly, getAllVehiclesAdmin);

router.delete("/user/:id", protect, adminOnly, adminDeleteUser);
router.delete("/vehicle/:id", protect, adminOnly, adminDeleteVehicle);

export default router;
