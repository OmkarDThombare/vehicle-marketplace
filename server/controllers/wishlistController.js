// controllers/wishlistController.js
import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";

export const addToWishlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { vehicleId } = req.params;

    // check vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    // add (no duplicates)
    await User.findByIdAndUpdate(userId, { $addToSet: { wishlist: vehicleId } });

    // return updated wishlist (optional)
    const user = await User.findById(userId).populate("wishlist");
    res.status(200).json({ message: "Added to wishlist", wishlist: user.wishlist });
  } catch (err) {
    console.error("Wishlist add error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { vehicleId } = req.params;

    await User.findByIdAndUpdate(userId, { $pull: { wishlist: vehicleId } });

    const user = await User.findById(userId).populate("wishlist");
    res.status(200).json({ message: "Removed from wishlist", wishlist: user.wishlist });
  } catch (err) {
    console.error("Wishlist remove error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getWishlist = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).populate({
      path: "wishlist",
      populate: { path: "user", select: "name email" } // keep vehicle owner info
    });
    res.status(200).json(user.wishlist || []);
  } catch (err) {
    console.error("Get wishlist error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
