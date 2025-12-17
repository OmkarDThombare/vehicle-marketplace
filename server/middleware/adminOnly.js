import User from "../models/User.js";

export const adminOnly = async (req, res, next) => {
    const user = await User.findById(req.userId);

    if (!user || user.role !== "admin") {
        return res.status(403).json({ message: "Access denied: Admin only" });
    }

    next();
};
