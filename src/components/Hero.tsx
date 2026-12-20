import React from 'react';
import { ArrowDown, MapPin, CheckCircle2, Trees, BookOpen, Clock } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/company';
import heroImage from '../assets/images/hero_nursery_mojokerto_1790598616127.jpg';

export const Hero: React.FC = () => {
  const scrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#produk');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlightIcons = [
    Trees,
    BookOpen,
    MapPin,
    Clock
  ];

  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Card Container with Backdrop */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#1B4332]/15 shadow-xl bg-[#143525]">
          
          {/* Background Realistic Nursery Photography */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroImage}
              alt="Kawasan pembibitan tanaman CV. Nusa Lestari Mojokerto"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.02] transform transition-transform duration-1000 ease-out"
            />
            {/* Measured Scrim for WCAG AA Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C2419]/95 via-[#0C2419]/80 to-[#0C2419]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C2419] via-transparent to-transparent opacity-80" />
          </div>

          {/* Hero Content Body */}
          <div className="relative z-10 max-w-2xl px-6 py-14 sm:px-12 sm:py-20 lg:py-24 text-white">
            
            {/* Quiet Location Badge / Context Marker */}
            <div className="flex items-center gap-2 text-xs font-medium text-[#85E3B3] mb-4 tracking-wide uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Mojokerto, Jawa Timur · Pembibitan & Penyedia Tanaman</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight sm:leading-tight mb-5" style={{ textWrap: 'balance' }}>
              {COMPANY_CONFIG.headline}
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#E0E7E2] leading-relaxed mb-8 max-w-xl font-normal">
              {COMPANY_CONFIG.heroSubtitle}
            </p>

            {/* Primary Action Button */}
            <div className="flex items-center">
              <a
                href="#produk"
                onClick={scrollToProducts}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0C2419] bg-[#85E3B3] hover:bg-[#6edba3] rounded-xl shadow-md transition-all hover:translate-y-[-1px] active:translate-y-[0px] whitespace-nowrap"
              >
                <span>Lihat Produk</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Subtle verification note */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-[#B7C7BD]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#85E3B3] shrink-0" />
              <span>Konsultasi gratis ketersediaan dan budidaya via WhatsApp atau asisten cerdas Nusa AI</span>
            </div>

          </div>
        </div>

        {/* Visual Highlights Below Hero */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPANY_CONFIG.highlights.map((item, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            return (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-white border border-[#1B4332]/10 shadow-xs hover:border-[#1B4332]/25 transition-all hover:shadow-sm group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EBF4EE] text-[#1B4332] flex items-center justify-center mb-3 group-hover:bg-[#1B4332] group-hover:text-white transition-colors">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-semibold text-[#143525] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#526359] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
