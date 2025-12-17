// components/VehicleCard.jsx
import { Link } from "react-router-dom";
import { Heart } from "lucide-react"; 
import { useState } from "react";
import api from "../api/api";
import useAuthStore from "../context/useAuthStore";
import toast from "react-hot-toast";

export default function VehicleCard({ vehicle, myVehicle = false, onDelete }) {
  const { user, checkAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);

  // check if vehicle is in user's wishlist
  const isWishlisted = !!(user?.wishlist && user.wishlist.some((idOrObj) => {
    if (typeof idOrObj === "string") return idOrObj === vehicle._id;
    return (idOrObj._id || idOrObj) === vehicle._id;
  }));

  const toggleWishlist = async () => {
    if (!user) {
      toast.error("Please login to save vehicles");
      return;
    }

    try {
      setLoading(true);
      if (!isWishlisted) {
        const res = await api.post(`/wishlist/add/${vehicle._id}`, {}, { withCredentials: true });
        toast.success("Added to wishlist");
      } else {
        await api.delete(`/wishlist/remove/${vehicle._id}`, { withCredentials: true });
        toast.success("Removed from wishlist");
      }

      // refresh local user wishlist
      if (typeof checkAuth === "function") {
        await checkAuth();
      } else {
        const profile = await api.get("/auth/profile", { withCredentials: true });
        useAuthStore.getState().setUser(profile.data);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
      <div className="relative h-64 w-full">
        <img
          src={vehicle.images?.[0]?.url || "/default-car.jpg"}
          alt={vehicle.title}
          className="w-full h-full object-cover"
        />

        {/* top-right heart */}
        <button
          onClick={toggleWishlist}
          className="absolute right-3 top-3 bg-white/80 hover:bg-white rounded-full p-2 shadow"
          disabled={loading}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? (
            <Heart className="text-red-500 fill-red-500" />
          ) : (
            <Heart className="text-gray-800" />
          )}
        </button>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white text-xl font-bold drop-shadow">{vehicle.title}</h3>
          <p className="text-white text-lg font-semibold drop-shadow">₹ {vehicle.price}</p>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-600 text-sm mb-3">{vehicle.brand} • {vehicle.model}</p>

        <div className="flex justify-between items-center mt-2">
          <Link to={`/vehicle/${vehicle._id}`} className="text-sm bg-[#272932] text-white px-3 py-1 rounded-md hover:bg-black transition">
            View Details
          </Link>

          {myVehicle ? (
            <button onClick={onDelete} className="text-sm bg-[#c30c09] text-white px-3 py-1 rounded-md hover:bg-red-700 transition">
              Delete
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
