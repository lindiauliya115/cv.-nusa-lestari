/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PrototypeBanner } from './components/PrototypeBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DocumentationGallery } from './components/DocumentationGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FloatingNusaAi } from './components/FloatingNusaAi';
import { NusaAiChatModal } from './components/NusaAiChatModal';
import { Product } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isNusaAiOpen, setIsNusaAiOpen] = useState(false);
  const [nusaAiInitialPrompt, setNusaAiInitialPrompt] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'profil', 'produk', 'dokumentasi', 'lokasi', 'kontak'];
      const scrollPosition = window.scrollY + 140;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenNusaAi = (prompt?: string) => {
    setNusaAiInitialPrompt(prompt);
    setIsNusaAiOpen(true);
  };

  const handleCloseNusaAi = () => {
    setIsNusaAiOpen(false);
    setNusaAiInitialPrompt(undefined);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#17231B] flex flex-col selection:bg-[#2D6A4F]/20 selection:text-[#143525]">
      {/* Top Prototype Context Banner */}
      <PrototypeBanner />

      {/* Main Sticky Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section with visual highlights */}
        <Hero />

        {/* 2. Profil Usaha / Tentang Kami */}
        <AboutSection />

        {/* 3. Katalog Produk with dynamic WhatsApp links */}
        <ProductCatalog onSelectProduct={(prod) => setSelectedProduct(prod)} />

        {/* 4. Dokumentasi Kegiatan & Pembibitan */}
        <DocumentationGallery />

        {/* 5. Kontak & Form Konsultasi WhatsApp */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAskNusaAi={(productName) =>
          handleOpenNusaAi(`Bagaimana tips perawatan, kebutuhan tanah, dan keunggulan dari ${productName}?`)
        }
      />

      {/* Floating Action Nusa AI Launcher */}
      <FloatingWhatsApp>
        <FloatingNusaAi onOpenChat={() => handleOpenNusaAi()} />
      </FloatingWhatsApp>

      {/* Nusa AI Assistant Interactive Chat Modal */}
      <NusaAiChatModal
        isOpen={isNusaAiOpen}
        onClose={handleCloseNusaAi}
        initialPrompt={nusaAiInitialPrompt}
      />
    </div>
  );
}
