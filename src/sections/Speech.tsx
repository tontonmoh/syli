import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { speechData, speechMeta } from '@/data/speech';
import { motion } from 'framer-motion';
import { MessageCircle, Calendar, MapPin, Users } from 'lucide-react';

const Speech: React.FC = () => {
  const { lang, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <section id="speech" className="py-24 bg-[var(--bg-secondary)]">
      <div ref={ref} className="max-w-[900px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-display text-sm text-[var(--gold)] tracking-wider">04</span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-[var(--text-primary)] border-b border-[var(--border-color)] pb-3 flex-1">
              {t('Le Discours du 25 août 1958', 'The Speech of August 25, 1958')}
            </h2>
          </div>

          {/* Meta header */}
          <div className="flex flex-wrap gap-8 items-start mb-10 pb-8 border-b border-[var(--border-color)]">
            <div className="text-center">
              <div className="font-display text-6xl md:text-7xl font-light text-[var(--gold)] leading-none">
                {speechMeta.day}
              </div>
              <div className="font-display text-sm text-[var(--gold-light)] tracking-wider uppercase mt-1">
                {lang === 'fr' ? speechMeta.month.fr : speechMeta.month.en}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl md:text-2xl font-normal text-[var(--text-primary)] mb-3">
                {lang === 'fr' ? 'Allocution devant le Général de Gaulle' : 'Address before General de Gaulle'}
              </h3>
              <div className="flex flex-wrap gap-4 text-xs text-[var(--text-muted)] mb-3">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  {lang === 'fr' ? speechMeta.location.fr : speechMeta.location.en}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {lang === 'fr' ? speechMeta.subtitle.fr : speechMeta.subtitle.en}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={12} />
                  {lang === 'fr' ? speechMeta.tag.fr : speechMeta.tag.en}
                </span>
              </div>
              <a
                href="https://wa.me/224000000000?text=Syli,%20raconte-moi%20le%20discours%20du%2025%20août%201958"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
              >
                <MessageCircle size={12} />
                {t('Demander à Syli d\'analyser ce discours', 'Ask Syli to analyze this speech')}
              </a>
            </div>
          </div>

          {/* Speech body with reveal */}
          <div className="space-y-0">
            {speechData.map((section) => (
              <SpeechSection key={section.id} section={section} />
            ))}
          </div>

          {/* Final closing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-center"
          >
            <p className="font-display text-lg italic text-[var(--gold)] mb-2">
              {t('Vive la Guinée ! Vive la France !', 'Long live Guinea! Long live France!')}
            </p>
            <span className="text-xs text-[var(--text-muted)] tracking-wider">
              {t('Conakry, 25 août 1958', 'Conakry, August 25, 1958')}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SpeechSection: React.FC<{
  section: typeof speechData[0];
}> = ({ section }) => {
  const { lang } = useLanguage();

  return (
    <div className="mb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-4">
          {lang === 'fr' ? section.title.fr : section.title.en}
        </h3>
        <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-4">
          {lang === 'fr' ? section.speaker.fr : section.speaker.en}
        </p>

        {section.highlight && (
          <div className="border-l-2 border-[var(--gold)] pl-6 py-2 mb-6 bg-[var(--gold)]/5 rounded-r-lg">
            <p className="font-display text-base italic text-[var(--text-primary)] leading-relaxed">
              {lang === 'fr' ? section.highlight.fr : section.highlight.en}
            </p>
          </div>
        )}

        <div className="space-y-4">
          {section.content.map((para, pi) => (
            <p key={pi} className="text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              {lang === 'fr' ? para.fr : para.en}
            </p>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Speech;
