import React, { useState } from "react";
import ChatSidebar from "./components/ChatSidebar";
import SendButton from "./buttons/SendButton";
import ChatComposer from "./components/ChatComposer";
import ChatWindow from "./components/ChatWindow";
import {
  Send,
  Plus,
  MessageSquare,
  Settings,
  User,
  Bot,
  Trash2,
} from "lucide-react";

// Main Chat Layout Component
const ChatLayout = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "Hello! How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [conversations, setConversations] = useState([
    {
      id: 1,
      title: "New Chat",
      lastMessage: "Hello! How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [activeConversation, setActiveConversation] = useState(1);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      content: message,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");

    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: message }),
      });

      const data = await res.json();

      const botResponse = {
        id: messages.length + 2,
        content: data.reply,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botResponse]);
    } catch (err) {
      const botResponse = {
        id: messages.length + 2,
        content: "Error contacting AI: " + err.message,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }
  };

  const handleNewChat = () => {
    const newConversation = {
      id: conversations.length + 1,
      title: `Chat ${conversations.length + 1}`,
      lastMessage: "New conversation started",
      timestamp: new Date(),
    };
    setConversations((prev) => [...prev, newConversation]);
    setActiveConversation(newConversation.id);
    setMessages([
      {
        id: 1,
        content: "Hello! How can I help you today?",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="flex h-screen bg-base-100">
      <ChatSidebar
        conversations={conversations}
        activeConversation={activeConversation}
        onConversationSelect={setActiveConversation}
        onNewChat={handleNewChat}
      />
      <div className="flex flex-col flex-1">
        <ChatWindow messages={messages} />
        <ChatComposer
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
};

export default ChatLayout;
