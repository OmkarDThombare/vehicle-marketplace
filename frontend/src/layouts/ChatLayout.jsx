import { Outlet } from "react-router-dom";
import MyChats from "../pages/MyChats";

export default function ChatLayout() {
  return (
    <div className="flex h-[calc(100vh-80px)] bg-gray-900">
      
      {/* Left Sidebar (30%) */}
      <div className="w-[30%] border-r border-gray-700/50 bg-gray-800 flex flex-col">
        <MyChats />
      </div>

      {/* Right Chat Window (70%) */}
      <div
        className="
          hidden md:flex 
          w-[70%]
          bg-gradient-to-br from-gray-900 via-gray-850 to-gray-800
          shadow-inner 
          overflow-hidden
          animate-fadeIn
        "
      >
        <Outlet />
      </div>
    </div>
  );
}
