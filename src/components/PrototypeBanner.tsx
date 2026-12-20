import React, { useState } from 'react';
import { Sparkles, X, ChevronRight } from 'lucide-react';

export const PrototypeBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside aria-label="Informasi status prototipe" className="bg-[#143525] text-white text-xs py-2 px-4 border-b border-[#2D6A4F]/40 relative z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="inline-flex items-center gap-1 font-semibold text-[#85E3B3] shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prototipe Website Resmi:</span>
          </span>
          <span className="text-[#D3E0D8] truncate text-[11px] sm:text-xs">
            Konsep profil usaha & katalog bibit CV. Nusa Lestari (Mojokerto). Seluruh data, foto produk, dan profil siap disesuaikan.
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#produk"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#85E3B3] hover:underline"
          >
            <span>Katalog</span>
            <ChevronRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="p-1 text-[#85E3B3] hover:text-white transition-colors"
            aria-label="Tutup pemberitahuan prototipe"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
