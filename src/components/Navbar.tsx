import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/company';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Profil', href: '#profil', id: 'profil' },
    { name: 'Produk', href: '#produk', id: 'produk' },
    { name: 'Dokumentasi', href: '#dokumentasi', id: 'dokumentasi' },
    { name: 'Kontak', href: '#kontak', id: 'kontak' },
    { name: 'Lokasi', href: '#lokasi', id: 'lokasi' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FBFBFA]/95 backdrop-blur-md border-b border-[#1B4332]/10 shadow-sm py-3.5'
          : 'bg-[#FBFBFA]/85 backdrop-blur-xs border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Strictly compliant 3-Zone Top Bar Contract */}
        <div className="flex items-center justify-between">
          
          {/* Zone 1: Official logo + brand wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 sm:gap-2.5 text-[#1B4332] group shrink-0"
          >
            <img
              src="/assets/logo-nusa-lestari.png"
              alt="Logo CV. Nusa Lestari"
              className="h-9 sm:h-10 w-auto object-contain bg-transparent border-0 shadow-none transition-transform group-hover:scale-105 shrink-0"
            />
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#143525] whitespace-nowrap">
              {COMPANY_CONFIG.name}
            </span>
          </a>

          {/* Zone 2: 4-6 clean text navigation links with subtle underline/active state */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#38483F]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#143525] font-semibold'
                      : 'hover:text-[#143525]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2D6A4F] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#1B4332] hover:bg-[#1B4332]/5 transition-colors"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FBFBFA] border-b border-[#1B4332]/10 px-4 pt-3 pb-5 space-y-2 animate-fadeIn shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#1B4332]/10 font-semibold text-[#143525]'
                      : 'text-[#38483F] hover:bg-[#1B4332]/5 hover:text-[#143525]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
