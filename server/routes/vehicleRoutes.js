import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import {
    addVehicle,
    getAllVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
    getMyVehicles
} from "../controllers/vehicleController.js";

const router = express.Router();

router.post("/", protect, upload.array("images", 3), addVehicle);
router.get("/", getAllVehicles);
router.get("/my", protect, getMyVehicles);  // ⭐ ADD THIS
router.get("/:id", getVehicleById);
router.put("/:id", protect, upload.array("images", 3), updateVehicle);
router.delete("/:id", protect, deleteVehicle);

export default router;
