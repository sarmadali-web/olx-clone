import { useState } from "react";

export default function Chats() {
  // Dummy conversations
  const conversations = [
    { id: 1, name: "Ali", lastMessage: "Is this still available?" },
    { id: 2, name: "Sara", lastMessage: "Can you lower the price?" },
    { id: 3, name: "Ahmed", lastMessage: "Where is the meetup location?" },
  ];

  // Dummy chat messages
  const messagesData = {
    1: [
      { sender: "Ali", text: "Is this still available?" },
      { sender: "Me", text: "Yes, it is." },
    ],
    2: [
      { sender: "Sara", text: "Can you lower the price?" },
      { sender: "Me", text: "What's your offer?" },
    ],
    3: [
      { sender: "Ahmed", text: "Where is the meetup location?" },
      { sender: "Me", text: "In Karachi, Gulshan." },
    ],
  };

  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messages, setMessages] = useState(messagesData[selectedChat.id]);
  const [newMessage, setNewMessage] = useState("");

  // When selecting another chat
  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    setMessages(messagesData[chat.id]);
  };

  // Sending a message
  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const updated = [...messages, { sender: "Me", text: newMessage }];
    setMessages(updated);
    setNewMessage("");
  };

  return (
    <div className="flex h-screen">
      {/* Conversations list */}
      <div className="w-1/3 border-r bg-gray-50 overflow-y-auto">
        {conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => handleSelectChat(c)}
            className={`p-4 cursor-pointer hover:bg-gray-200 ${
              selectedChat.id === c.id ? "bg-gray-200" : ""
            }`}
          >
            <h3 className="font-bold">{c.name}</h3>
            <p className="text-sm text-gray-600">{c.lastMessage}</p>
          </div>
        ))}
      </div>

      {/* Chat window */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b font-bold bg-white">
          Chat with {selectedChat.name}
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`mb-2 flex ${
                m.sender === "Me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  m.sender === "Me"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 text-black"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input box */}
        <form
          onSubmit={handleSend}
          className="p-4 border-t flex bg-white gap-2"
        >
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border rounded px-3 py-2"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
