export default function MessageBubble({ message, isMe }) {
  return (
    <div className={`flex w-full ${isMe ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className={`
          px-4 py-2.5 
          text-sm leading-relaxed 
          max-w-[75%] md:max-w-[65%]
          break-words 
          rounded-2xl 
          shadow-md
          transition-all
          ${
            isMe
              ? "bg-blue-600 text-white rounded-br-md"
              : "bg-gray-700/90 text-gray-200 rounded-bl-md"
          }
        `}
      >
        {message.text}

        {/* optional subtle timestamp placeholder */}
        <div
          className={`mt-1 text-[10px] ${
            isMe ? "text-blue-200 text-right" : "text-gray-400 text-left"
          }`}
        >
          {/* keep empty if you don’t store time */}
        </div>
      </div>
    </div>
  );
}
