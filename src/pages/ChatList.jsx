import { Link } from "react-router-dom";

export default function ChatList() {
  // Dummy chat data (later will come from backend or Firebase)
  const chats = [
    { id: 1, name: "Ali Khan", lastMessage: "Is this still available?", time: "2m ago" },
    { id: 2, name: "Sara Ahmed", lastMessage: "Can you lower the price?", time: "10m ago" },
    { id: 3, name: "Bilal Hussain", lastMessage: "When can I see the car?", time: "1h ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">Chats</h1>

      <div className="bg-white shadow rounded-lg divide-y">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            to={`/chat/${chat.id}`}
            className="flex justify-between items-center p-4 hover:bg-gray-50"
          >
            <div>
              <p className="font-semibold">{chat.name}</p>
              <p className="text-gray-600 text-sm">{chat.lastMessage}</p>
            </div>
            <span className="text-xs text-gray-500">{chat.time}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
