import { Link } from "react-router-dom";
import useAuthStore from "../context/useAuthStore";

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-black/95 backdrop-blur-lg border-b border-white/10 px-6 py-4 flex justify-between items-center">

      {/* LOGO */}
      <Link to="/" className="flex items-center gap-2">
        <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 shadow-lg">
          <h1 className="text-white font-extrabold text-2xl tracking-wide">
            WheelExchange
          </h1>
        </div>
      </Link>

      {/* NAV LINKS */}
      <div className="flex items-center gap-5">

        <Link
          to="/"
          className="text-white/80 hover:text-white transition font-medium"
        >
          Home
        </Link>

        {user && (
          <>
            <Link
              to="/add-vehicle"
              className="text-white/80 hover:text-white transition font-medium"
            >
              Add Vehicle
            </Link>

            <Link
              to="/my-vehicles"
              className="text-white/80 hover:text-white transition font-medium"
            >
              My Vehicles
            </Link>
            <Link to="/wishlist" className="px-3 py-1 rounded-md bg-white/20 hover:bg-blue-500/40 transition">
              Saved
            </Link>

          </>
        )}

        {/* ADMIN ONLY */}
        {user?.role === "admin" && (
          <Link
            to="/admin"
            className="text-red-400 hover:text-red-300 transition font-semibold"
          >
            Admin Panel
          </Link>
        )}

        {/* AUTH BUTTONS */}
        {!user ? (
          <>
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="px-4 py-1.5 rounded-md bg-white text-black font-semibold hover:bg-gray-200 transition"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            className="px-4 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white font-medium transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
