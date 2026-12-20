import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { DOCUMENTATION_DATA } from '../data/documentation';
import { DocumentationItem } from '../types';

interface MasonryTileProps {
  item: DocumentationItem;
  index: number;
  columnPosition: number;
  onOpen: (index: number) => void;
}

const MasonryTile: React.FC<MasonryTileProps> = ({
  item,
  index,
  columnPosition,
  onOpen,
}) => {
  const tileRef = useRef<HTMLButtonElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const el = tileRef.current;
    if (!el || isVisible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  const staggerClasses = ['delay-0', 'delay-75', 'delay-150'];
  const delayClass = staggerClasses[columnPosition % staggerClasses.length];

  return (
    <button
      ref={tileRef}
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Perbesar foto: ${item.alt}`}
      className={`group relative block w-full overflow-hidden rounded-[18px] bg-[#E5EEE9] border border-[#174B35]/10 shadow-xs hover:shadow-lg transition-[opacity,transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${delayClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B35] cursor-zoom-in motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <div className={`w-full overflow-hidden bg-[#E5EEE9] ${item.aspectClass}`}>
        <img
          src={item.image}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </button>
  );
};

export const DocumentationGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [columnCount, setColumnCount] = useState<1 | 2 | 3>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) {
        setColumnCount(3);
      } else if (window.innerWidth >= 768) {
        setColumnCount(2);
      } else {
        setColumnCount(1);
      }
    };

    window.addEventListener('resize', updateColumns, { passive: true });
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const totalPhotos = DOCUMENTATION_DATA.length;

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos
    );
  }, [totalPhotos]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % totalPhotos
    );
  }, [totalPhotos]);

  // Keyboard navigation & body scroll lock while Lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  // Touch swipe handlers for mobile Lightbox navigation
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Curated balanced masonry column distributions preserving visual rhythm & natural ratios
  const columnGroups: number[][] =
    columnCount === 3
      ? [
          [0, 5],
          [1, 3],
          [2, 4],
        ]
      : columnCount === 2
      ? [
          [0, 2, 4],
          [1, 3, 5],
        ]
      : [[0, 1, 2, 3, 4, 5]];

  const activePhoto = activeIndex !== null ? DOCUMENTATION_DATA[activeIndex] : null;

  return (
    <section
      id="dokumentasi"
      className="py-20 sm:py-24 lg:py-28 bg-[#E5EEE9]/40 border-y border-[#174B35]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#174B35]/80 mb-3">
            DOKUMENTASI KEGIATAN
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#174B35] leading-[1.15] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Galeri Kegiatan Kami
          </h2>
          <p className="text-sm sm:text-base text-[#183D2D]/80 leading-relaxed">
            Berbagai momen kegiatan, kolaborasi, dan kepedulian terhadap lingkungan melalui aksi nyata di lapangan.
          </p>
        </div>

        {/* Modern Editorial Masonry Gallery */}
        <div
          className={`grid gap-5 items-start ${
            columnCount === 3
              ? 'grid-cols-3'
              : columnCount === 2
              ? 'grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {columnGroups.map((photoIndices, colIdx) => (
            <div key={`col-${columnCount}-${colIdx}`} className="flex flex-col gap-5">
              {photoIndices.map((photoIndex) => {
                const item = DOCUMENTATION_DATA[photoIndex];
                if (!item) return null;
                return (
                  <MasonryTile
                    key={item.id}
                    item={item}
                    index={photoIndex}
                    columnPosition={colIdx}
                    onOpen={setActiveIndex}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1E16]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fadeIn motion-reduce:animate-none"
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan penuh foto dokumentasi"
          onClick={handleClose}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top-right Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup galeri"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous Photo Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Foto sebelumnya"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Full Uncropped Photo */}
          <div
            className="relative flex items-center justify-center max-w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="max-h-[84vh] max-w-[88vw] sm:max-w-[82vw] w-auto h-auto object-contain rounded-2xl shadow-2xl select-none"
            />
          </div>

          {/* Next Photo Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Foto berikutnya"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Minimal Tabular Photo Counter */}
          <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 text-xs font-medium text-white/85 tabular-nums tracking-wider select-none">
            {activeIndex + 1} / {totalPhotos}
          </div>
        </div>
      )}
    </section>
  );
};
