import React, { useState } from 'react';
import { Bot, Sparkles, X } from 'lucide-react';

interface FloatingNusaAiProps {
  onOpenChat: () => void;
}

export const FloatingNusaAi: React.FC<FloatingNusaAiProps> = ({ onOpenChat }) => {
  const [showBubble, setShowBubble] = useState(true);

  return (
    <div className="contents">
      {/* Friendly introductory tooltip bubble */}
      {showBubble && (
        <div className="order-1 bg-[#143525] border border-[#85E3B3]/25 text-white shadow-xl rounded-2xl p-3 max-w-xs text-xs relative hidden sm:flex items-start gap-2.5 animate-fadeIn">
          <div className="w-7 h-7 rounded-lg bg-[#2D6A4F] text-[#85E3B3] flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4 text-[#85E3B3]" />
          </div>
          <div className="flex-1">
            <div className="font-bold text-white flex items-center gap-1.5">
              <span>Konsultasi Tanaman AI</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#85E3B3]/20 text-[#85E3B3] font-semibold">
                BARU
              </span>
            </div>
            <div className="text-[11px] text-[#C2D6CA] mt-0.5 leading-snug">
              Tanyakan bibit, tumpang sari, jarak tanam & perawatan pada <strong>Nusa AI</strong>.
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowBubble(false);
            }}
            className="text-[#85E3B3] hover:text-white p-0.5 shrink-0"
            aria-label="Tutup notifikasi Nusa AI"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button "Tanya Nusa AI" */}
      <button
        type="button"
        onClick={onOpenChat}
        className="order-3 group flex items-center gap-2.5 px-4 py-3 bg-[#143525] hover:bg-[#0C2419] text-white border border-[#85E3B3]/40 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ring-2 ring-[#85E3B3]/20 animate-fadeIn"
        aria-label="Buka Chatbot Nusa AI Assistant"
      >
        <div className="relative">
          <div className="w-7 h-7 rounded-full bg-[#2D6A4F] flex items-center justify-center">
            <Bot className="w-4 h-4 text-[#85E3B3] group-hover:rotate-12 transition-transform" />
          </div>
          <Sparkles className="w-3 h-3 text-[#FFE066] absolute -top-1 -right-1 animate-pulse" />
        </div>
        <div className="text-left">
          <span className="text-xs font-bold tracking-tight block text-white">
            Tanya Nusa AI
          </span>
          <span className="text-[9px] text-[#85E3B3] hidden sm:block leading-none">
            Asisten Pintar Tanaman
          </span>
        </div>
      </button>
    </div>
  );
};
