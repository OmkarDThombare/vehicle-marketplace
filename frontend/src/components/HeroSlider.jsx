export default function HeroSlider() {
  return (
    <div className="relative w-full h-[330px] md:h-[450px] rounded-2xl overflow-hidden mt-4">

      {/* Background Car Image */}
      <img
        src="/banner1.jpg"   // <-- put your car silhouette / car banner here
        alt="Car Background"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* Soft white gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/70 to-white/40"></div>

      {/* Text Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 drop-shadow-sm">
          Find Your Perfect Vehicle
        </h1>

        <p className="text-gray-700 mt-3 text-lg md:text-xl">
          Buy • Sell • Exchange — Cars, Bikes & Scooters
        </p>

        {/* Search Bar */}
        <div className="mt-6 flex justify-center w-full">
          <input
            type="text"
            placeholder="Search vehicles..."
            className="w-[260px] md:w-[400px] p-3 rounded-full border border-gray-300 shadow-sm focus:ring-2 focus:ring-black/30 outline-none bg-white/90 backdrop-blur"
          />
        </div>
      </div>
    </div>
  );
}
