import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { tomesData } from '@/data/tomes';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Lightbulb, Quote, Clock, GraduationCap, HelpCircle, CheckCircle, MessageCircle, Search } from 'lucide-react';

const Library: React.FC = () => {
  const { lang, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.1);
  const [selectedTome, setSelectedTome] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'coming' | 'digitizing'>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [quizRevealed, setQuizRevealed] = useState<Record<string, boolean>>({});

  const tome = selectedTome ? tomesData.find(t => t.id === selectedTome) : null;

  let filteredTomes = tomesData;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filteredTomes = filteredTomes.filter(t =>
      t.title.fr.toLowerCase().includes(q) ||
      t.title.en.toLowerCase().includes(q) ||
      t.theme.fr.toLowerCase().includes(q) ||
      t.theme.en.toLowerCase().includes(q) ||
      t.summary.fr.toLowerCase().includes(q) ||
      t.summary.en.toLowerCase().includes(q)
    );
  }
  if (filterStatus !== 'all') {
    filteredTomes = filteredTomes.filter(t => t.status === filterStatus);
  }

  const statusFilters = [
    { id: 'all' as const, fr: 'Tous', en: 'All' },
    { id: 'available' as const, fr: 'Disponibles', en: 'Available' },
    { id: 'coming' as const, fr: 'Prochainement', en: 'Coming soon' },
    { id: 'digitizing' as const, fr: 'Numérisation', en: 'Digitizing' },
  ];

  const handleQuizAnswer = (tomeId: string, questionIndex: number, answer: number) => {
    setQuizAnswers(prev => ({ ...prev, [`${tomeId}-${questionIndex}`]: answer }));
    setQuizRevealed(prev => ({ ...prev, [`${tomeId}-${questionIndex}`]: true }));
  };

  return (
    <section id="lib" className="py-24 bg-[var(--ink)]">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-baseline gap-4 mb-8">
            <span className="font-display text-sm text-[var(--gold-light)] tracking-wider">05</span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[var(--cream)] border-b border-[var(--gold)]/20 pb-3 flex-1">
              {t('Bibliothèque', 'Library')}
            </h2>
          </div>

          <p className="text-sm text-[var(--cream)]/50 mb-8 max-w-2xl">
            {t(
              'Les résumés pédagogiques des dix tomes de L\'Afrique en Marche. Œuvres dérivées transformées produites à des fins éducatives par L\'Atelier Solidaire. Le texte intégral est consultable via l\'agent Syli sous réserve des droits applicables.',
              'Pedagogical summaries of the ten volumes of L\'Afrique en Marche. Transformative derivative works produced for educational purposes by L\'Atelier Solidaire. Full text available via Syli agent subject to applicable rights.'
            )}
          </p>

          {/* Search & filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--cream)]/30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Rechercher un thème, une date, un mot...', 'Search a theme, date, word...')}
                className="w-full pl-10 pr-4 py-2.5 bg-[var(--cream)]/5 border border-[var(--gold)]/20 rounded-lg text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/30 focus:outline-none focus:border-[var(--gold)]/50"
              />
            </div>
            <div className="flex gap-2">
              {statusFilters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterStatus(f.id)}
                  className={`px-3 py-2 text-[11px] uppercase tracking-wider border rounded-lg transition-all ${
                    filterStatus === f.id
                      ? 'bg-[var(--gold)] text-[var(--ink)] border-[var(--gold)]'
                      : 'text-[var(--cream)]/50 border-[var(--gold)]/20 hover:border-[var(--gold)]/40'
                  }`}
                >
                  {lang === 'fr' ? f.fr : f.en}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTomes.map((tome, i) => (
              <motion.div
                key={tome.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                onClick={() => setSelectedTome(tome.id)}
                className="group cursor-pointer bg-[var(--cream)]/5 border border-[var(--gold)]/15 rounded-xl p-5 hover:bg-[var(--cream)]/10 hover:border-[var(--gold)]/40 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-1 h-10 rounded-full" style={{ backgroundColor: tome.color }} />
                  <div>
                    <p className="text-xs text-[var(--gold-light)] tracking-wider mb-0.5">
                      {t('Tome', 'Volume')} {tome.number} — {tome.year}
                    </p>
                    <h3 className="font-display text-base text-[var(--cream)] leading-tight">
                      {lang === 'fr' ? tome.title.fr : tome.title.en}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[var(--cream)]/40 mb-3 line-clamp-2">
                  {lang === 'fr' ? tome.theme.fr : tome.theme.en}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded border ${
                    tome.status === 'available'
                      ? 'text-emerald-400 border-emerald-400/30'
                      : tome.status === 'coming'
                      ? 'text-[var(--cream)]/40 border-[var(--cream)]/15'
                      : 'text-amber-400 border-amber-400/30'
                  }`}>
                    {lang === 'fr' ? tome.statusLabel.fr : tome.statusLabel.en}
                  </span>
                  <span className="text-[10px] text-[var(--cream)]/30 flex items-center gap-1">
                    <Clock size={10} />
                    {tome.readingTime}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredTomes.length === 0 && (
            <div className="text-center py-12 text-[var(--cream)]/40 text-sm">
              {t('Aucun tome ne correspond à votre recherche.', 'No volume matches your search.')}
            </div>
          )}
        </motion.div>
      </div>

      {/* Tome detail modal */}
      <AnimatePresence>
        {tome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--ink)]/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedTome(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 border-b border-[var(--border-color)]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-12 rounded-full" style={{ backgroundColor: tome.color }} />
                    <div>
                      <p className="text-xs text-[var(--gold)] tracking-wider mb-1">
                        {t('Tome', 'Volume')} {tome.number} — {tome.year}
                      </p>
                      <h3 className="font-display text-xl text-[var(--text-primary)]">
                        {lang === 'fr' ? tome.title.fr : tome.title.en}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedTome(null)}
                    className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <BookOpen size={12} />
                    {lang === 'fr' ? tome.theme.fr : tome.theme.en}
                  </span>
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <GraduationCap size={12} />
                    {lang === 'fr' ? tome.readingLevel.fr : tome.readingLevel.en}
                  </span>
                  <span className="flex items-center gap-1 text-[var(--text-muted)]">
                    <Clock size={12} />
                    {tome.readingTime} {t('de lecture', 'reading')}
                  </span>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                    tome.status === 'available'
                      ? 'text-emerald-500 border-emerald-500/30'
                      : tome.status === 'coming'
                      ? 'text-[var(--text-muted)] border-[var(--border-color)]'
                      : 'text-amber-500 border-amber-500/30'
                  }`}>
                    {lang === 'fr' ? tome.statusLabel.fr : tome.statusLabel.en}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Summary */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[var(--gold)] mb-2 flex items-center gap-2">
                    <BookOpen size={14} />
                    {t('Résumé pédagogique', 'Pedagogical summary')}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'fr' ? tome.summary.fr : tome.summary.en}
                  </p>
                </div>

                {/* Key Ideas */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[var(--gold)] mb-2 flex items-center gap-2">
                    <Lightbulb size={14} />
                    {t('3 Idées fortes', '3 Key Ideas')}
                  </h4>
                  <ul className="space-y-2">
                    {(lang === 'fr' ? tome.keyIdeas.fr : tome.keyIdeas.en).map((idea, i) => (
                      <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                        <span className="text-[var(--gold)] mt-0.5">▸</span>
                        {idea}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Quotes */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[var(--gold)] mb-2 flex items-center gap-2">
                    <Quote size={14} />
                    {t('Citations clés', 'Key Quotes')}
                  </h4>
                  {tome.keyQuotes.map((q, i) => (
                    <div key={i} className="border-l-2 border-[var(--gold)] pl-4 py-1 mb-2">
                      <p className="font-display text-sm italic text-[var(--text-primary)]">
                        "{lang === 'fr' ? q.fr : q.en}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Why it matters */}
                <div className="bg-[var(--gold)]/5 border border-[var(--gold)]/15 rounded-lg p-4">
                  <h4 className="text-xs uppercase tracking-wider text-[var(--gold)] mb-2">
                    {t('Pourquoi ça matter aujourd\'hui ?', 'Why does it matter today?')}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'fr' ? tome.whyMatters.fr : tome.whyMatters.en}
                  </p>
                </div>

                {/* Quiz */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[var(--gold)] mb-3 flex items-center gap-2">
                    <HelpCircle size={14} />
                    {t('Quiz rapide', 'Quick quiz')}
                  </h4>
                  <div className="space-y-4">
                    {tome.quiz.map((q, qi) => {
                      const key = `${tome.id}-${qi}`;
                      const revealed = quizRevealed[key];
                      const answer = quizAnswers[key];
                      return (
                        <div key={qi} className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-4">
                          <p className="text-sm text-[var(--text-primary)] mb-3">
                            {qi + 1}. {lang === 'fr' ? q.question.fr : q.question.en}
                          </p>
                          <div className="space-y-2">
                            {(lang === 'fr' ? q.options.fr : q.options.en).map((opt, oi) => {
                              const isCorrect = oi === q.correct;
                              const isSelected = answer === oi;
                              let btnClass = 'w-full text-left px-3 py-2 text-sm rounded border transition-all ';
                              if (revealed) {
                                if (isCorrect) btnClass += 'bg-emerald-500/10 border-emerald-500/40 text-emerald-600';
                                else if (isSelected) btnClass += 'bg-red-500/10 border-red-500/40 text-red-600';
                                else btnClass += 'border-[var(--border-color)] text-[var(--text-muted)]';
                              } else {
                                btnClass += 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--gold)]/40 hover:bg-[var(--gold)]/5';
                              }
                              return (
                                <button
                                  key={oi}
                                  onClick={() => handleQuizAnswer(tome.id, qi, oi)}
                                  disabled={revealed}
                                  className={btnClass}
                                >
                                  <span className="flex items-center gap-2">
                                    {revealed && isCorrect && <CheckCircle size={14} />}
                                    {opt}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Syli link */}
                <a
                  href={`https://wa.me/224000000000?text=Syli,%20discute%20du%20${encodeURIComponent(tome.title.fr)}%20avec%20moi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[var(--gold)]/10 text-[var(--gold)] text-sm font-medium hover:bg-[var(--gold)]/20 transition-colors"
                >
                  <MessageCircle size={16} />
                  {t('Discuter de ce tome avec Syli', 'Discuss this volume with Syli')}
                </a>

                {/* Legal notice */}
                <p className="text-[10px] text-[var(--text-muted)] text-center leading-relaxed">
                  {t(
                    'Résumé pédagogique produit par L\'Atelier Solidaire à des fins éducatives. Œuvre dérivée transformative ne reproduisant pas le texte intégral.',
                    'Pedagogical summary produced by L\'Atelier Solidaire for educational purposes. Transformative derivative work not reproducing the full text.'
                  )}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Library;
