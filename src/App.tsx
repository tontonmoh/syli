import { useDarkMode } from '@/hooks/useDarkMode';
import { LanguageProvider } from '@/hooks/useLanguage';
import Navigation from '@/components/Navigation';
import SyliWidget from '@/components/SyliWidget';
import Hero from '@/sections/Hero';
import Biography from '@/sections/Biography';
import Gallery from '@/sections/Gallery';
import Quotes from '@/sections/Quotes';
import Speech from '@/sections/Speech';
import Library from '@/sections/Library';
import Footer from '@/sections/Footer';

function App() {
  const { toggle, isDark } = useDarkMode();

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <Navigation isDark={isDark} toggleDark={toggle} />
        <Hero />
        <Biography />
        <Gallery />
        <Quotes />
        <Speech />
        <Library />
        <Footer />
        <SyliWidget />
      </div>
    </LanguageProvider>
  );
}

export default App;
