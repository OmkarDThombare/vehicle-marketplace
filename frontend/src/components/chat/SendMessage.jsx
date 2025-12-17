import { useState } from "react";
import api from "../../api/api";
import socket from "../../utils/socket";

export default function SendMessage({ chatId, setMessages }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const sendMessage = async () => {
    if (!text.trim() || sending) return;

    setSending(true);
    try {
      const res = await api.post(`/chat/send/${chatId}`, { text });

      const newMessage = res.data;
      setMessages((prev) => [...prev, newMessage]);

      socket.emit("sendMessage", { chatId, message: newMessage });
      setText("");
    } catch (err) {
      console.error("Error sending message:", err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative flex items-center p-3 bg-gray-900/60 backdrop-blur-md rounded-xl shadow-lg border border-gray-700/40">

      {/* Input Box */}
      <input
        className="
          flex-1 px-4 py-3 rounded-2xl 
          bg-gray-800/70 text-gray-100 
          placeholder:text-gray-400
          outline-none border border-gray-700 
          focus:border-blue-500 focus:ring-2 focus:ring-blue-600/40 
          transition-all
          shadow-inner
        "
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
        disabled={sending}
      />

      {/* Send Button (Floating style) */}
      <button
        onClick={sendMessage}
        disabled={!text.trim() || sending}
        className="
          absolute right-4
          flex items-center justify-center
          w-12 h-12 rounded-full
          bg-blue-600 hover:bg-blue-500 
          text-white shadow-lg shadow-blue-500/40
          transition-all 
          active:scale-95
          disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
        "
      >
        {sending ? (
          <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.3 0 0 5.3 0 12h4z"
            />
          </svg>
        ) : (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
