import MessageBubble from "./MessageBubble.jsx"

export default function MessageList({ messages, currentUserId }) {
  return (
    <div className="flex flex-col w-full space-y-3">
      
      {messages.map((msg) => (
        <MessageBubble
          key={msg._id || Math.random()}
          message={msg}
          isMe={msg.sender?.toString() === currentUserId?.toString()}
        />
      ))}
    </div>
  );
}
