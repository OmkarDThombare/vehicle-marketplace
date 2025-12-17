import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function MainLayout() {
  return (
    <div className="min-h-screen bg-black text-[#ebeff2]">
      <Navbar />

      {/* All child pages render here */}
      <main className="max-w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <Toaster position="top-right" />
    </div>
  );
}

export default MainLayout;
