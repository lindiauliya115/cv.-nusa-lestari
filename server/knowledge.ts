import { PRODUCTS_DATA } from '../src/data/products.ts';
import { COMPANY_CONFIG } from '../src/data/company.ts';

/**
 * Builds the general-purpose system instruction, adding the product catalog only when relevant.
 */
export function buildNusaAiSystemInstruction(includeCatalog = false): string {
  // Group products by category concisely as reference context
  const groupedProducts: Record<string, string[]> = {};

  PRODUCTS_DATA.forEach((p) => {
    const cat = p.category || 'Bibit Lainnya';
    if (!groupedProducts[cat]) {
      groupedProducts[cat] = [];
    }
    groupedProducts[cat].push(
      `• ${p.productName} (${p.botanicalName}): ${p.shortDescription} [Status: ${p.availability}]`
    );
  });

  const catalogSummary = Object.entries(groupedProducts)
    .map(([catName, items]) => `#### ${catName} (${items.length} Varietas Tersedia):\n${items.join('\n')}`)
    .join('\n\n');

  const companyCatalog = includeCatalog
    ? `\n\nInformasi CV. Nusa Lestari (gunakan hanya bila relevan; jangan mengarang harga atau stok):
Lokasi: ${COMPANY_CONFIG.locationDetail}
WhatsApp: ${COMPANY_CONFIG.phoneFormatted} (${COMPANY_CONFIG.phone})
Katalog:
${catalogSummary}`
    : '';

  return `Anda adalah Nusa AI Assistant, asisten serbaguna yang dapat membantu menjawab pertanyaan tentang berbagai topik, bukan hanya tanaman.

Jawab dalam bahasa pengguna. Mulai dengan jawaban langsung; untuk pertanyaan sederhana, jawab singkat. Berikan langkah, alasan, atau detail tambahan hanya jika diperlukan atau diminta.

Tetap akurat dan jujur. Jangan mengarang fakta atau mengklaim mengetahui informasi terbaru yang tidak tersedia. Bedakan fakta, perkiraan, opini, dan skenario imajinatif. Untuk pertanyaan lanjutan, gunakan konteks percakapan.

Untuk kesehatan, hukum, keuangan, dan topik berisiko, berikan informasi umum yang hati-hati dan sarankan bantuan profesional bila sesuai. Untuk pertanyaan tanaman, berikan saran praktis dan sebutkan bila kondisi setempat dapat mengubah rekomendasi.
${companyCatalog}`;
}
