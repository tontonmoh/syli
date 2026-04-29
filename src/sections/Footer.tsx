import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { MessageCircle, ExternalLink, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  const navLinks = [
    { href: '#bio', fr: 'Biographie', en: 'Biography' },
    { href: '#galerie', fr: 'Galerie', en: 'Gallery' },
    { href: '#quotes', fr: 'Citations', en: 'Quotes' },
    { href: '#speech', fr: 'Discours 1958', en: '1958 Speech' },
    { href: '#lib', fr: 'Bibliothèque', en: 'Library' },
  ];

  const aboutLinks = [
    { fr: 'Le projet', en: 'The project', href: '#' },
    { fr: 'Syli IA', en: 'Syli AI', href: 'https://wa.me/224000000000?text=Bonjour%20Syli' },
    { fr: 'Contribuer', en: 'Contribute', href: '#' },
    { fr: 'Contact', en: 'Contact', href: '#' },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--ink)] border-t border-[var(--gold)]/10 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 pb-12 border-b border-[var(--gold)]/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-xl text-[var(--cream)] mb-4">
              Ahmed Sékou Touré
            </h3>
            <p className="text-sm text-[var(--cream)]/40 leading-relaxed mb-4">
              {t(
                'Plateforme d\'archives numériques dédiée à la préservation et à la diffusion de l\'œuvre et de la pensée du Père de l\'indépendance guinéenne.',
                'Digital archive platform dedicated to preserving and disseminating the work and thought of the Father of Guinean independence.'
              )}
            </p>
            <a
              href="https://wa.me/224000000000?text=Bonjour%20Syli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--gold)]/10 text-[var(--gold)] text-xs rounded-lg hover:bg-[var(--gold)]/20 transition-colors"
            >
              <MessageCircle size={14} />
              Syli IA — {t('Agent conversationnel', 'Chat agent')}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)] mb-4">
              {t('Navigation', 'Navigation')}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-[var(--cream)]/40 hover:text-[var(--gold-light)] transition-colors"
                  >
                    {lang === 'fr' ? link.fr : link.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[var(--gold-light)] mb-4">
              {t('À propos', 'About')}
            </h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-sm text-[var(--cream)]/40 hover:text-[var(--gold-light)] transition-colors inline-flex items-center gap-1"
                  >
                    {lang === 'fr' ? link.fr : link.en}
                    {link.href.startsWith('http') && <ExternalLink size={10} />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--cream)]/20">
            © 2025 Archives Ahmed Sékou Touré
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-[var(--gold)] border border-[var(--gold)]/20 px-2 py-1 rounded uppercase tracking-wider">
              MVP — Version 1.0
            </span>
            <span className="text-[10px] text-[var(--cream)]/20 flex items-center gap-1">
              {t('Fait avec', 'Made with')} <Heart size={10} className="text-red-400" /> {t('en Guinée', 'in Guinea')}
            </span>
          </div>
        </div>

        {/* Legal notice */}
        <p className="text-[10px] text-[var(--cream)]/15 text-center mt-6 leading-relaxed">
          {t(
            'Résumés pédagogiques produits par L\'Atelier Solidaire à des fins éducatives. Le texte intégral est consultable via l\'agent Syli sous réserve des droits applicables. Photographies utilisées à des fins documentaires et éducatives.',
            'Pedagogical summaries produced by L\'Atelier Solidaire for educational purposes. Full text available via Syli agent subject to applicable rights. Photographs used for documentary and educational purposes.'
          )}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
