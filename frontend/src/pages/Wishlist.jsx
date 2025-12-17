// pages/Wishlist.jsx
import { useEffect, useState } from "react";
import api from "../api/api";
import VehicleCard from "../components/VehicleCard";
import toast from "react-hot-toast";
import useAuthStore from "../context/useAuthStore";

export default function Wishlist() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await api.get("/wishlist", { withCredentials: true });
      setVehicles(res.data || []);
    } catch (err) {
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchWishlist();
    else setVehicles([]);
  }, [user]);

  if (!user) {
    return <p className="text-center mt-10">Please login to view your wishlist.</p>;
  }

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-3xl font-bold mb-6">Saved Vehicles</h2>
      {vehicles.length === 0 ? (
        <p className="text-gray-600">You haven't saved any vehicles yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {vehicles.map((v) => <VehicleCard key={v._id} vehicle={v} />)}
        </div>
      )}
    </div>
  );
}
