import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Sprout,
  X,
  Send,
  RotateCcw,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  HelpCircle,
  Trees,
  Leaf,
  Calculator,
  Globe,
  HeartPulse,
  Cpu,
  Lightbulb,
  Compass,
} from 'lucide-react';
import { MarkdownView } from './MarkdownView';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../data/company';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface NusaAiChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

const SUGGESTED_PROMPTS = [
  {
    category: 'Pertanian & Agroforestri',
    text: 'Apakah bibit sengon dan bibit durian bisa ditanam dalam satu lahan?',
    icon: Trees,
  },
  {
    category: 'Matematika & Perhitungan',
    text: 'Berapa 125 dikali 36?',
    icon: Calculator,
  },
  {
    category: 'Sains & Fisika Atmosfer',
    text: 'Mengapa langit berwarna biru?',
    icon: Globe,
  },
  {
    category: 'Kesehatan & Nutrisi',
    text: 'Mengapa tubuh manusia membutuhkan vitamin D?',
    icon: HeartPulse,
  },
  {
    category: 'Teknologi & Komputer',
    text: 'Apa perbedaan mendasar antara RAM dan ROM pada perangkat komputer?',
    icon: Cpu,
  },
  {
    category: 'Pertanyaan Imajinatif',
    text: 'Kalau pohon bisa berbicara, apa yang akan dikatakannya kepada manusia?',
    icon: Lightbulb,
  },
  {
    category: 'Eksplorasi Hipotetis',
    text: 'Bagaimana jika bumi tiba-tiba berhenti berputar?',
    icon: Compass,
  },
  {
    category: 'Katalog CV. Nusa Lestari',
    text: 'Apa saja varietas bibit durian dan alpukat unggul yang tersedia di CV. Nusa Lestari?',
    icon: Sprout,
  },
];

