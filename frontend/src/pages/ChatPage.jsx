import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import socket from "../utils/socket";
import ChatWindow from "../components/chat/ChatWindow";
import useAuthStore from "../context/useAuthStore";

export default function ChatPage({ chatId: propChatId }) {
  const params = useParams();
  const navigate = useNavigate();
  const chatId = propChatId || params.chatId;

  const user = useAuthStore((state) => state.user);

  const [messages, setMessages] = useState([]);
  const [chatInfo, setChatInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const otherUser = chatInfo?.participants?.find((p) => p._id !== user?._id);

  const loadChatData = async () => {
    if (!chatId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [chatRes, messagesRes] = await Promise.all([
        api.get(`/chat/${chatId}`),
        api.get(`/chat/messages/${chatId}`)
      ]);

      setChatInfo(chatRes.data);
      setMessages(Array.isArray(messagesRes.data) ? messagesRes.data : []);
    } catch (err) {
      console.error("Failed to load chat:", err);
      if (err.response?.status === 404) {
        setError("This chat doesn't exist or you don't have access to it.");
      } else if (err.response?.status === 401) {
        setError("You need to be logged in to view this chat.");
      } else {
        setError("Failed to load chat. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChatData();

    socket.on("newMessage", (msg) => {
      if (msg.chatId === chatId) {
        setMessages((prev) => [...prev, msg.message]);
      }
    });

    return () => socket.off("newMessage");
  }, [chatId]);

  /* ⭐ LOADING UI */
  if (loading) {
    return (
      <div className="h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 rounded-full border-4 border-blue-500 border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg tracking-wide">Loading conversation...</p>
        </div>
      </div>
    );
  }

  /* ⭐ ERROR UI */
  if (error) {
    return (
      <div className="h-full bg-gray-900 flex items-center justify-center p-6">
        <div className="max-w-md bg-gray-800/60 p-6 rounded-2xl shadow-xl border border-gray-700 backdrop-blur-md">
          <h3 className="text-xl font-semibold text-white mb-2">Oops!</h3>
          <p className="text-gray-400 mb-6">{error}</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={loadChatData}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg transition-all"
            >
              Retry
            </button>
            <button
              onClick={() => navigate("/chat")}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ⭐ MAIN CHAT UI */
  return (
    <div className="h-full w-full bg-gradient-to-b from-gray-900 via-black to-gray-900 relative overflow-hidden">

      {/* Optional faint radial grid for subtle effect */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(59 130 246) 1px, transparent 0)`,
            backgroundSize: "45px 45px"
          }}
        />
      </div>

      <div className="relative h-full z-10">
        <ChatWindow
          chatId={chatId}
          messages={messages}
          setMessages={setMessages}
          otherUser={otherUser}
        />
      </div>
    </div>
  );
}
