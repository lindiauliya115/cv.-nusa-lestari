import React, { useState } from 'react';
import { Phone, MapPin, MessageCircle, Send, CheckCircle2, Clock, Navigation } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../data/company';
import { PRODUCTS_DATA } from '../data/products';

const BUSINESS_ADDRESS =
  'GFJ6+X2Q, Mergelo, Kedundung, Kecamatan Magersari, Kota Mojokerto, Jawa Timur 61315, Indonesia';
const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_ADDRESS)}&output=embed`;
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_ADDRESS)}`;

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [productInterest, setProductInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct dynamic WhatsApp message from form inputs
    const composedMessage = `Halo CV. Nusa Lestari,
Nama: ${name || '-'}
No. Kontak: ${phone || '-'}
Produk yang diminati: ${productInterest || 'Informasi Umum'}
Pesan: ${message || 'Saya ingin konsultasi mengenai ketersediaan bibit.'}`;

    setSubmitted(true);

    // Open WhatsApp with compiled text
    const targetUrl = buildWhatsAppUrl(composedMessage);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleQuickReset = () => {
    setName('');
    setPhone('');
    setProductInterest('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section id="kontak" className="py-16 sm:py-20 lg:py-24 bg-[#FBFBFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2 flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Kontak Kami</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#143525] mb-3">
            Hubungi CV. Nusa Lestari
          </h2>
          <p className="text-sm sm:text-base text-[#47574E] leading-relaxed">
            Konsultasikan rencana penanaman, ketersediaan jenis bibit, atau pemesanan langsung melalui WhatsApp resmi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp Focus */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary WhatsApp Card */}
            <div className="bg-[#143525] text-white rounded-2xl p-6 sm:p-8 shadow-md border border-[#1B4332]/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#85E3B3]/15 text-[#85E3B3] text-xs font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#85E3B3] animate-pulse" />
                  <span>Respon Cepat via WhatsApp</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  Layanan Chat WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-[#D1DDD5] leading-relaxed mb-6">
                  Dapatkan informasi ketersediaan bibit terkini, rekomendasi pemilihan bibit sesuai kondisi lahan, serta estimasi pengiriman.
                </p>

                {/* Direct Action Link */}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0C2419] bg-[#85E3B3] hover:bg-[#6edba3] rounded-xl shadow-xs transition-all hover:translate-y-[-1px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat via WhatsApp (+62 812-3083-4420)</span>
                </a>
              </div>
            </div>

            {/* Location & Details Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#1B4332]/10 shadow-2xs space-y-4">
              
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF4EE] text-[#1B4332] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#526359] mb-0.5">
                    Lokasi Pembibitan
                  </h4>
                  <p className="text-sm font-semibold text-[#143525]">
                    {COMPANY_CONFIG.location}
                  </p>
                  <p className="text-xs text-[#526359] mt-0.5">
                    {COMPANY_CONFIG.locationDetail}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1B4332]/10 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF4EE] text-[#1B4332] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#526359] mb-0.5">
                    Telepon / WhatsApp
                  </h4>
                  <p className="text-sm font-semibold text-[#143525]">
                    {COMPANY_CONFIG.phoneFormatted}
                  </p>
                  <p className="text-xs text-[#526359] mt-0.5">
                    {COMPANY_CONFIG.phone} (Nomor Resmi)
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1B4332]/10 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF4EE] text-[#1B4332] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#526359] mb-0.5">
                    Waktu Pelayanan
                  </h4>
                  <p className="text-xs font-medium text-[#143525]">
                    {COMPANY_CONFIG.operationalHours}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1B4332]/10 shadow-xs">
              <h3 className="text-lg font-bold text-[#143525] mb-1">
                Formulir Konsultasi & Pemesanan Bibit
              </h3>
              <p className="text-xs sm:text-sm text-[#526359] mb-6">
                Isi formulir di bawah ini untuk menghubungkan pesan Anda langsung ke staf WhatsApp CV. Nusa Lestari.
              </p>

              {submitted ? (
                <div className="p-6 bg-[#EBF4EE] rounded-xl border border-[#2D6A4F]/25 text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#2D6A4F] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-[#143525]">
                    Terima kasih. Pesan Anda siap dikirim.
                  </h4>
                  <p className="text-xs sm:text-sm text-[#38483F] max-w-md mx-auto leading-relaxed">
                    Sistem telah menyiapkan percakapan WhatsApp dengan data yang Anda masukkan. Jika WhatsApp belum terbuka secara otomatis, klik tombol di bawah ini:
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(`Halo CV. Nusa Lestari, Nama: ${name}, Pesan: ${message}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1B4332] rounded-lg hover:bg-[#143525]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#85E3B3]" />
                      <span>Buka Chat WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleQuickReset}
                      className="px-4 py-2.5 text-xs font-medium text-[#4B5E52] hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="form-name" className="block text-xs font-semibold text-[#143525] mb-1">
                        Nama Lengkap <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Bpk. Bambang"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#1B4332]/15 rounded-xl text-[#143525] placeholder-[#8F9E94] focus:outline-hidden focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="form-phone" className="block text-xs font-semibold text-[#143525] mb-1">
                        Nomor WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Contoh: 08123456789"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#1B4332]/15 rounded-xl text-[#143525] placeholder-[#8F9E94] focus:outline-hidden focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="form-product" className="block text-xs font-semibold text-[#143525] mb-1">
                      Produk yang Diminati
                    </label>
                    <select
                      id="form-product"
                      value={productInterest}
                      onChange={(e) => setProductInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#1B4332]/15 rounded-xl text-[#143525] focus:outline-hidden focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                    >
                      <option value="">Pilih Produk (Opsional)</option>
                      {PRODUCTS_DATA.map((p) => (
                        <option key={p.id} value={p.productName}>
                          {p.productName} ({p.category})
                        </option>
                      ))}
                      <option value="Aneka Bibit Campur">Aneka Bibit Campur / Konsultasi Khusus</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="form-message" className="block text-xs font-semibold text-[#143525] mb-1">
                      Pesan atau Kebutuhan Penanaman <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Jelaskan kebutuhan bibit, perkiraan jumlah, atau kondisi lahan tanam Anda..."
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#1B4332]/15 rounded-xl text-[#143525] placeholder-[#8F9E94] focus:outline-hidden focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143525] rounded-xl shadow-xs transition-all hover:translate-y-[-1px] active:translate-y-[0px]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan via WhatsApp</span>
                    </button>
                    <span className="block sm:inline-block sm:ml-4 text-xs text-[#526359] mt-2 sm:mt-0">
                      Pesan akan diteruskan ke +62 812-3083-4420
                    </span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

        <div id="lokasi" className="mt-12 scroll-mt-24 rounded-3xl border border-[#174B35]/10 bg-[#F7F9F6] p-5 sm:p-8">
          <div className="max-w-2xl mb-7">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#174B35] mb-2">
              Temukan Lokasi Kami
            </h3>
            <p className="text-sm text-[#47574E] leading-relaxed">
              Kunjungi lokasi CV. Nusa Lestari untuk mengenal lebih dekat kegiatan pembibitan dan penyediaan tanaman berkualitas kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-6 items-stretch">
            <div className="md:col-span-2 bg-white rounded-2xl border border-[#174B35]/10 p-5 sm:p-6 flex flex-col items-start shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#E5EEE9] text-[#174B35] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-[#174B35] mb-1">
                CV. Nusa Lestari
              </h4>
              <p className="text-sm text-[#47574E] leading-relaxed">
                {BUSINESS_ADDRESS}
              </p>
              <p className="text-xs text-[#526359] leading-relaxed mt-4">
                Gunakan tombol petunjuk arah untuk membuka rute menuju lokasi melalui Google Maps.
              </p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#174B35] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#143525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35]"
              >
                <Navigation className="w-4 h-4" />
                <span>Petunjuk Arah</span>
              </a>
            </div>

            <div className="md:col-span-3 min-h-[320px] overflow-hidden rounded-[18px] border border-[#174B35]/10 bg-white shadow-xs">
              <iframe
                title="Peta lokasi CV. Nusa Lestari di Kota Mojokerto"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[320px] w-full border-0 sm:h-[350px] md:h-full md:min-h-[350px]"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
