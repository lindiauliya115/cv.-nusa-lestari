import React, { useState, useMemo } from 'react';
import { Search, MessageCircle, Eye, ArrowUpRight, CheckCircle2, Sprout } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { PRODUCTS_DATA } from '../data/products';
import { buildProductWhatsAppUrl } from '../data/company';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: ProductCategory[] = [
    'Semua',
    'Bibit Buah Unggul',
    'Bibit Penghijauan dan Peneduh',
    'Bibit Kayu dan Kehutanan',
  ];

  // Pre-calculate count for each category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: PRODUCTS_DATA.length };
    PRODUCTS_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((item) => {
      const matchCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchSearch =
        query === '' ||
        item.productName.toLowerCase().includes(query) ||
        (item.botanicalName && item.botanicalName.toLowerCase().includes(query)) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.characteristics.some((c) => c.toLowerCase().includes(query)) ||
        item.uses.some((u) => u.toLowerCase().includes(query));
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="produk" className="py-16 sm:py-20 lg:py-24 bg-[#FBFBFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F] mb-2 flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5" />
              <span>Katalog Bibit & Tanaman</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#143525] mb-3">
              Koleksi Bibit Tanaman CV. Nusa Lestari
            </h2>
            <p className="text-sm sm:text-base text-[#47574E] leading-relaxed">
              Pilihan lengkap bibit buah unggul produktif, bibit penghijauan dan peneduh lingkungan, serta bibit kayu dan kehutanan hasil budidaya terawat siap tanam di Mojokerto, Jawa Timur.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#526359]">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari bibit, nama ilmiah, atau khasiat..."
              className="w-full pl-10 pr-16 py-2.5 text-xs sm:text-sm bg-white border border-[#1B4332]/15 rounded-xl text-[#143525] placeholder-[#7E8F84] focus:outline-hidden focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs font-medium text-[#7E8F84] hover:text-[#143525]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs with dynamic count and clear visual indicators */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#1B4332] text-white shadow-xs'
                    : 'bg-[#F0F3EE] text-[#425449] hover:bg-[#E4ECE1] hover:text-[#143525]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#E1E7DE] text-[#2D6A4F]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid: Responsive 3 Columns Desktop / 2 Columns Tablet / 1 Column Mobile */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4 bg-[#F5F7F3] rounded-2xl border border-dashed border-[#1B4332]/20">
            <p className="text-base font-medium text-[#143525] mb-2">
              Tidak ada bibit yang cocok dengan pencarian "{searchQuery}"
            </p>
            <p className="text-xs text-[#526359] mb-4">
              Silakan periksa kata kunci pencarian atau pilih kategori tanaman lainnya.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              className="px-4 py-2 text-xs font-semibold text-[#143525] bg-white border border-[#1B4332]/20 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Tampilkan Semua Bibit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => {
              const whatsAppUrl = buildProductWhatsAppUrl(product.productName);

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#1B4332]/10 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#1B4332]/25 transition-all duration-200 flex flex-col group"
                >
                  {/* Product Image Showcase */}
                  <div
                    className="relative aspect-4/3 overflow-hidden bg-slate-100 cursor-pointer"
                    onClick={() => onSelectProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.altText}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />

                    {/* Quick view button overlay on desktop hover */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-xs text-[#143525] text-xs font-medium rounded-lg shadow-sm">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detail</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div>
                      {/* Clean Typography Metadata (Zero-Pill) */}
                      <div className="text-xs text-[#526359] font-medium mb-1.5 flex items-center gap-1.5">
                        <span>{product.category}</span>
                        {product.botanicalName && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="italic">{product.botanicalName}</span>
                          </>
                        )}
                      </div>

                      {/* Product Name */}
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-lg font-bold text-[#143525] group-hover:text-[#2D6A4F] transition-colors cursor-pointer mb-2"
                      >
                        {product.productName}
                      </h3>

                      {/* Specific Short Description */}
                      <p className="text-xs sm:text-sm text-[#47574E] leading-relaxed mb-4 line-clamp-2">
                        {product.shortDescription}
                      </p>

                      {/* Key Attributes: Karakteristik, Kegunaan, Cocok Untuk */}
                      <div className="space-y-2 pt-3 border-t border-[#1B4332]/8 text-xs text-[#38483F]">
                        <div className="flex items-start gap-1.5">
                          <span className="font-semibold text-[#143525] shrink-0">Karakteristik:</span>
                          <span className="line-clamp-1 text-[#47574E]">{product.characteristics[0]}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <span className="font-semibold text-[#143525] shrink-0">Kegunaan:</span>
                          <span className="line-clamp-1 text-[#47574E]">{product.uses[0]}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <span className="font-semibold text-[#143525] shrink-0">Cocok Untuk:</span>
                          <span className="line-clamp-1 text-[#47574E]">{product.targetCustomers[0]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Actions: Lihat Detail & Tanyakan Produk via WhatsApp */}
                    <div className="pt-4 border-t border-[#1B4332]/8 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#1B4332] bg-[#F0F4F1] hover:bg-[#E3ECE5] rounded-xl transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat Detail</span>
                      </button>

                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143525] rounded-xl shadow-xs transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#85E3B3]" />
                        <span>Tanyakan Produk</span>
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Consultation notice */}
        <div className="mt-12 p-4 rounded-xl bg-white border border-[#1B4332]/10 text-center max-w-xl mx-auto text-xs text-[#526359] shadow-2xs">
          <span className="font-semibold text-[#143525]">Katalog CV. Nusa Lestari:</span> Spesifikasi varietas, tinggi bibit, dan ketersediaan stok dapat dikonsultasikan langsung bersama tim kami via WhatsApp resmi.
        </div>

      </div>
    </section>
  );
};
