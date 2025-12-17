import React, { useEffect, useState } from "react";
import api from "../api/api";
import ChatListItem from "../components/chat/ChatListItem";
import NoChats from "../components/chat/NoChats";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../context/useAuthStore";
import socket from "../utils/socket";

const MyChats = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadChats = async () => {
    try {
      const res = await api.get("/chat/my-chats");
      const chatData = res.data.chats || res.data || [];
      setChats(Array.isArray(chatData) ? chatData : []);
    } catch (err) {
      console.error("Chat fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChats();
  }, []);

  useEffect(() => {
    socket.on("newMessage", loadChats);
    return () => socket.off("newMessage");
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900 text-gray-300">
        <div className="text-center animate-fadeIn">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm tracking-wide">Loading chats...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">

      {/* HEADER */}
      <div className="
        p-6 
        border-b border-gray-700/30 
        bg-gray-900/70 
        backdrop-blur-xl 
        sticky top-0 z-20
        shadow-lg shadow-black/20
      ">
        <h2 className="text-3xl font-semibold text-white tracking-wide">
          Messages
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          {chats.length} conversation{chats.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* CHAT LIST */}
      <div className="flex-1 overflow-y-auto px-4 py-3 custom-scrollbar">
        {chats.length === 0 ? (
          <NoChats />
        ) : (
          <div className="space-y-2 animate-fadeIn">
            {chats.map((chat) => (
              <ChatListItem
                key={chat._id}
                chat={chat}
                currentUserId={user?._id}
                onClick={() => navigate(`/chat/${chat._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyChats;
