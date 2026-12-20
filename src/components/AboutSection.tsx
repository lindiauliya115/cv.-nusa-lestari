import React from 'react';
import { ShieldCheck, Trees, HeartHandshake, MapPin, Check, Info } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/company';

export const AboutSection: React.FC = () => {
  const valueIcons: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />,
    Trees: <Trees className="w-5 h-5 text-[#2D6A4F]" />,
    HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#2D6A4F]" />,
  };

  return (
    <section id="profil" className="py-16 sm:py-20 lg:py-24 bg-[#F5F7F3] border-y border-[#1B4332]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2">
            Profil Usaha
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#143525] mb-4">
            Tentang CV. Nusa Lestari
          </h2>
          <p className="text-base text-[#47574E] leading-relaxed">
            Mitra penyedia bibit tanaman terpercaya di Mojokerto, berkomitmen menghadirkan bibit yang sehat, terawat, dan siap tumbuh maksimal di berbagai media tanam.
          </p>
        </div>

        {/* Main Content Grid: Narrative & Value Proposition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Descriptive Profile & Commitment */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1B4332]/10 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-[#143525] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#2D6A4F] shrink-0" />
                <span>Penyedia Bibit Berkualitas di Mojokerto</span>
              </h3>
              
              <p className="text-sm sm:text-base text-[#3D4E44] leading-relaxed">
                CV. Nusa Lestari merupakan usaha yang bergerak dalam penyediaan bibit dan tanaman untuk berbagai kebutuhan penanaman. Berbasis di Mojokerto, Jawa Timur, CV. Nusa Lestari hadir untuk membantu menyediakan pilihan tanaman yang sesuai dengan kebutuhan pelanggan, baik untuk budidaya, penghijauan, perkebunan, maupun kebutuhan penanaman lainnya.
              </p>

              <p className="text-sm sm:text-base text-[#3D4E44] leading-relaxed">
                Kami memahami bahwa keberhasilan proses penanaman berawal dari kualitas bibit yang prima. Oleh karena itu, setiap bibit dirawat secara cermat di media semai polybag dengan perhatian pada kesehatan perakaran, kesiapan tajuk, serta daya adaptasi terhadap iklim tropis Indonesia.
              </p>

              {/* Scope Checklist */}
              <div className="pt-4 border-t border-[#1B4332]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#27382F]">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#EBF4EE] text-[#2D6A4F] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Bibit Buah Unggul Okulasi & Grafting</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#EBF4EE] text-[#2D6A4F] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Varietas Buah Produktif & Genjah</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#EBF4EE] text-[#2D6A4F] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Bibit Polybag Teraklimatisasi Siap Tanam</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#EBF4EE] text-[#2D6A4F] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Konsultasi Pemilihan Varietas & Perawatan</span>
                </div>
              </div>
            </div>

            {/* Prototype Statistics Indicators - Clearly Labeled & Easy to Edit */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-xl border border-[#1B4332]/10 text-center relative group">
                <div className="text-xl sm:text-2xl font-bold text-[#143525] font-mono tracking-tight">
                  {COMPANY_CONFIG.placeholders.plantTypes}
                </div>
                <div className="text-xs text-[#526359] mt-0.5">
                  Koleksi Varietas Tanaman
                </div>
                <div className="text-[10px] text-[#7E8F84] mt-1 font-mono">
                  *Placeholder Prototipe
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-[#1B4332]/10 text-center relative group">
                <div className="text-xl sm:text-2xl font-bold text-[#143525] font-mono tracking-tight">
                  {COMPANY_CONFIG.placeholders.customersCount}
                </div>
                <div className="text-xs text-[#526359] mt-0.5">
                  Pemesanan & Konsultasi
                </div>
                <div className="text-[10px] text-[#7E8F84] mt-1 font-mono">
                  *Placeholder Prototipe
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-xl border border-[#1B4332]/10 text-center relative group">
                <div className="text-xl sm:text-2xl font-bold text-[#143525] tracking-tight">
                  Mojokerto
                </div>
                <div className="text-xs text-[#526359] mt-0.5">
                  Basis Lokasi Jawa Timur
                </div>
                <div className="text-[10px] text-[#2D6A4F] mt-1 font-medium">
                  Siap Melayani
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: 3 Core Values (Nilai Usaha) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="mb-2">
              <h3 className="text-base font-bold text-[#143525] uppercase tracking-wide text-xs text-[#2D6A4F]">
                Nilai Utama Kami
              </h3>
              <p className="text-sm text-[#4F6056] mt-1">
                Tiga pilar komitmen dalam melayani kebutuhan pengadaan bibit Anda.
              </p>
            </div>

            {COMPANY_CONFIG.values.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-xl p-5 border border-[#1B4332]/10 shadow-xs hover:border-[#1B4332]/25 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#EBF4EE] flex items-center justify-center shrink-0 mt-0.5">
                    {valueIcons[val.iconName] || <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#143525] mb-1">
                      {val.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4F6056] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Note box regarding verified company data */}
            <div className="p-4 rounded-xl bg-[#E8EFEA]/70 border border-[#2D6A4F]/20 text-xs text-[#284133] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <span className="font-semibold">Catatan Konsep:</span> Bagian profil ini dirancang fleksibel untuk memuat sejarah resmi, struktur legalitas, serta foto kebun CV. Nusa Lestari tanpa mengubah tata letak.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
