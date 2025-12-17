import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchVehicles() {
    try {
      const response = await axios.get("http://localhost:5000/api/admin/vehicles", {
        withCredentials: true,
      });
      setVehicles(response.data.vehicles || []);
    } catch (err) {
      setError("Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this vehicle?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/vehicles/${id}`, {
        withCredentials: true,
      });
      setVehicles((prev) => prev.filter((v) => v._id !== id));
    } catch (err) {
      alert("Error deleting vehicle");
    }
  }

  useEffect(() => {
    fetchVehicles();
  }, []);

  if (loading) return <p className="text-center mt-10 text-lg">Loading vehicles...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">All Vehicles</h1>

      {vehicles.length === 0 ? (
        <p className="text-gray-500">No vehicles found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-3 py-2">#</th>
                <th className="border px-3 py-2">Owner</th>
                <th className="border px-3 py-2">Model</th>
                <th className="border px-3 py-2">Type</th>
                <th className="border px-3 py-2">Number</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {vehicles.map((vehicle, index) => (
                <tr key={vehicle._id} className="text-center">
                  <td className="border px-3 py-2">{index + 1}</td>
                  <td className="border px-3 py-2">{vehicle?.ownerName || "N/A"}</td>
                  <td className="border px-3 py-2">{vehicle.model}</td>
                  <td className="border px-3 py-2">{vehicle.type}</td>
                  <td className="border px-3 py-2">{vehicle.number}</td>
                  <td className="border px-3 py-2">
                    <button
                      onClick={() => handleDelete(vehicle._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}

export default AdminVehicles;
