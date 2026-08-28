import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bot,
  Sparkles,
  Send,
  X,
  Mic,
  MicOff,
  RotateCcw,
  CheckCircle2,
  TrendingUp,
  ShoppingCart,
  Package,
  Users,
  Building,
  DollarSign,
  AlertTriangle,
  ArrowRight,
  Cpu,
  FileSpreadsheet,
  Download,
  Flame,
  Zap,
  ChevronRight,
  Maximize2,
  Minimize2
} from 'lucide-react';

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  action?: {
    type: string;
    targetPage?: string;
    params?: any;
  };
  quickSuggestions?: string[];
}

interface AiCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiCopilotDrawer: React.FC<AiCopilotDrawerProps> = ({ isOpen, onClose }) => {
  const {
    activePage,
    setActivePage,
    orders,
    products,
    clients,
    agents,
    cashTransactions,
    warehouses,
    setIsCreateOrderOpen,
    showToast
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ai',
      text: "Assalomu alaykum! Men **SalesDoc.io AI Universal Copilot** yordamchingizman. 🧠✨\n\nTizimdagi barcha buyurtmalar, tovar qoldiqlari, mijozlar qarzi, savdo agentlari KPI va 1C integratsiyasi bo'yicha har qanday savolingizga javob beraman yoki tizimda to'g'ridan-to'g'ri amallarni bajaraman.",
      timestamp: new Date().toLocaleTimeString().slice(0, 5),
      quickSuggestions: [
        "Bugungi buyurtmalar tahlili",
        "Eng ko'p qarzdor mijozlar",
        "Kam qolgan tovarlar qoldig'i",
        "Agentlar KPI ijrosi",
        "1C ga XML eksport qilish"
      ]
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Web Speech Recognition for voice input
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'uz-UZ';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      showToast('Ovozli kiritish', 'Brauzeringiz ovozli kiritishni qo\'llab-quvvatlamaydi', 'info');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        showToast('Mikrofon faol', 'Buyruqni ayting (masalan: "Bugungi buyurtmalarni tahlil qil")...', 'info');
      } catch (err) {
        setIsListening(false);
      }
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputMessage).trim();
    if (!textToSend || isLoading) return;

    const userMsg: CopilotMessage = {
      id: 'msg_user_' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString().slice(0, 5)
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            orders,
            products,
            clients,
            agents,
            cashTransactions,
            warehouses
          }
        })
      });

      const resData = await response.json();
      const aiData = resData.data || {};

      const aiMsg: CopilotMessage = {
        id: 'msg_ai_' + Date.now(),
        sender: 'ai',
        text: aiData.reply || "Ma'lumotlar qayta ishlandi.",
        timestamp: new Date().toLocaleTimeString().slice(0, 5),
        action: aiData.action,
        quickSuggestions: aiData.quickSuggestions || [
          "Boshqa savol berish",
          "Moliya hisoboti",
          "Ombor qoldiqlari"
        ]
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const fallbackMsg: CopilotMessage = {
        id: 'msg_ai_err_' + Date.now(),
        sender: 'ai',
        text: "Tizim javob berishga tayyor. Siz istagan modulga o'tishingiz yoki ma'lumotlarni tahlil qilishingiz mumkin.",
        timestamp: new Date().toLocaleTimeString().slice(0, 5)
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const executeAction = (action?: { type: string; targetPage?: string; params?: any }) => {
    if (!action) return;

    if (action.type === 'NAVIGATE' && action.targetPage) {
      setActivePage(action.targetPage as any);
      showToast('Sahifaga o\'tildi', action.targetPage, 'success');
      onClose();
    } else if (action.type === 'CREATE_ORDER_SUGGESTION') {
      setIsCreateOrderOpen(true);
      showToast('Buyurtma oynasi ochildi', 'Yangi buyurtma yaratish tayyor', 'info');
      onClose();
    } else if (action.type === 'RUN_1C_SYNC') {
      setActivePage('settings');
      showToast('1C Sozlamalari', '1C:Korxona integratsiya bo\'limiga o\'tildi', 'info');
      onClose();
    }
  };

  const handleExport1CXmlDirect = async () => {
    try {
      const res = await fetch('/api/1c/export-xml', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orders })
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `salesdoc_1c_orders_${Date.now()}.xml`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('1C XML yuklab olindi', 'CommerceML standarti bo\'yicha buyurtmalar fayli saqlandi', 'success');
    } catch (e) {
      showToast('Xatolik', 'Faylni yuklab olishda xatolik', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className={`bg-white h-full shadow-2xl flex flex-col transition-all duration-300 ${
          isExpanded ? 'w-full max-w-3xl' : 'w-full sm:w-[480px]'
        }`}
      >
        {/* Header */}
        <div className="p-3.5 bg-[#0f172a] text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black shadow-md shadow-emerald-500/20 animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-sm tracking-tight">SalesDoc AI Copilot</span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-500/40">
                  Gemini 3.7 Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Universal SFA & Distribution AI Boshqaruvi</p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              title={isExpanded ? 'Kichraytirish' : 'Kengaytirish'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              title="Yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick SFA System Actions Bar */}
        <div className="bg-slate-900 text-slate-300 px-3 py-2 border-b border-slate-800 flex items-center space-x-2 overflow-x-auto text-[11px] shrink-0">
          <button
            onClick={() => handleSendMessage("Barcha mijozlarning umumiy qarzdorlik holatini to'liq tahlil qilib ber.")}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold whitespace-nowrap flex items-center gap-1 border border-slate-700/60"
          >
            <DollarSign className="w-3.5 h-3.5" /> Qarzlar tahlili
          </button>
          <button
            onClick={() => handleSendMessage("Omborda kritik kam qolgan tovarlar ro'yxati va ularni to'ldirish bo'yicha tavsiya ber.")}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold whitespace-nowrap flex items-center gap-1 border border-slate-700/60"
          >
            <Package className="w-3.5 h-3.5" /> Ombor qoldiqlari
          </button>
          <button
            onClick={handleExport1CXmlDirect}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-sky-400 font-bold whitespace-nowrap flex items-center gap-1 border border-slate-700/60"
          >
            <Download className="w-3.5 h-3.5" /> 1C XML Yuklab olish
          </button>
          <button
            onClick={() => {
              setIsCreateOrderOpen(true);
              onClose();
            }}
            className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold whitespace-nowrap flex items-center gap-1"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Yangi Buyurtma
          </button>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center space-x-1.5 mb-1 px-1">
                {msg.sender === 'ai' ? (
                  <>
                    <div className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                      <Sparkles className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500">SalesDoc AI</span>
                  </>
                ) : (
                  <span className="text-[10px] font-bold text-slate-500">Siz</span>
                )}
                <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
              </div>

              <div
                className={`max-w-[88%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#0d9488] text-white rounded-br-none shadow-sm'
                    : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none shadow-xs'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans space-y-1.5">
                  {msg.text.split('\n').map((line, lIdx) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={lIdx} className="font-bold text-slate-900">{line.replace(/\*\*/g, '')}</p>;
                    }
                    if (line.startsWith('• ') || line.startsWith('- ')) {
                      return (
                        <div key={lIdx} className="flex items-start gap-1.5 pl-1">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{line.substring(2)}</span>
                        </div>
                      );
                    }
                    return <p key={lIdx}>{line}</p>;
                  })}
                </div>

                {/* Direct Action Trigger Button */}
                {msg.action && msg.action.type !== 'NONE' && (
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => executeAction(msg.action)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>
                        {msg.action.type === 'NAVIGATE' && 'Sahifaga o\'tish'}
                        {msg.action.type === 'CREATE_ORDER_SUGGESTION' && 'Buyurtma yaratish'}
                        {msg.action.type === 'RUN_1C_SYNC' && '1C Sinxronizatsiyani ochish'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Suggestions Chips */}
              {msg.quickSuggestions && msg.quickSuggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                  {msg.quickSuggestions.map((sug, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => handleSendMessage(sug)}
                      className="text-[11px] bg-white hover:bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs transition-colors flex items-center gap-1"
                    >
                      <ChevronRight className="w-3 h-3 text-emerald-600" />
                      <span>{sug}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 animate-spin">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none shadow-xs text-xs text-slate-600 flex items-center space-x-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>AI ma'lumotlarni tahlil qilmoqda...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`p-2.5 rounded-xl transition-colors ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
              title={isListening ? 'Eshitish to\'xtatish' : 'Ovoz bilan aytish'}
            >
              {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={isListening ? 'Sizni eshityapman...' : 'AI Copilotga savol bering yoki buyruq bering...'}
              className="flex-1 bg-slate-100 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 outline-hidden transition-colors"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl font-bold shadow-md shadow-emerald-600/20 transition-colors shrink-0"
              title="Yuborish"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400 px-1">
            <span>Powered by Gemini 3.7 Flash & SalesDoc Intelligence</span>
            <button
              onClick={() => {
                setMessages([
                  {
                    id: 'msg_welcome_' + Date.now(),
                    sender: 'ai',
                    text: "Suhbat tozalandi. Qanday yangi savol yoki amalda yordam beray?",
                    timestamp: new Date().toLocaleTimeString().slice(0, 5)
                  }
                ]);
              }}
              className="hover:text-slate-600 flex items-center gap-1"
            >
              <RotateCcw className="w-2.5 h-2.5" /> Tarixni tozalash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
