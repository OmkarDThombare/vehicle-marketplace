// components/chat/NoChats.jsx
import React from "react";

const NoChats = () => {
  return (
    <div className="p-10 text-center bg-white shadow rounded-xl">
      <p className="text-lg text-gray-500">No chats yet</p>
      <p className="text-sm text-gray-400 mt-1">
        Start chatting by contacting any vehicle seller.
      </p>
    </div>
  );
};

export default NoChats;
