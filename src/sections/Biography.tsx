import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { timelineData } from '@/data/timeline';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, BookOpen } from 'lucide-react';

const Biography: React.FC = () => {
  const { lang, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.1);
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  return (
    <section id="bio" className="py-24 bg-[var(--bg-secondary)]">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-baseline gap-4 mb-12">
            <span className="font-display text-sm text-[var(--gold)] tracking-wider">01</span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 flex-1">
              {t('Biographie', 'Biography')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Text */}
            <div className="space-y-5">
              <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                {t(
                  'Né le 9 janvier 1922 à Faranah, Ahmed Sékou Touré s\'impose comme figure centrale du mouvement anticolonial ouest-africain. Petit-fils du résistant Almamy Samory Touré, il porte l\'héritage d\'une longue lutte pour la dignité africaine.',
                  'Born on January 9, 1922 in Faranah, Ahmed Sékou Touré established himself as a central figure of the West African anti-colonial movement. Grandson of resistance fighter Almamy Samory Touré, he carried the legacy of a long struggle for African dignity.'
                )}
              </p>
              <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                {t(
                  'Militant syndical de la CGT dès 1945, il fonde le Parti Démocratique de Guinée en 1947 et est élu maire de Conakry en 1952, puis député à l\'Assemblée nationale française en 1956.',
                  'A CGT trade union activist from 1945, he founded the Democratic Party of Guinea in 1947, was elected Mayor of Conakry in 1952, and then deputy to the French National Assembly in 1956.'
                )}
              </p>
              <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                {t(
                  'Le 25 août 1958, il prononce devant le général de Gaulle à Conakry le discours qui changera l\'histoire du continent. Le 28 septembre, la Guinée vote Non — seul territoire d\'Afrique subsaharienne à refuser. L\'indépendance est proclamée le 2 octobre 1958.',
                  'On August 25, 1958, he delivered before General de Gaulle in Conakry the speech that changed the continent\'s history. On September 28, Guinea voted No — the only sub-Saharan African territory to refuse. Independence was proclaimed on October 2, 1958.'
                )}
              </p>
              <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                {t(
                  'Sa pensée, consignée dans les dix tomes de L\'Afrique en Marche, articule indépendance culturelle, socialisme démocratique et panafricanisme en une vision cohérente du devenir du continent.',
                  'His thought, recorded in the ten volumes of L\'Afrique en Marche, articulates cultural independence, democratic socialism and pan-Africanism into a coherent vision of the continent\'s future.'
                )}
              </p>

              <a
                href="https://wa.me/224000000000?text=Syli,%20raconte-moi%20la%20biographie%20de%20Sékou%20Touré"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors mt-4"
              >
                <MessageCircle size={14} />
                {t('Demander à Syli de raconter sa vie', 'Ask Syli to tell his life story')}
              </a>
            </div>

            {/* Timeline */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-6">
                {t('Frise chronologique', 'Timeline')}
              </p>
              <div className="relative space-y-0">
                {timelineData.map((event, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedEvent(i)}
                    className="group relative grid grid-cols-[80px_1fr] gap-4 py-4 border-b border-[var(--border-color)] cursor-pointer hover:bg-[var(--bg-primary)]/50 transition-colors px-2 -mx-2 rounded"
                  >
                    <span className="font-display text-base font-semibold text-[var(--gold)] pt-0.5">
                      {event.year}
                    </span>
                    <div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed group-hover:text-[var(--text-primary)] transition-colors">
                        {lang === 'fr' ? event.fr : event.en}
                      </p>
                      {event.context && (
                        <p className="text-[11px] text-[var(--text-muted)] mt-1 line-clamp-1">
                          {lang === 'fr' ? event.context.fr : event.context.en}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Timeline detail modal */}
      <AnimatePresence>
        {selectedEvent !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--ink)]/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl max-w-lg w-full p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-2xl font-semibold text-[var(--gold)]">
                  {timelineData[selectedEvent].year}
                </span>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="text-base text-[var(--text-primary)] mb-3">
                {lang === 'fr' ? timelineData[selectedEvent].fr : timelineData[selectedEvent].en}
              </h3>

              {timelineData[selectedEvent].context && (
                <div className="mb-4 p-3 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]">
                  <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    {t('Contexte mondial', 'World context')}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'fr'
                      ? timelineData[selectedEvent].context!.fr
                      : timelineData[selectedEvent].context!.en}
                  </p>
                </div>
              )}

              {timelineData[selectedEvent].quote && (
                <div className="mb-4 border-l-2 border-[var(--gold)] pl-4">
                  <p className="font-display text-sm italic text-[var(--text-primary)]">
                    "{timelineData[selectedEvent].quote}"
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                {timelineData[selectedEvent].tomeLink && (
                  <a
                    href="#lib"
                    onClick={() => setSelectedEvent(null)}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
                  >
                    <BookOpen size={12} />
                    {t('Voir le tome correspondant', 'See related volume')}
                  </a>
                )}
                <a
                  href={`https://wa.me/224000000000?text=Syli,%20explique-moi%20l'année%20${timelineData[selectedEvent].year}%20de%20Sékou%20Touré`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
                >
                  <MessageCircle size={12} />
                  {t('Demander à Syli', 'Ask Syli')}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Biography;
