import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../data/company';

interface FloatingWhatsAppProps {
  children?: React.ReactNode;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ children }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {/* Subtle dismissible greeting tooltip */}
      {showTooltip && (
        <div className="order-2 bg-white border border-[#1B4332]/15 shadow-lg rounded-xl p-3 max-w-xs text-xs text-[#143525] relative animate-fadeIn hidden sm:flex items-start gap-2">
          <div>
            <div className="font-semibold text-[#143525] mb-0.5">Tanya Bibit via WhatsApp?</div>
            <div className="text-[11px] text-[#526359]">
              Konsultasi ketersediaan dan kebutuhan tanaman di Mojokerto.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-[#7E8F84] hover:text-[#143525] p-0.5 shrink-0"
            aria-label="Tutup notifikasi"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {children}

      {/* Floating Action Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi CV. Nusa Lestari via WhatsApp"
        className="order-4 group flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="text-xs font-bold tracking-tight pr-1 hidden sm:inline">
          Chat WhatsApp
        </span>
      </a>
    </div>
  );
};
