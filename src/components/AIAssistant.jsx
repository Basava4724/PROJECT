import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  X, 
  MessageSquare, 
  UserCheck, 
  AlertTriangle, 
  BarChart2, 
  HelpCircle,
  CornerDownLeft
} from 'lucide-react';
import { processAIQuery } from '../utils/aiAssistant';

export default function AIAssistant({ 
  isOpen, 
  onClose, 
  exams, 
  facultyList, 
  onRunAllocation,
  onNavigateTab,
  onOpenConflicts,
  onOpenSwap
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! I am your AI Invigilation Assistant. Ask me anything about faculty availability, schedule conflicts, or workload balance.',
      action: null
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "Who is available for morning shifts?",
    "Find substitutes for exam conflicts",
    "Show workload distribution summary",
    "Explain constraint optimization rules"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = (textToSend = inputValue) => {
    const text = textToSend.trim();
    if (!text) return;

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulated AI response generation
    setTimeout(() => {
      const response = processAIQuery(text, { exams, facultyList });
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.text,
        action: response.action
      };
      setMessages(prev => [...prev, botMsg]);
    }, 400);
  };

  const handleTriggerAction = (action) => {
    if (!action) return;

    if (action.type === 'RUN_AI') {
      onRunAllocation();
    } else if (action.type === 'NAVIGATE') {
      onNavigateTab(action.target);
    } else if (action.type === 'OPEN_SWAP') {
      onOpenConflicts();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full sm:w-96 bg-slate-900/95 backdrop-blur-xl border-l border-slate-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
      
      {/* Top Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>InvigiliAI Assistant</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </h3>
            <p className="text-[11px] text-slate-400">Natural Language Schedule Agent</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div 
              className={`max-w-[85%] p-3.5 rounded-2xl whitespace-pre-wrap leading-relaxed shadow-md ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none font-medium'
                  : 'bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>

            {/* Embedded Action Button inside bot response */}
            {msg.sender === 'bot' && msg.action && (
              <button
                onClick={() => handleTriggerAction(msg.action)}
                className="mt-2 px-3 py-1.5 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-600/30 text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{msg.action.label}</span>
              </button>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts & Input Box */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/90 space-y-3">
        
        {/* Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 text-[10px] font-semibold whitespace-nowrap transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          className="relative flex items-center"
        >
          <input 
            type="text" 
            placeholder="Ask about schedule, substitutes, or rules..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full pl-3.5 pr-10 py-2.5 text-xs rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
          <button
            type="submit"
            className="absolute right-2 p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
