import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Sun, Moon, MessageCircle, Menu, X } from 'lucide-react';

interface NavigationProps {
  isDark: boolean;
  toggleDark: () => void;
}

const navLinks = [
  { href: '#bio', fr: 'Biographie', en: 'Biography' },
  { href: '#galerie', fr: 'Galerie', en: 'Gallery' },
  { href: '#quotes', fr: 'Citations', en: 'Quotes' },
  { href: '#speech', fr: 'Discours 1958', en: '1958 Speech' },
  { href: '#lib', fr: 'Bibliothèque', en: 'Library' },
];

const Navigation: React.FC<NavigationProps> = ({ isDark, toggleDark }) => {
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-nav)]/95 backdrop-blur-md shadow-sm border-b border-[var(--border-color)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-display text-lg font-semibold text-[var(--text-primary)] tracking-tight">
          Ahmed Sékou Touré
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors duration-200"
            >
              {lang === 'fr' ? link.fr : link.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Syli quick link */}
          <a
            href="https://wa.me/224000000000?text=Bonjour%20Syli,%20j'ai%20une%20question%20sur%20Sékou%20Touré"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors px-3 py-1.5 rounded-full border border-[var(--gold)]/20 hover:border-[var(--gold)]/40"
          >
            <MessageCircle size={14} />
            <span className="font-medium">Syli</span>
          </a>

          {/* Lang switch */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLang('fr')}
              className={`px-2 py-1 text-[11px] uppercase tracking-wider rounded transition-all ${
                lang === 'fr'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 text-[11px] uppercase tracking-wider rounded transition-all ${
                lang === 'en'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-all"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-[var(--text-primary)]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--bg-nav)]/98 backdrop-blur-lg border-t border-[var(--border-color)] px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left text-sm uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--gold)] py-2"
            >
              {lang === 'fr' ? link.fr : link.en}
            </button>
          ))}
          <a
            href="https://wa.me/224000000000?text=Bonjour%20Syli,%20j'ai%20une%20question%20sur%20Sékou%20Touré"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[var(--gold)] py-2"
          >
            <MessageCircle size={16} />
            Syli IA
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
