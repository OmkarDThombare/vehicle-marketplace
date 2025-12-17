import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";
import VehicleCard from "../components/VehicleCard";

export default function MyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyVehicles = async () => {
    try {
      const res = await api.get("/vehicles/my");
      setVehicles(res.data);
    } catch (error) {
      toast.error("Failed to load your vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyVehicles();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;

    try {
      await api.delete(`/vehicles/${id}`);
      toast.success("Vehicle deleted successfully!");
      setVehicles(vehicles.filter((v) => v._id !== id));
    } catch (error) {
      toast.error("Failed to delete vehicle");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg font-semibold">
        Loading your vehicles...
      </div>
    );
  }

  return (
    <div className="text-[#0d1821] max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-3xl font-bold mb-6">My Vehicles</h2>

      {vehicles.length === 0 ? (
        <p className="text-gray-600 text-lg">You haven't added any vehicles yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle._id}
              vehicle={vehicle}
              onDelete={() => handleDelete(vehicle._id)}
              myVehicle={true} // flag for delete button
            />
          ))}
        </div>
      )}
    </div>
  );
}
