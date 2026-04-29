import React, { useState, useRef } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { quotesData, quoteThemes } from '@/data/quotes';
import { motion } from 'framer-motion';
import { Share2, Download, MessageCircle } from 'lucide-react';

const Quotes: React.FC = () => {
  const { lang, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.1);
  const [activeFilter, setActiveFilter] = useState('all');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generating, setGenerating] = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? quotesData
    : quotesData.filter(q => q.theme === activeFilter);

  const generateCard = (quote: typeof quotesData[0]) => {
    setGenerating(quote.id);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1080;
    const h = 1080;
    canvas.width = w;
    canvas.height = h;

    // Background
    ctx.fillStyle = '#160F00';
    ctx.fillRect(0, 0, w, h);

    // Gold accent line
    ctx.fillStyle = '#8B6914';
    ctx.fillRect(80, 80, 4, h - 160);

    // Quote mark
    ctx.font = 'italic 300 140px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = 'rgba(139, 105, 20, 0.15)';
    ctx.fillText('"', 120, 220);

    // Quote text
    const text = lang === 'fr' ? quote.fr : quote.en;
    ctx.font = 'italic 300 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#FAF7EF';
    ctx.textAlign = 'left';

    const maxWidth = w - 280;
    const lineHeight = 58;
    const words = text.split(' ');
    let line = '';
    let y = 340;

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line, 140, y);
        line = words[i] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 140, y);

    // Source
    y += 70;
    ctx.font = '300 24px "Libre Baskerville", Georgia, serif';
    ctx.fillStyle = '#C4973A';
    ctx.fillText('— ' + quote.source, 140, y);

    // Footer
    ctx.font = '300 20px "Libre Baskerville", Georgia, serif';
    ctx.fillStyle = 'rgba(250, 247, 239, 0.3)';
    ctx.fillText('Ahmed Sékou Touré — Archives Numériques', 140, h - 100);

    // Download
    const link = document.createElement('a');
    link.download = `citation-sekou-toure-${quote.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setTimeout(() => setGenerating(null), 500);
  };

  return (
    <section id="quotes" className="py-24 bg-[var(--bg-primary)]">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-baseline gap-4 mb-8">
            <span className="font-display text-sm text-[var(--gold)] tracking-wider">03</span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 flex-1">
              {t('Citations', 'Quotes')}
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {quoteThemes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setActiveFilter(theme.id)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.12em] border transition-all rounded ${
                  activeFilter === theme.id
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-[var(--text-primary)]'
                    : 'bg-transparent text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--text-primary)]/30'
                }`}
              >
                {lang === 'fr' ? theme.fr : theme.en}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((quote, i) => (
              <motion.div
                key={quote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 rounded-lg hover:border-[var(--gold)]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-display text-5xl text-[var(--gold-pale)] leading-none block mb-2">
                  &ldquo;
                </span>
                <p className="font-display text-base italic text-[var(--text-primary)] leading-relaxed mb-5">
                  {lang === 'fr' ? quote.fr : quote.en}
                </p>

                <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--gold)]">
                    {quote.source}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] border border-[var(--border-color)] px-2 py-0.5 rounded">
                    {lang === 'fr' ? quote.themeFr : quote.themeEn}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => generateCard(quote)}
                    disabled={generating === quote.id}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-[var(--gold)] border border-[var(--gold)]/20 rounded hover:bg-[var(--gold)]/10 transition-colors"
                  >
                    <Download size={12} />
                    {generating === quote.id ? '...' : t('Image', 'Image')}
                  </button>
                  <button
                    onClick={async () => {
                      const text = lang === 'fr' ? quote.fr : quote.en;
                      if (navigator.share) {
                        try { await navigator.share({ text }); } catch {}
                      } else {
                        navigator.clipboard.writeText(text + ' — ' + quote.source);
                        alert(t('Citation copiée !', 'Quote copied!'));
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-[var(--text-muted)] border border-[var(--border-color)] rounded hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Share2 size={12} />
                    {t('Partager', 'Share')}
                  </button>
                  <a
                    href={`https://wa.me/224000000000?text=${encodeURIComponent('Syli, explique-moi cette citation: "' + (lang === 'fr' ? quote.fr : quote.en) + '"')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-[var(--gold)] border border-[var(--gold)]/20 rounded hover:bg-[var(--gold)]/10 transition-colors"
                  >
                    <MessageCircle size={12} />
                    Syli
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <canvas ref={canvasRef} className="hidden" />
        </motion.div>
      </div>
    </section>
  );
};

export default Quotes;
