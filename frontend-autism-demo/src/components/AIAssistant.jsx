import { useState, useEffect, useRef } from 'react';
import { aiAssistantResponses } from '../data/mockData';

export default function AIAssistant({ role }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: `Hello! I'm your AI assistant. ${role === 'parent' ? 'I can help you understand screening results and suggest therapy activities.' : 'I can summarize patient profiles and suggest treatment adjustments.'}` }
  ]);
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);

  const suggestions = aiAssistantResponses[role] || aiAssistantResponses.parent;

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleQuestion = (q, a) => {
    setMessages(prev => [...prev, { sender: 'user', text: q }]);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { sender: 'ai', text: a }]);
    }, 1500);
  };

  return (
    <>
      {/* Floating Button - positioned above bottom nav */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-20 right-4 z-50 w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-xl transition-all duration-300 active:scale-95 ${
          isOpen
            ? 'bg-red-500 rotate-90'
            : 'bg-gradient-to-r from-blue-600 to-blue-700'
        }`}
      >
        {isOpen ? '✕' : '🤖'}
      </button>

      {/* Chat Panel - fullscreen on mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 flex items-center justify-between safe-top">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-lg">
                🤖
              </div>
              <div>
                <p className="font-semibold text-sm">AI Assistant</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[10px] text-blue-200">{role === 'parent' ? 'Parent Mode' : 'Doctor Mode'}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center active:bg-white/30"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-md'
                    : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-bl-md'
                }`}>
                  {msg.text.split('\n').map((line, j) => (
                    <p key={j} className={j > 0 ? 'mt-1' : ''}>
                      {line.replace(/\*\*(.*?)\*\*/g, (_, text) => text)}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          <div className="p-3 border-t border-slate-100 bg-white safe-bottom">
            <p className="text-[10px] text-slate-400 mb-2 font-medium uppercase tracking-wider">Tap to ask:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleQuestion(s.q, s.a)}
                  disabled={typing}
                  className="px-3 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-medium active:bg-blue-100 transition-colors disabled:opacity-50"
                >
                  {s.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes animate-in {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-in { animation: animate-in 0.25s ease-out; }
        .safe-top { padding-top: env(safe-area-inset-top, 0px); }
        .safe-bottom { padding-bottom: env(safe-area-inset-bottom, 0px); }
      `}</style>
    </>
  );
}
