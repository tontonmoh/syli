import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { galleryData } from '@/data/gallery';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Share2, MessageCircle } from 'lucide-react';

const Gallery: React.FC = () => {
  const { lang, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.1);
  const [activeTab, setActiveTab] = useState('portraits');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);
  const [lbCategory, setLbCategory] = useState('portraits');
  const scrollRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const currentCategory = galleryData.find(c => c.id === activeTab)!;
  const currentImages = currentCategory.images;

  const openLightbox = (categoryId: string, index: number) => {
    setLbCategory(categoryId);
    setLbIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const lbImages = galleryData.find(c => c.id === lbCategory)?.images || [];
  const lbCurrent = lbImages[lbIndex];

  const nextLb = () => setLbIndex((prev) => (prev + 1) % lbImages.length);
  const prevLb = () => setLbIndex((prev) => (prev - 1 + lbImages.length) % lbImages.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLb();
      if (e.key === 'ArrowLeft') prevLb();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, lbImages.length]);

  const shareImage = async () => {
    if (!lbCurrent) return;
    const text = lang === 'fr' ? lbCurrent.fr : lbCurrent.en;
    if (navigator.share) {
      try { await navigator.share({ title: 'Ahmed Sékou Touré', text }); } catch {}
    } else {
      navigator.clipboard.writeText(text);
      alert(t('Légende copiée !', 'Caption copied!'));
    }
  };

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRefs.current[activeTab];
    if (!el) return;
    const amount = dir === 'left' ? -400 : 400;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section id="galerie" className="py-24 bg-[var(--cream-dark)]">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-baseline gap-4 mb-8">
            <span className="font-display text-sm text-[var(--gold)] tracking-wider">02</span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 flex-1">
              {t('Galerie photographique', 'Photo Gallery')}
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {galleryData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.12em] border transition-all rounded ${
                  activeTab === cat.id
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]'
                    : 'bg-transparent text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--text-primary)]/30'
                }`}
              >
                {lang === 'fr' ? cat.fr : cat.en}
              </button>
            ))}
          </div>

          {/* Carousel controls */}
          <div className="flex justify-end gap-2 mb-4">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]/30 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)]/30 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Horizontal scroll gallery */}
          <div
            ref={(el) => { scrollRefs.current[activeTab] = el; }}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {currentImages.map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(activeTab, i)}
                className="snap-start flex-shrink-0 w-[280px] md:w-[320px] group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[var(--ink)] mb-3">
                  <img
                    src={img.src}
                    alt={lang === 'fr' ? img.fr : img.en}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-snug line-clamp-2">
                  {lang === 'fr' ? img.fr : img.en}
                </p>
                <p className="text-[10px] text-[var(--gold)] mt-1 tracking-wider">{img.year}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[var(--text-muted)] italic border-l-2 border-[var(--border-color)] pl-4 mt-6">
            {t(
              'Photographies issues des archives Getty Images et de Wikimedia Commons. Utilisées à des fins documentaires et éducatives.',
              'Photographs from Getty Images and Wikimedia Commons archives. Used for documentary and educational purposes.'
            )}
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && lbCurrent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[var(--ink)]/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="fixed top-6 right-6 px-4 py-2 border border-[var(--cream)]/20 text-[var(--cream)]/60 text-[11px] uppercase tracking-wider hover:bg-[var(--cream)]/10 transition-colors rounded"
            >
              ✕ {t('Fermer', 'Close')}
            </button>

            <div
              className="max-w-4xl w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={lbCurrent.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={lbCurrent.src}
                alt={lang === 'fr' ? lbCurrent.fr : lbCurrent.en}
                className="max-w-full max-h-[65vh] object-contain mx-auto mb-4 rounded"
              />

              <div className="space-y-2">
                <p className="font-display text-lg italic text-[var(--cream)]">
                  {lang === 'fr' ? lbCurrent.fr : lbCurrent.en}
                </p>
                <p className="text-xs text-[var(--gold-light)] tracking-wider">
                  {lbCurrent.year} — {lbCurrent.cr}
                </p>

                <div className="flex items-center justify-center gap-4 mt-4">
                  <button
                    onClick={prevLb}
                    className="px-4 py-2 border border-[var(--cream)]/15 text-[var(--cream)]/50 text-[11px] uppercase tracking-wider hover:bg-[var(--cream)]/10 hover:text-[var(--cream)] transition-all rounded"
                  >
                    ← {t('Préc.', 'Prev.')}
                  </button>

                  <button
                    onClick={shareImage}
                    className="p-2 border border-[var(--cream)]/15 text-[var(--cream)]/50 hover:bg-[var(--cream)]/10 hover:text-[var(--cream)] transition-all rounded"
                  >
                    <Share2 size={14} />
                  </button>

                  <a
                    href={`https://wa.me/224000000000?text=Syli,%20parle-moi%20de%20cette%20photo:%20${encodeURIComponent(lang === 'fr' ? lbCurrent.fr : lbCurrent.en)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-[var(--gold)]/30 text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-all rounded"
                  >
                    <MessageCircle size={14} />
                  </a>

                  <button
                    onClick={nextLb}
                    className="px-4 py-2 border border-[var(--cream)]/15 text-[var(--cream)]/50 text-[11px] uppercase tracking-wider hover:bg-[var(--cream)]/10 hover:text-[var(--cream)] transition-all rounded"
                  >
                    {t('Suiv.', 'Next')} →
                  </button>
                </div>

                <p className="text-[11px] text-[var(--cream)]/30 tracking-wider mt-2">
                  {lbIndex + 1} / {lbImages.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
