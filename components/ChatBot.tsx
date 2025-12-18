import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Coffee, Smile, Activity, Zap, Heart, PartyPopper } from 'lucide-react';
import { chatWithChef } from '../services/geminiService';

interface ChatBotProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  initialMessage?: string;
}

const QUICK_MOODS = [
  { label: 'Tired', icon: <Coffee size={14} />, text: "I'm feeling tired. Suggest something quick!" },
  { label: 'Happy', icon: <Smile size={14} />, text: "I'm happy! Show me something fun." },
  { label: 'Fit', icon: <Activity size={14} />, text: "I need a high protein, healthy meal." },
];

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onOpen, onClose, initialMessage }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    {role: 'model', text: 'Hi! I am your Mood-Based Cooking Assistant. Tell me how you feel, and I’ll pick the perfect recipe! 🍳'}
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasProcessedInitial = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Handle external initial message trigger (e.g. from Dashboard moods)
  useEffect(() => {
    if (isOpen && initialMessage && !hasProcessedInitial.current) {
        handleSend(null, initialMessage);
        hasProcessedInitial.current = true;
    }
    if (!isOpen) {
        hasProcessedInitial.current = false; // Reset when closed so it can trigger again if prop changes
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialMessage]);

  const handleSend = async (e: React.FormEvent | null, overrideText?: string) => {
    if (e) e.preventDefault();
    const textToSend = overrideText || input;
    
    if (!textToSend.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setLoading(true);

    // Prepare history for Gemini
    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    const responseText = await chatWithChef(textToSend, history);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button - Adjusted position for mobile/tablet nav vs desktop (XL) */}
      <button
        onClick={onOpen}
        className={`fixed bottom-24 right-4 xl:bottom-6 bg-orange-600 text-white p-4 rounded-full shadow-lg shadow-orange-500/40 hover:bg-orange-700 transition z-40 transform hover:scale-110 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm sm:items-end sm:justify-end sm:inset-auto sm:bottom-24 sm:right-4 sm:p-0 xl:sm:bottom-6">
          <div className="bg-white w-full max-w-sm h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden sm:mr-4 sm:mb-4 animate-in slide-in-from-bottom-10 fade-in">
            {/* Header */}
            <div className="bg-orange-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1.5 rounded-full">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Chef Assistant</h3>
                  <div className="flex items-center gap-1 text-xs opacity-80">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span> Online
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition">
                <X size={20} />
              </button>
            </div>

            {/* Quick Mood Chips (Only show if few messages to save space) */}
            {messages.length < 4 && (
                <div className="bg-orange-50 p-2 flex gap-2 overflow-x-auto border-b border-orange-100">
                    {QUICK_MOODS.map(m => (
                        <button 
                            key={m.label}
                            onClick={() => handleSend(null, m.text)}
                            className="flex items-center gap-1 bg-white border border-orange-200 text-orange-700 px-3 py-1.5 rounded-full text-xs font-medium hover:bg-orange-100 whitespace-nowrap"
                        >
                            {m.icon} {m.label}
                        </button>
                    ))}
                </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-orange-500 text-white rounded-br-none' 
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-3 shadow-sm">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={(e) => handleSend(e)} className="p-3 border-t bg-white flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="How are you feeling today?"
                className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
              <button 
                type="submit" 
                disabled={!input.trim() || loading}
                className="bg-orange-600 text-white p-2.5 rounded-full hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};