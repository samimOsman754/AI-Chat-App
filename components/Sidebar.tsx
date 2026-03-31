import { FileEdit } from "lucide-react";
import React from "react";

// Define a type for a single chat history item
interface ChatHistoryItem {
  id: string; // Assuming each chat has a unique ID
  title: string; // The title to display in the sidebar
}

// Define the props for the Sidebar component
interface SidebarProps {
  chatHistory: ChatHistoryItem[];
  onNewChat: () => void; // Function to handle new chat creation
  onSelectChat: (id: string) => void; // Function to handle selecting an existing chat
}

const Sidebar: React.FC<SidebarProps> = ({ chatHistory, onNewChat, onSelectChat }) => {
  return (
    <div className="flex flex-col w-64 fixed top-0 left-0 h-screen bg-[#0b1733] border-r border-white/10 text-white">
      <div className="p-4 text-xl font-bold">AI Chat</div>
      <div
        className="mt-4 flex items-center space-x-2 p-4 text-lg font-semibold cursor-pointer hover:bg-white/10 rounded-md mx-2"
        onClick={onNewChat}
      >
        <FileEdit className="w-4 h-4" />
        <span>New Chat</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <h1 className="px-4 mt-4 text-gray-400 text-sm font-semibold">
          Recent History
        </h1>
        <ul className="space-y-2 p-2">
          {chatHistory.length > 0 ? (
            chatHistory.map((item) => (
              <li key={item.id} className="p-2 hover:bg-white/10 rounded cursor-pointer" onClick={() => onSelectChat(item.id)}>
                {item.title}
              </li>
            ))
          ) : (
            <li className="p-2 text-gray-500">No recent chats</li>
          )}
        </ul>
      </div>
      <div className="p-4 text-sm text-gray-400">Setting & Help</div>
    </div>
  );
};

export default Sidebar;
