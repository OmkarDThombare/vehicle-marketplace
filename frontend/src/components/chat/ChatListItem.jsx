// components/chat/ChatListItem.jsx
import React from "react";

export default function ChatListItem({ chat, currentUserId, onClick }) {
  const otherUser = chat.participants.find(
    (p) => p._id !== currentUserId
  );

  return (
    <div
      onClick={onClick}
      className="
        flex items-center gap-4 p-4 cursor-pointer 
        hover:bg-gray-800/60 
        transition rounded-xl 
        border-b border-gray-700/40
      "
    >
      {/* Avatar - Fixed correct public folder path */}
      <img
        src="../../public/avatar.png"
        alt="profile"
        className="w-14 h-14 rounded-xl object-cover border border-gray-700 shadow-md"
      />

      {/* Chat Details */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white text-lg">
          {otherUser?.name || "Unknown User"}
        </p>

        <p className="text-gray-400 text-sm truncate">
          {chat.lastMessage || "Start chatting..."}
        </p>
      </div>

      {/* Time */}
      <p className="text-xs text-gray-500 whitespace-nowrap">
        {new Date(chat.updatedAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
        })}
      </p>
    </div>
  );
}
