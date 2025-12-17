import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";

// =============================
// 1. Get all users (Admin Only)
// =============================
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// ========================================
// 2. Get all vehicles from all users (Admin)
// ========================================
export const getAllVehiclesAdmin = async (req, res, next) => {
    try {
        const vehicles = await Vehicle.find().populate("user", "name email");
        res.json(vehicles);
    } catch (error) {
        next(error);
    }
};

// ====================================
// 3. Admin delete any user (full delete)
// ====================================
export const adminDeleteUser = async (req, res, next) => {
    try {
        const userId = req.params.id;

        // Remove all vehicles uploaded by this user
        await Vehicle.deleteMany({ user: userId });

        // Remove user
        await User.findByIdAndDelete(userId);

        res.json({ message: "User and all related vehicles deleted successfully" });
    } catch (error) {
        next(error);
    }
};

// ======================================
// 4. Admin delete any vehicle (single)
// ======================================
export const adminDeleteVehicle = async (req, res, next) => {
    try {
        const vehicleId = req.params.id;

        await Vehicle.findByIdAndDelete(vehicleId);

        res.json({ message: "Vehicle deleted successfully" });
    } catch (error) {
        next(error);
    }
};
