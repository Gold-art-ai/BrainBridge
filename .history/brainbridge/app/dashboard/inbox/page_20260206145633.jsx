"use client";
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, Hash, User, Paperclip } from 'lucide-react';

export default function InboxPage() {
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState([
    { id: 1, sender: "System", text: "Welcome to the secure collaboration channel.", project: null }
  ]);
  const [inputText, setInputText] = useState("");
  const [activeChat, setActiveChat] = useState({ name: "Global Chat", project: null });

  // HYDRATION & INITIALIZATION LOGIC
  useEffect(() => {
    const isNewChat = searchParams.get('newChat');
    const projectTag = searchParams.get('project');
    const recipient = searchParams.get('to');
    const draftMsg = searchParams.get('msg');

    if (isNewChat && projectTag) {
      // 1. Set the chat header to show who you're talking to and which project
      setActiveChat({
        name: recipient,
        project: projectTag
      });

      // 2. Pre-fill the input field with the collaboration request
      if (draftMsg) {
        setInputText(draftMsg);
      }
    }
  }, [searchParams]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      text: inputText,
      project: activeChat.project // This tags the message with the project name
    };

    setMessages([...messages, newMessage]);
    setInputText("");
  };

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
      {/* Sidebar: Chat List */}
      <div className="w-80 border-r border-gray-50 p-6 flex flex-col">
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#08075C] mb-6">Channels</h2>
        <div className="space-y-2">
          <div className={`p-4 rounded-2xl cursor-pointer transition-all ${activeChat.project ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#08075C] flex items-center justify-center text-white font-bold text-xs">
                {activeChat.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-black text-[#08075C]">{activeChat.name}</p>
                {activeChat.project && (
                  <p className="text-[9px] font-bold text-[#3A38DE] uppercase tracking-tighter">
                    Tag: {activeChat.project}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-50/30">
        {/* Chat Header */}
        <div className="p-6 bg-white border-b border-gray-50 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-black text-[#08075C]">{activeChat.name}</h3>
            <p className="text-[10px] text-gray-400 font-medium">Secure End-to-End Encryption</p>
          </div>
          {activeChat.project && (
            <div className="flex items-center gap-2 px-3 py-1 bg-[#3A38DE]/5 border border-[#3A38DE]/10 rounded-full">
              <Hash size={10} className="text-[#3A38DE]" />
              <span className="text-[10px] font-black text-[#3A38DE] uppercase">{activeChat.project}</span>
            </div>
          )}
        </div>

        {/* Messages Wrapper */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.sender === "You" ? "items-end" : "items-start"}`}>
              <div className={`max-w-[70%] p-4 rounded-2xl text-xs leading-relaxed shadow-sm ${
                msg.sender === "You" 
                ? "bg-[#08075C] text-white rounded-tr-none" 
                : "bg-white text-gray-600 border border-gray-100 rounded-tl-none"
              }`}>
                {msg.text}
              </div>
              <span className="text-[8px] font-black uppercase text-gray-300 mt-2 tracking-widest">{msg.sender}</span>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white">
          <form onSubmit={sendMessage} className="relative">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your secure message..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-6 pr-28 py-4 text-xs outline-none focus:ring-4 focus:ring-[#3A38DE]/5 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button type="button" className="p-2 text-gray-300 hover:text-gray-500"><Paperclip size={18} /></button>
              <button type="submit" className="bg-[#3A38DE] text-white p-2.5 rounded-xl hover:bg-[#08075C] transition-all shadow-lg shadow-blue-500/20">
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}