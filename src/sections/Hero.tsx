import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { ArrowDown, Share2, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const { lang, t } = useLanguage();

  const scrollToBio = () => {
    document.getElementById('bio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const shareQuote = async () => {
    const text = lang === 'fr'
      ? '"Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage." — Ahmed Sékou Touré'
      : '"We prefer poverty in freedom to riches in slavery." — Ahmed Sékou Touré';
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Ahmed Sékou Touré', text });
      } catch {
        // user cancelled
      }
    } else {
      navigator.clipboard.writeText(text);
      alert(lang === 'fr' ? 'Citation copiée !' : 'Quote copied!');
    }
  };

  return (
    <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
      {/* Left panel */}
      <div className="relative bg-[var(--ink)] flex flex-col justify-center px-8 md:px-16 lg:px-20 py-32 lg:py-0">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 60px, var(--gold) 60px, var(--gold) 61px)`
        }} />
        
        <div className="relative z-10 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-[var(--gold-light)] mb-6"
          >
            {t('Archives Numériques — République de Guinée', 'Digital Archives — Republic of Guinea')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-[var(--cream)] leading-[1.02] mb-4"
          >
            Ahmed<br />
            <em className="text-[var(--gold-light)] not-italic" style={{ fontStyle: 'italic' }}>Sékou</em><br />
            Touré
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-sm text-[var(--gold-light)] tracking-[0.18em] mb-8"
          >
            1922 — 1984
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-9 h-[1px] bg-[var(--gold)] mb-8 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-sm text-[var(--cream)]/60 leading-relaxed max-w-sm mb-10"
          >
            {t(
              "Père de l'indépendance guinéenne, penseur panafricain, premier président de la République de Guinée. Cette plateforme préserve et diffuse son œuvre, ses discours et sa pensée politique.",
              'Father of Guinean independence, pan-African thinker, first President of the Republic of Guinea. This platform preserves and disseminates his works, speeches and political thought.'
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="border-l-2 border-[var(--gold)] pl-6 mb-12"
          >
            <p className="font-display text-lg md:text-xl italic text-[var(--cream)]/85 leading-relaxed mb-2">
              {t(
                '« Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage. »',
                '"We prefer poverty in freedom to riches in slavery."'
              )}
            </p>
            <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--gold-light)]">
              {t('Conakry, 25 août 1958', 'Conakry, August 25, 1958')}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={scrollToBio}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--gold)] text-[var(--ink)] text-xs uppercase tracking-[0.12em] font-medium rounded hover:bg-[var(--gold-light)] transition-colors"
            >
              {t('Explorer les archives', 'Explore the archives')}
              <ArrowDown size={14} />
            </button>

            <button
              onClick={shareQuote}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--cream)]/20 text-[var(--cream)]/60 text-xs uppercase tracking-[0.12em] rounded hover:border-[var(--gold)]/40 hover:text-[var(--gold-light)] transition-colors"
            >
              <Share2 size={14} />
              {t('Partager', 'Share')}
            </button>

            <a
              href="https://wa.me/224000000000?text=Bonjour%20Syli,%20parle-moi%20de%20Sékou%20Touré"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--gold)]/30 text-[var(--gold)] text-xs uppercase tracking-[0.12em] rounded hover:bg-[var(--gold)]/10 transition-colors"
            >
              <MessageCircle size={14} />
              Syli
            </a>
          </motion.div>
        </div>
      </div>

      {/* Right panel - Image */}
      <div className="relative hidden lg:block overflow-hidden">
        <img
          src="photos/p_poing.jpg"
          alt={lang === 'fr' ? 'Ahmed Sékou Touré — poing levé' : 'Ahmed Sékou Touré — raised fist'}
          className="absolute inset-0 w-full h-full object-cover object-top grayscale-[15%] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)]/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/50 via-transparent to-transparent" />
        <span className="absolute bottom-4 right-4 text-[10px] text-[var(--cream)]/30 uppercase tracking-wider">
          © Getty Images
        </span>
      </div>
    </section>
  );
};

export default Hero;
