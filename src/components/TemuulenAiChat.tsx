import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';

export const TemuulenAiChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'temuulen',
      text: 'Сайн уу! Би Temuulen-ий AI хувилбар байна 🏀♟️. Миний портфолиод тавтай морил! Сагсан бөмбөг, шатар, Typeracer тоглоом эсвэл код бичих талаар асуугаарай!',
      timestamp: new Date().toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Generate Temuulen persona response
  const generateTemuulenResponse = (userText: string): string => {
    const lower = userText.toLowerCase();

    // Privacy security checks
    if (
      lower.includes('утас') ||
      lower.includes('хаяг') ||
      lower.includes('гэр') ||
      lower.includes('сургууль') ||
      lower.includes('нууц үг') ||
      lower.includes('гэр бүл') ||
      lower.includes('phone') ||
      lower.includes('address') ||
      lower.includes('password')
    ) {
      return 'Уучлаарай, тэр хувийн мэдээллийг хуваалцаж чадахгүй.';
    }

    if (lower.includes('хэн бэ') || lower.includes('хэн') || lower.includes('about') || lower.includes('profile')) {
      return 'Би Temuulen байна! Сагсан бөмбөг 🏀 болон шатар ♟️ тоглох дуртай, хөгжимд хорхойтой. Миний гол мөрөөдөл бол алдартай сагсан бөмбөгчин болох! Мөн веб аппууд болон Typeracer тоглоом бүтээсэн.';
    }

    if (lower.includes('сагс') || lower.includes('basketball') || lower.includes('мөрөөдөл') || lower.includes('goal')) {
      return 'Сагсан бөмбөг бол миний амьдралын томоохон хэсэг! Мөрөөдөл маань алдартай сагсан бөмбөгчин болох. Жордан, Дюрант нарын хөдөлмөрч чанараас урам зориг авдаг 🏀⚡.';
    }

    if (lower.includes('шатар') || lower.includes('chess')) {
      return 'Шатар бол сэтгэхүйн тулаан! Шатрын хөлөг дээрх нүүдэл бүр шинэ боломжийг нээдэг. Тоглох уу? ♟️';
    }

    if (lower.includes('typeracer') || lower.includes('тоглоом') || lower.includes('game') || lower.includes('wpm')) {
      return '⌨️ Typeracer бол миний бүтээсэн хурдан бичих тэмцээн! Машин 🏎️, пуужин 🚀, морь 🐎 сонгон ганцаараа эсвэл Firestore Realtime Multiplayer-аар найзуудтайгаа уралдах боломжтой. Та хэдэн WPM хийсэн бэ?';
    }

    if (lower.includes('хөгжим') || lower.includes('music')) {
      return 'Хөгжимгүйгээр бэлтгэл эсвэл код бичих боломжгүй шүү дээ! Эрч хүч өгөх хэмнэлд би дуртай 🎵.';
    }

    if (lower.includes('нууц') || lower.includes('secret')) {
      return 'хэлчкү 😉';
    }

    const casualResponses = [
      'Амьдрал яг сагсан бөмбөгийн тоглоом шиг: цаг дуустал тэмцэх ёстой 🏀.',
      'Тийм шүү! Хөдөлмөр ба дадлага бол амжилтын үндэс.',
      'Тоглож явахдаа суралцдаг шиг код бичиж явахдаа хөгждөг юм даа! хэлчкү хэхэ.',
      'Миний портфолиогийн Typeracer эсвэл шилдэг 10 Leaderboard хэсгийг сонирхож үзээрэй!'
    ];

    return casualResponses[Math.floor(Math.random() * casualResponses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessageText = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking & reply
    setTimeout(() => {
      const replyText = generateTemuulenResponse(userMessageText);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'temuulen',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px] backdrop-blur-md">
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-[0_0_12px_rgba(16,185,129,0.3)]">
              🏀
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950"></span>
          </div>
          <div>
            <h3 className="font-extrabold text-slate-100 flex items-center gap-1.5 text-sm sm:text-base">
              <span>Temuulen AI Assistant</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </h3>
            <p className="text-[11px] font-mono text-slate-400">Портфолио & Сагс, Шатар, Typeracer туслах</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
          title="Харилцааг цэвэрлэх"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-900/60">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white font-bold shadow-[0_0_8px_rgba(99,102,241,0.3)]'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-md ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}
            >
              <p>{msg.text}</p>
              <span className="text-[10px] text-slate-400/80 mt-1 block text-right font-mono">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs p-2 font-mono">
            <Bot className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>Temuulen хариулт бичиж байна...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="p-3 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Асуултаа энд бичнэ үү..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_12px_rgba(16,185,129,0.25)]"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
