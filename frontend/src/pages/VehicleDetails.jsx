import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import toast from "react-hot-toast";
import { Heart, Share2, MessageCircle } from "lucide-react";

export default function VehicleDetails() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    fetchVehicle();
  }, []);

  const fetchVehicle = async () => {
    try {
      const res = await api.get(`/vehicles/${id}`);
      setVehicle(res.data);
    } catch (error) {
      toast.error("Failed to load vehicle details");
    } finally {
      setLoading(false);
    }
  };

  /** ⭐ FIXED — only ONE function */
  const handleStartChat = async () => {
    try {
      const res = await api.post(`/chat/start/${vehicle._id}`);

      if (!res.data.chat) {
        toast.error("Failed to create chat");
        return;
      }

      window.location.href = `/chat/${res.data.chat._id}`;
    } catch (error) {
      toast.error("Unable to start chat");
    }
  };

  const toggleWishlist = () => {
    setWishlisted((w) => !w);
    toast.success(!wishlisted ? "Added to wishlist" : "Removed");
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-300">Loading...</p>;

  if (!vehicle)
    return (
      <p className="text-center mt-10 text-red-400">
        Vehicle not found.
      </p>
    );

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-black/70 backdrop-blur-md border border-white/10 rounded-2xl text-[#ebeff2] shadow-xl transition-all">

      {/* ===================== */}
      {/*   TOP IMAGE GALLERY   */}
      {/* ===================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* IMAGES */}
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vehicle.images?.length ? (
              vehicle.images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-56 md:h-64 rounded-xl overflow-hidden shadow-md hover:scale-[1.03] transition-all duration-300"
                >
                  <img
                    src={img.url}
                    alt={`Vehicle ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="h-60 rounded-xl bg-gray-800 flex items-center justify-center">
                <span className="text-gray-400">No images</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="p-4 bg-white/5 rounded-xl flex flex-col justify-between shadow-md">

          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              {vehicle.title}
            </h1>

            <div className="mt-3 text-sm text-gray-300 space-y-1">
              <p><strong>Brand:</strong> {vehicle.brand || "N/A"}</p>
              <p><strong>Model:</strong> {vehicle.model || "N/A"}</p>
              <p><strong>Year:</strong> {vehicle.year || "N/A"}</p>
              <p><strong>Km Driven:</strong> {vehicle.kmDriven || "N/A"}</p>
              <p><strong>Fuel Type:</strong> {vehicle.fuelType || "N/A"}</p>
            </div>

            <p className="text-2xl font-bold text-white mt-4">
              ₹ {vehicle.price}
            </p>

            <div className="mt-4">
              <h3 className="font-semibold text-white mb-1">Description</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {vehicle.description || "No description provided."}
              </p>
            </div>
          </div>

          {/* ⭐ BUTTONS (SYMMETRIC) */}
          <div className="mt-6 flex flex-wrap gap-3">
            {/* Wishlist */}
            <button
              onClick={toggleWishlist}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg w-full md:w-auto justify-center transition-all shadow-md border border-white/10 
                ${wishlisted ? "bg-red-600" : "bg-white/10 hover:bg-white/20"}
              `}
            >
              <Heart size={18} />
              {wishlisted ? "Wishlisted" : "Add to Wishlist"}
            </button>

            {/* Share */}
            <button
              onClick={() => navigator.share?.({ title: vehicle.title, url: window.location.href })}
              className="flex items-center gap-2 px-4 py-2 rounded-lg w-full md:w-auto justify-center bg-white/10 hover:bg-white/20 transition-all shadow-md border border-white/10"
            >
              <Share2 size={16} />
              Share
            </button>

            {/* Chat */}
            <button
              onClick={handleStartChat}
              className="flex items-center gap-2 px-4 py-2 rounded-lg w-full md:w-auto justify-center bg-blue-600 hover:bg-blue-700 transition shadow-md"
            >
              <MessageCircle size={17} />
              Chat with Owner
            </button>
          </div>
        </div>
      </div>

      {/* ===================== */}
      {/*     OWNER SECTION     */}
      {/* ===================== */}
      <div className="mt-8 p-5 bg-white/5 rounded-xl shadow-md">
        <h4 className="text-lg font-semibold text-white mb-2">Owner Details</h4>
        <div className="space-y-1 text-gray-300">
          <p><strong>Name:</strong> {vehicle.user?.name || "N/A"}</p>
          <p><strong>Email:</strong> {vehicle.user?.email || "N/A"}</p>
        </div>
      </div>

    </div>
  );
}