export const NusaAiChatModal: React.FC<NusaAiChatModalProps> = ({
  isOpen,
  onClose,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom of conversation
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Focus textarea when modal opens on desktop
      setTimeout(() => {
        if (window.innerWidth > 640) {
          textareaRef.current?.focus();
        }
      }, 100);
    }
  }, [isOpen, messages, isLoading]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle initial prompt injection (if triggered by buttons around the website)
  useEffect(() => {
    if (isOpen && initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt.trim());
    }
  }, [isOpen, initialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = (textToSend || inputMessage).trim();
    if (!prompt || isLoading) return;

    setInputMessage('');
    setErrorMessage(null);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: prompt,
      timestamp: new Date(),
    };

    const newMessagesHistory = [...messages, userMessage];
    setMessages(newMessagesHistory);
    setIsLoading(true);

    // Placeholder assistant message for incoming stream
    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessagePlaceholder: ChatMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessagePlaceholder]);

    try {
      // Backend Gemini streaming endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessagesHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        let errDesc = 'Gagal menghubungi server Nusa AI Assistant.';
        try {
          const errData = await response.json();
          if (errData?.error) {
            errDesc = errData.error;
          }
          if (errData?.instructions) {
            errDesc += ` (${errData.instructions})`;
          }
        } catch {
          // fallback
        }
        throw new Error(errDesc);
      }

      // Check if response is Server-Sent Events (SSE)
      if (response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let accumulatedText = '';
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data: ')) continue;
            const dataStr = trimmed.substring(6);

            if (dataStr === '[DONE]') {
              break;
            }

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.error) {
                setErrorMessage(parsed.error);
              }
              if (parsed.text) {
                accumulatedText += parsed.text;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMessageId
                      ? { ...m, content: accumulatedText }
                      : m
                  )
                );
              }
            } catch {
              // Non-JSON or raw text fallback
              if (dataStr && dataStr !== '[DONE]') {
                accumulatedText += dataStr;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMessageId
                      ? { ...m, content: accumulatedText }
                      : m
                  )
                );
              }
            }
          }
        }

        // If for any reason no text was streamed
        if (!accumulatedText.trim()) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMessageId
                ? {
                    ...m,
                    content:
                      'Maaf, tidak ada tanggapan yang diterima dari AI. Silakan ulangi pertanyaan atau konsultasikan langsung melalui WhatsApp CV. Nusa Lestari.',
                  }
                : m
            )
          );
        }
      }
    } catch (err: unknown) {
      const error = err as Error;
      console.error('Chat error:', error);
      const friendlyError =
        error.message ||
        'Terjadi kendala jaringan saat menghubungi Nusa AI. Mohon coba beberapa saat lagi.';

      setErrorMessage(friendlyError);

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMessageId
            ? {
                ...m,
                content: `⚠️ **Pemberitahuan Sistem Nusa AI:**\n\n${friendlyError}\n\n*Jika Anda memerlukan informasi ketersediaan bibit segera, Anda dapat menghubungi tim CV. Nusa Lestari langsung via WhatsApp.*`,
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    if (messages.length > 0) {
      if (window.confirm('Mulai percakapan baru dengan Nusa AI?')) {
        setMessages([]);
        setErrorMessage(null);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nusa-ai-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-end p-0 sm:p-4 md:p-6 bg-black/40 backdrop-blur-xs transition-all duration-300 animate-fadeIn"
    >
      {/* Modal / Card Container */}
      <div
        className={`w-full bg-[#FBFBFA] flex flex-col shadow-2xl border border-[#1B4332]/15 transition-all duration-300 overflow-hidden ${
          isExpanded
            ? 'sm:w-[760px] sm:h-[85vh] sm:rounded-2xl h-full'
            : 'sm:w-[480px] sm:h-[680px] sm:rounded-2xl h-[92vh] rounded-t-2xl'
        }`}
      >
        {/* Header */}
        <div className="bg-[#143525] text-white px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between border-b border-white/10 shrink-0 select-none">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2D6A4F] to-[#1B4332] flex items-center justify-center text-[#85E3B3] shadow-inner border border-[#85E3B3]/20">
                <Bot className="w-5 h-5 text-[#85E3B3]" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#25D366] border-2 border-[#143525] rounded-full animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 id="nusa-ai-title" className="font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
                  <span>Nusa AI Assistant</span>
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[10px] font-semibold bg-[#85E3B3]/20 text-[#85E3B3] border border-[#85E3B3]/30">
                    <Sparkles className="w-2.5 h-2.5" />
                    Gemini AI
                  </span>
                </h3>
              </div>
              <p className="text-[11px] text-[#A3B8AC] leading-none mt-1">
                Asisten Pintar Seputar Tanaman & Pembibitan · CV. Nusa Lestari
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* New Chat Button */}
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 rounded-lg text-[#B7C7BD] hover:text-white hover:bg-white/10 transition-colors"
                title="Mulai Percakapan Baru"
                aria-label="Percakapan Baru"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            {/* Expand / Minimize Toggle (Desktop) */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="hidden sm:inline-flex p-1.5 rounded-lg text-[#B7C7BD] hover:text-white hover:bg-white/10 transition-colors"
              title={isExpanded ? 'Kecilkan Tampilan' : 'Perbesar Tampilan'}
              aria-label="Toggle Ukuran Modal"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#B7C7BD] hover:text-white hover:bg-white/10 transition-colors"
              title="Tutup Chatbot"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-gradient-to-b from-[#F7F9F6] to-[#FBFBFA]">
          {/* Welcome Screen & Suggested Questions */}
          {messages.length === 0 && (
            <div className="py-2 space-y-5 animate-fadeIn">
              {/* Introduction Card */}
              <div className="bg-white border border-[#1B4332]/10 rounded-2xl p-4 sm:p-5 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EBF4EE] text-[#1B4332] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#143525]">
                      Selamat datang di Nusa AI Assistant!
                    </h4>
                    <p className="text-xs text-[#526359] leading-relaxed mt-1">
                      Asisten kecerdasan buatan cerdas dan komunikatif. Anda bebas bertanya dan berdiskusi mengenai topik apa saja:
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] text-[#2D6A4F]">
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">🌱 Tanaman & Pembibitan</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">🔢 Matematika & Logika</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">🔬 Sains & Lingkungan</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">💻 Teknologi & Digital</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">❤️ Kesehatan & Nutrisi</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EBF4EE] font-medium">💡 Ide Kreatif & Hipotetis</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggested Questions Grid */}
              <div>
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="text-xs font-semibold text-[#143525] flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    Contoh Pertanyaan yang Sering Diajukan:
                  </span>
                  <span className="text-[11px] text-[#7E8F84]">Klik untuk langsung bertanya</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {SUGGESTED_PROMPTS.map((prompt, idx) => {
                    const Icon = prompt.icon;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(prompt.text)}
                        className="group w-full text-left p-3 rounded-xl bg-white border border-[#1B4332]/10 hover:border-[#2D6A4F]/40 hover:bg-[#F2F7F4] shadow-2xs transition-all text-xs flex items-center gap-3"
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#EBF4EE] text-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 pr-1">
                          <span className="block text-[10px] font-semibold text-[#2D6A4F] uppercase tracking-wider mb-0.5">
                            {prompt.category}
                          </span>
                          <span className="font-medium text-[#143525] group-hover:text-[#0C2419] line-clamp-2">
                            "{prompt.text}"
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Render Conversation Messages */}
          {messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <div
                key={message.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} animate-fadeIn`}
              >
                <div className="flex items-start gap-2 max-w-[88%] sm:max-w-[82%]">
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg bg-[#1B4332] text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <Sprout className="w-4 h-4 text-[#85E3B3]" />
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-4 py-3 text-sm shadow-xs ${
                      isUser
                        ? 'bg-[#1B4332] text-white rounded-tr-xs'
                        : 'bg-white text-[#17231B] border border-[#1B4332]/10 rounded-tl-xs'
                    }`}
                  >
                    {isUser ? (
                      <div className="whitespace-pre-wrap leading-relaxed text-sm">
                        {message.content}
                      </div>
                    ) : (
                      <div>
                        {message.content ? (
                          <MarkdownView content={message.content} />
                        ) : (
                          // Real-time typing skeleton while chunk is arriving
                          <div className="flex items-center gap-2 py-1 text-xs text-[#526359]">
                            <div className="flex gap-1 items-center">
                              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-bounce [animation-delay:-0.3s]" />
                              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-bounce [animation-delay:-0.15s]" />
                              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-bounce" />
                            </div>
                            <span className="italic">Nusa AI sedang menganalisis & menyusun jawaban...</span>
                          </div>
                        )}

                        {/* Action buttons on AI bubble when message is complete */}
                        {message.content && !isLoading && (
                          <div className="mt-3 pt-2.5 border-t border-[#1B4332]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(message.id, message.content)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[#526359] hover:text-[#143525] hover:bg-[#1B4332]/5 transition-colors"
                              title="Salin jawaban ini"
                            >
                              {copiedId === message.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                                  <span className="text-[11px] font-medium text-[#25D366]">Tersalin!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span className="text-[11px]">Salin</span>
                                </>
                              )}
                            </button>

                            {/* WhatsApp consultation action only if relevant to plants/gardening/products */}
                            {((message.content.toLowerCase().includes('bibit') ||
                              message.content.toLowerCase().includes('tanaman') ||
                              message.content.toLowerCase().includes('pohon') ||
                              message.content.toLowerCase().includes('pupuk') ||
                              message.content.toLowerCase().includes('kebun') ||
                              message.content.toLowerCase().includes('nusa lestari'))) && (
                              <a
                                href={buildWhatsAppUrl(
                                  `Halo CV. Nusa Lestari, saya tertarik berkonsultasi mengenai bibit tanaman: "${messages.find(m => m.role === 'user')?.content.slice(0, 80) || 'bibit tanaman'}".`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#143525] bg-[#EBF4EE] hover:bg-[#d8ebd9] transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                                <span>Tanya Admin via WhatsApp</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <span className="text-[10px] text-[#7E8F84] mt-1 px-2">
                  {message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })}

          {/* Error Banner if any */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-amber-950">Catatan Koneksi Nusa AI:</div>
                <div className="mt-0.5 text-amber-800 leading-relaxed">{errorMessage}</div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Area */}
        <div className="bg-white border-t border-[#1B4332]/10 p-3 sm:p-4 shrink-0">
          {/* Quick topic pills above input if in conversation */}
          {messages.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-1 no-scrollbar text-[11px]">
              <span className="text-[#7E8F84] whitespace-nowrap pl-0.5">Lanjutan:</span>
              <button
                type="button"
                onClick={() => handleSendMessage('Bisakah tolong jelaskan lebih mendalam dan rinci?')}
                className="px-2.5 py-1 rounded-full bg-[#EBF4EE] hover:bg-[#1B4332]/10 text-[#1B4332] font-medium whitespace-nowrap transition-colors"
              >
                Jelaskan Lebih Rinci
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Berikan contoh konkret atau langkah praktisnya.')}
                className="px-2.5 py-1 rounded-full bg-[#EBF4EE] hover:bg-[#1B4332]/10 text-[#1B4332] font-medium whitespace-nowrap transition-colors"
              >
                Contoh Konkret
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Tolong rangkum menjadi beberapa poin terpenting.')}
                className="px-2.5 py-1 rounded-full bg-[#EBF4EE] hover:bg-[#1B4332]/10 text-[#1B4332] font-medium whitespace-nowrap transition-colors"
              >
                Rangkum Poin Penting
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-end gap-2"
          >
            <div className="flex-1 relative rounded-xl border border-[#1B4332]/20 bg-[#FBFBFA] focus-within:border-[#2D6A4F] focus-within:ring-2 focus-within:ring-[#2D6A4F]/20 transition-all">
              <textarea
                ref={textareaRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tanyakan apa saja seputar tanaman, budidaya, atau bibit..."
                rows={1}
                disabled={isLoading}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-transparent text-[#17231B] placeholder-[#7E8F84] resize-none outline-hidden min-h-[42px] max-h-32"
                style={{ height: 'auto' }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="w-10 h-10 rounded-xl bg-[#1B4332] hover:bg-[#143525] disabled:bg-[#1B4332]/30 text-white flex items-center justify-center transition-all shadow-xs shrink-0 cursor-pointer disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              aria-label="Kirim Pesan ke Nusa AI"
            >
              <Send className="w-4 h-4 text-[#85E3B3]" />
            </button>
          </form>

          {/* Subtext info */}
          <div className="mt-2 flex items-center justify-between text-[10px] text-[#7E8F84] px-1">
            <span>Ditenagai Gemini Flash & Data Resmi CV. Nusa Lestari</span>
            <span>Tekan Enter untuk kirim</span>
          </div>
        </div>
      </div>
    </div>
  );
};
