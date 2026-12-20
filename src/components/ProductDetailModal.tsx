import React, { useEffect } from 'react';
import { X, MessageCircle, CheckCircle, HelpCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { buildProductWhatsAppUrl } from '../data/company';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAskNusaAi?: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onAskNusaAi }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-[#1B4332]/10 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1B4332] shadow-sm flex items-center justify-center transition-all border border-[#1B4332]/10"
          aria-label="Tutup Detail Produk"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          {/* Left Column: Seedling Photo & Quick Details */}
          <div className="md:col-span-5 bg-[#F8FAF7] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#1B4332]/10">
            <div>
              <div className="rounded-xl overflow-hidden aspect-4/3 sm:aspect-square bg-slate-100 border border-[#1B4332]/10 mb-4 shadow-xs">
                <img
                  src={product.image}
                  alt={product.altText}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Clean Typography Metadata (No pill badge) */}
              <div className="text-xs text-[#526359] mb-1 font-medium flex items-center gap-1.5">
                <span>{product.category}</span>
                {product.botanicalName && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="italic">{product.botanicalName}</span>
                  </>
                )}
              </div>

              <h3 id="product-modal-title" className="text-2xl font-bold text-[#143525] mb-2">
                {product.productName}
              </h3>

              <div className="mt-4 pt-4 border-t border-[#1B4332]/10 space-y-2 text-xs">
                <div className="flex justify-between py-1">
                  <span className="text-[#5B6D62]">Ketersediaan:</span>
                  <span className="font-semibold text-[#1B4332]">{product.availability}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#5B6D62]">Harga:</span>
                  <span className="font-semibold text-[#1B4332]">{product.price}</span>
                </div>
              </div>
            </div>

            {/* Helpful Consultation Note */}
            <div className="mt-6 p-3 rounded-lg bg-[#EBF4EE] text-[11px] text-[#2F4F3D] border border-[#2D6A4F]/20 flex items-start gap-2">
              <HelpCircle className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0 mt-0.5" />
              <span>Spesifikasi tinggi bibit, umur okulasi, dan ketersediaan stok dapat dikonsultasikan langsung via WhatsApp CV. Nusa Lestari.</span>
            </div>
          </div>

          {/* Right Column: Detailed Botanical & Planting Info */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            
            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2">
                Deskripsi Bibit
              </h4>
              <p className="text-sm text-[#38483F] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Karakteristik */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2.5">
                Karakteristik Tanaman
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#38483F]">
                {product.characteristics.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kegunaan */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2.5">
                Kegunaan & Manfaat
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#38483F]">
                {product.uses.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#2D6A4F] font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cocok Untuk */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2">
                Cocok Untuk
              </h4>
              <div className="flex flex-wrap gap-2 text-xs text-[#283C31]">
                {product.targetCustomers.map((cust, idx) => (
                  <span
                    key={idx}
                    className="bg-[#F0F4F1] border border-[#1B4332]/10 px-2.5 py-1 rounded-md"
                  >
                    {cust}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-4 border-t border-[#1B4332]/10 flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildProductWhatsAppUrl(product.productName)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143525] rounded-xl shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#85E3B3]" />
                <span>Pesan via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" />
              </a>

              {onAskNusaAi && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAskNusaAi(product.productName);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#143525] bg-[#EBF4EE] hover:bg-[#d8ebd9] border border-[#2D6A4F]/25 rounded-xl transition-all cursor-pointer"
                  title={`Tanya Nusa AI tentang ${product.productName}`}
                >
                  <Sparkles className="w-4 h-4 text-[#2D6A4F]" />
                  <span>Tanya Nusa AI</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 text-xs font-medium text-[#4B5E52] hover:text-[#143525] hover:bg-slate-100 rounded-xl transition-colors"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
