import { CompanyValue } from '../types';

export const COMPANY_CONFIG = {
  name: 'CV. Nusa Lestari',
  tagline: 'Penyedia bibit buah unggul, tanaman penghijauan & peneduh, serta bibit kayu kehutanan di Mojokerto.',
  headline: 'Bibit Tanaman Berkualitas, Sehat & Siap Tumbuh Maksimal',
  heroSubtitle: 'Penyedia bibit buah unggul produktif, bibit penghijauan dan peneduh lingkungan, serta bibit kayu dan kehutanan terawat siap tanam untuk budidaya komersial, proyek reboisasi/CSR, maupun pekarangan di Mojokerto dan sekitarnya.',
  
  // Official Contact
  phone: '081230834420',
  phoneFormatted: '0812-3083-4420',
  internationalPhone: '6281230834420',
  location: 'Mojokerto, Jawa Timur',
  locationDetail: 'Kawasan Mojokerto, Jawa Timur, Indonesia',
  operationalHours: 'Senin - Sabtu: 07.30 - 16.30 WIB',
  
  // WhatsApp Configuration
  defaultWhatsAppMessage: 'Halo CV. Nusa Lestari, saya ingin berkonsultasi mengenai bibit tanaman yang tersedia.',
  
  // Highlights below hero
  highlights: [
    {
      title: 'Tiga Kategori Bibit Utama',
      desc: 'Menyediakan Bibit Buah Unggul, Bibit Penghijauan & Peneduh, serta Bibit Kayu & Kehutanan berspesifikasi jelas.',
    },
    {
      title: 'Karakteristik & Manfaat Jelas',
      desc: 'Informasi lengkap karakteristik botani, adaptasi iklim, manfaat ekologis, hingga rekomendasi penanaman.',
    },
    {
      title: 'Berbasis di Mojokerto',
      desc: 'Lokasi pembibitan di Mojokerto, Jawa Timur, siap melayani pengiriman bibit segar lokal & regional.',
    },
    {
      title: 'Konsultasi Perawatan Ramah',
      desc: 'Layanan ramah dan responsif langsung melalui WhatsApp untuk konsultasi pemilihan bibit dan tips perawatan.',
    },
  ],

  // Prototype Placeholders (easy to update or remove when verified numbers are ready)
  placeholders: {
    plantTypes: '90 Koleksi Bibit',
    customersCount: '1000+ Pelanggan',
    seedlingReady: '[XX.XXX]+ Bibit Siap Tanam',
    nurseryArea: 'Kawasan Kebun Pembibitan',
  },

  // Supporting Values
  values: [
    {
      title: 'Kualitas & Kemurnian Bibit',
      description: 'Setiap bibit dirawat dengan perakaran polybag yang padat dan sehat, batang kokoh teraklimatisasi, serta bebas dari hama penyakit.',
      iconName: 'ShieldCheck',
    },
    {
      title: 'Keberagaman Koleksi Bibit',
      description: 'Koleksi lengkap mencakup aneka bibit buah unggulan, pohon peneduh arsitektural lanskap, serta pohon kayu kehutanan bernilai tinggi.',
      iconName: 'Trees',
    },
    {
      title: 'Pendampingan Ramah & Profesional',
      description: 'Pendekatan komunikatif dan transparan untuk membantu Anda memilih jenis tanaman yang paling sesuai dengan kondisi tanah dan tujuan penanaman.',
      iconName: 'HeartHandshake',
    },
  ] as CompanyValue[],
};

/**
 * Builds standard WhatsApp direct link with URL-encoded message
 */
export function buildWhatsAppUrl(message?: string): string {
  const text = message && message.trim().length > 0 
    ? encodeURIComponent(message) 
    : encodeURIComponent(COMPANY_CONFIG.defaultWhatsAppMessage);
  return `https://wa.me/${COMPANY_CONFIG.internationalPhone}?text=${text}`;
}

/**
 * Builds product-specific WhatsApp direct link
 */
export function buildProductWhatsAppUrl(productName: string): string {
  const message = `Halo CV. Nusa Lestari, saya ingin mendapatkan informasi mengenai ${productName}.`;
  return `https://wa.me/${COMPANY_CONFIG.internationalPhone}?text=${encodeURIComponent(message)}`;
}
