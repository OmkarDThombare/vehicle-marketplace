export default function ChatHeader({ name }) {
  return (
    <div className="p-5 bg-gray-900 border-b border-gray-700/50 flex items-center gap-4 shadow-lg">
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
          {name?.charAt(0)?.toUpperCase() || "?"}
        </div>
        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-gray-900"></div>
      </div>
      <div className="flex-1">
        <h2 className="font-semibold text-lg text-white">{name}</h2>
        <p className="text-xs text-gray-400">Active now</p>
      </div>
      <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </div>
  );
}