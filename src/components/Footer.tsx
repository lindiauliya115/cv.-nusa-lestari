import React from 'react';
import { Sprout, MessageCircle, MapPin, Phone, ArrowUp } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../data/company';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Profil', href: '#profil' },
    { name: 'Produk', href: '#produk' },
    { name: 'Dokumentasi', href: '#dokumentasi' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <footer className="bg-[#0F291E] text-white pt-14 pb-8 border-t border-[#1B4332]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#85E3B3] text-[#0F291E] flex items-center justify-center font-bold">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {COMPANY_CONFIG.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#B7C7BD] leading-relaxed max-w-sm">
              {COMPANY_CONFIG.tagline}
            </p>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F291E] bg-[#85E3B3] hover:bg-[#6edba3] rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#85E3B3]">
              Navigasi
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#C8D6CD]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#85E3B3]">
              Kontak & Lokasi
            </h4>
            
            <div className="space-y-2.5 text-xs sm:text-sm text-[#C8D6CD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#85E3B3] shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.location}</span>
              </div>
              
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#85E3B3] shrink-0 mt-0.5" />
                <span>WhatsApp: {COMPANY_CONFIG.phoneFormatted}</span>
              </div>

              <div className="pt-2 text-[11px] text-[#8EA397] leading-relaxed">
                Website ini merupakan prototipe resmi penyajian profil usaha & katalog bibit CV. Nusa Lestari.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8EA397]">
          <div>
            © 2026 {COMPANY_CONFIG.name}. Seluruh hak cipta dilindungi.
          </div>
          
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#C8D6CD] hover:text-white transition-colors cursor-pointer py-1"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
