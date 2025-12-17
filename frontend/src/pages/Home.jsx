import { useEffect, useState } from "react";
import api from "../api/api";
import VehicleCard from "../components/VehicleCard";
import { Car, Bike } from "lucide-react";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const filteredVehicles = vehicles.filter((v) => {
    const text = search.toLowerCase();

    const matchesSearch =
      v.title?.toLowerCase().includes(text) ||
      v.brand?.toLowerCase().includes(text) ||
      v.model?.toLowerCase().includes(text);

    const matchesCategory =
      category === "all" || v.category?.toLowerCase() === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full">

      {/* ============================= */}
      {/*          HERO BANNER          */}
      {/* ============================= */}
      <div
        className="
          relative w-full h-[420px] md:h-[500px]
          flex flex-col items-center justify-center
          text-white px-4
          bg-gradient-to-b from-white-900 via-gray-800 to-gray-900
        "
      >
        {/* Soft Overlay + Light Blur */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>

        {/* HERO CONTENT */}
        <div className="relative z-10 flex flex-col items-center">

          {/* ⭐ Animated Heading */}
          <h1
            className="
              text-center text-4xl md:text-5xl font-extrabold tracking-tight
              animate-[fadeInUp_1s_ease-out]
            "
          >
            <span className="inline-block animate-[pop_1.2s_ease-out]">
              Find.
            </span>{" "}
            <span className="inline-block animate-[pop_1.4s_ease-out]">
              Compare.
            </span>{" "}
            <span className="inline-block animate-[pop_1.6s_ease-out]">
              Ride.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-center text-gray-300 mt-2 mb-6 text-sm md:text-base animate-[fadeIn_1.5s_ease-out]">
            Explore a wide range of cars & bikes tailored to your needs.
          </p>

          {/* SEARCH BAR */}
          <div className="flex justify-center mb-8 animate-[fadeIn_2s_ease-out]">
            <div className="relative w-[260px] md:w-[420px]">
              <input
                type="text"
                placeholder="Search vehicles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
                  w-full p-3 pl-11 rounded-xl
                  bg-white text-black border border-gray-300 shadow-lg
                  placeholder-gray-500
                  focus:ring-2 focus:ring-white/70 outline-none transition
                "
              />

              {/* Search Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 opacity-80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#000"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex justify-center gap-5 animate-[fadeIn_2.5s_ease-out]">
            {/* Car */}
            <button
              onClick={() => setCategory("car")}
              className={`
                flex items-center gap-2 px-5 py-2 rounded-xl transition
                shadow-md border text-sm font-medium
                ${
                  category === "car"
                    ? "bg-white text-black border-white"
                    : "bg-white/10 text-white border-white/30 backdrop-blur-sm"
                }
              `}
            >
              <Car size={18} /> Cars
            </button>

            {/* Bike */}
            <button
              onClick={() => setCategory("bike")}
              className={`
                flex items-center gap-2 px-5 py-2 rounded-xl transition
                shadow-md border text-sm font-medium
                ${
                  category === "bike"
                    ? "bg-white text-black border-white"
                    : "bg-white/10 text-white border-white/30 backdrop-blur-sm"
                }
              `}
            >
              <Bike size={18} /> Bikes
            </button>

            {/* All */}
            <button
              onClick={() => setCategory("all")}
              className={`
                flex items-center gap-2 px-5 py-2 rounded-xl transition
                shadow-md border text-sm font-medium
                ${
                  category === "all"
                    ? "bg-white text-black border-white"
                    : "bg-white/10 text-white border-white/30 backdrop-blur-sm"
                }
              `}
            >
              All
            </button>
          </div>
        </div>
      </div>

      {/* ============================= */}
      {/*        VEHICLE GRID           */}
      {/* ============================= */}
      <div className="p-4 md:p-8">
        {filteredVehicles.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            No vehicles found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle._id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
