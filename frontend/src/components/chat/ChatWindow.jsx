import { useEffect, useRef } from "react";
import MessageList from "./MessageList";
import SendMessage from "./SendMessage";
import ChatHeader from "./ChatHeader";
import socket from "../../utils/socket";
import useAuthStore from "../../context/useAuthStore";

export default function ChatWindow({ chatId, messages, setMessages, otherUser }) {
  const user = useAuthStore((state) => state.user);
  const bottomRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Socket listeners
  useEffect(() => {
    const handleNewMessage = (data) => {
      const msg = data.message || data;
      const msgChatId = data.chatId || msg.chatId;

      if (msgChatId === chatId) {
        setMessages((prev) => {
          const exists = prev.some((m) => m._id === msg._id);
          return exists ? prev : [...prev, msg];
        });
      }
    };

    socket.on("newMessage", handleNewMessage);

    socket.on("receiveMessage", (msg) => {
      if (msg.chatId === chatId) {
        setMessages((prev) => {
          const exists = prev.some((m) => m._id === msg._id);
          return exists ? prev : [...prev, msg];
        });
      }
    });

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("receiveMessage");
    };
  }, [chatId]);

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">

      {/* HEADER */}
      <div className="
        sticky top-0 z-30 
        backdrop-blur-xl 
        bg-gray-900/70 
        border-b border-gray-700/40
        shadow-lg shadow-black/20
      ">
        <ChatHeader name={otherUser?.name || "Unknown User"} />
      </div>

      {/* MESSAGE BODY */}
      <div className="
        flex-1 
        overflow-y-auto 
        px-6 py-5 
        custom-scrollbar
        animate-fadeIn
      ">
        <div className="
          rounded-2xl 
          bg-gray-900/40 
          backdrop-blur-md 
          border border-gray-700/30 
          shadow-inner 
          p-6 
          min-h-[70vh]
        ">
          <MessageList 
            messages={messages} 
            currentUserId={user?._id} 
          />
          <div ref={bottomRef} />
        </div>
      </div>

      {/* MESSAGE INPUT */}
      <div className="
        px-5 py-4 
        bg-gray-900/90 
        backdrop-blur-xl 
        border-t border-gray-700/40 
        shadow-2xl shadow-black/30
      ">
        <SendMessage chatId={chatId} setMessages={setMessages} />
      </div>

    </div>
  );
}
