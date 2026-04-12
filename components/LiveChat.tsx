'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, MoreVertical } from 'lucide-react';

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  text: string;
  isHost?: boolean;
}

const mockMessages: ChatMessage[] = [
  { id: '1', user: 'Alex', avatar: 'https://i.pravatar.cc/150?img=1', text: 'Yoo this stream is amazing! 🔥' },
  { id: '2', user: 'Sarah123', avatar: 'https://i.pravatar.cc/150?img=2', text: 'Can wait for the next part' },
  { id: '3', user: 'TechGuru', avatar: 'https://i.pravatar.cc/150?img=3', text: 'Does anyone know what stack they are using?' },
  { id: '4', user: 'Host', avatar: 'https://i.pravatar.cc/150?img=12', text: 'Welcome everyone! We are using Next.js and Tailwind!', isHost: true },
];

const randomMessages = [
  'Wooooooo!', 'LFG!!! 🚀', 'Can you explain that again?', 'Stream lagging for anyone else?', 
  '10/10 quality!!', 'This UI is so clean', 'Hello from Brazil 🇧🇷', 'React > Vue tbh',
  'Drop a like guys ❤️', 'Bro is cooking!! 🧑‍🍳'
];

const randomUsers = ['JohnD', 'PxlDev', 'Mika', 'Zebra1990', 'GamerGuy', 'CodeWhisperer'];

export default function LiveChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [inputMsg, setInputMsg] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate incoming messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const newUser = randomUsers[Math.floor(Math.random() * randomUsers.length)];
        const newMsg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        const avatar = `https://i.pravatar.cc/150?u=${newUser}`;
        
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          user: newUser,
          avatar,
          text: newMsg
        }]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      user: 'You',
      avatar: 'https://i.pravatar.cc/150?img=11', // Your avatar
      text: inputMsg
    }]);
    setInputMsg('');
  };

  return (
    <div className="flex flex-col h-[500px] lg:h-full w-full glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Chat Header */}
      <div className="px-4 py-3 bg-black/40 border-b border-white/10 flex items-center justify-between">
        <h3 className="font-semibold text-gray-200 flex items-center gap-2">
          Live Chat
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
        </h3>
        <button 
          onClick={() => alert('Chat settings clicked!')}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-3"
            >
              <Image src={msg.avatar} alt={msg.user} width={32} height={32} className="w-8 h-8 rounded-full border border-white/20 flex-shrink-0" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-sm font-semibold ${msg.user === 'You' ? 'text-fuchsia-400' : msg.isHost ? 'text-yellow-400' : 'text-gray-300'}`}>
                    {msg.user}
                  </span>
                  {msg.isHost && (
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded uppercase tracking-wider border border-yellow-500/30">Host</span>
                  )}
                  {msg.user === 'You' && (
                    <span className="text-[10px] bg-fuchsia-500/20 text-fuchsia-400 px-1.5 py-0.5 rounded uppercase tracking-wider border border-fuchsia-500/30">You</span>
                  )}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed bg-white/5 rounded-2xl rounded-tl-none px-3 py-2 w-max max-w-[240px] md:max-w-xs break-words">
                  {msg.text}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 bg-black/40 border-t border-white/10">
        <form onSubmit={handleSend} className="relative flex items-center">
          <button 
            type="button" 
            onClick={() => alert('Emoji picker opened!')}
            className="absolute left-3 text-gray-400 hover:text-white transition-colors"
          >
            <Smile size={20} />
          </button>
          <input 
            type="text" 
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Send a message..." 
            className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-12 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50"
          />
          <button 
            type="submit" 
            disabled={!inputMsg.trim()}
            className="absolute right-1.5 w-8 h-8 flex items-center justify-center rounded-full bg-fuchsia-500 text-white disabled:opacity-50 disabled:bg-gray-600 transition-colors"
          >
            <Send size={14} className="ml-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
