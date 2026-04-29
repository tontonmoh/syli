import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { MessageCircle, X, ChevronRight, Bot } from 'lucide-react';

const quickQuestions = [
  {
    fr: 'Qui était Almamy Samory ?',
    en: 'Who was Almamy Samory?',
    q: 'Qui était Almamy Samory ?'
  },
  {
    fr: 'Résume-moi le discours du 25 août',
    en: 'Summarize the August 25 speech',
    q: 'Résume-moi le discours du 25 août 1958'
  },
  {
    fr: "Qu'est-ce que l'Afrique en Marche ?",
    en: 'What is L\'Afrique en Marche?',
    q: "Qu'est-ce que l'Afrique en Marche ?"
  },
  {
    fr: 'Compare un tome avec l\'actualité de 2026',
    en: 'Compare a volume with 2026 news',
    q: 'Compare le Tome I avec l\'actualité de 2026'
  }
];

const SyliWidget: React.FC = () => {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);

  const handleQuestion = (q: string) => {
    const text = encodeURIComponent(q);
    window.open(`https://wa.me/224000000000?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[var(--gold)] text-[var(--bg-primary)] shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center"
        aria-label="Open Syli chat"
      >
        {open ? <X size={22} /> : <Bot size={22} />}
      </button>

      {/* Widget panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[320px] bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[var(--gold)] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--bg-primary)] flex items-center justify-center">
              <Bot size={20} className="text-[var(--gold)]" />
            </div>
            <div>
              <p className="font-display font-semibold text-[var(--bg-primary)] text-sm">Syli</p>
              <p className="text-[10px] text-[var(--bg-primary)]/70 uppercase tracking-wider">
                {lang === 'fr' ? 'Agent IA · Archives AST' : 'AI Agent · AST Archives'}
              </p>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {lang === 'fr'
                ? 'Salut, je suis Syli. Pose-moi une question sur Sékou Touré, ses discours, ou ses écrits.'
                : "Hi, I'm Syli. Ask me anything about Sékou Touré, his speeches, or his writings."}
            </p>

            <div className="space-y-2">
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleQuestion(q.q)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--gold)]/40 hover:bg-[var(--gold)]/5 transition-all text-left group"
                >
                  <span className="text-xs text-[var(--text-primary)]">
                    {lang === 'fr' ? q.fr : q.en}
                  </span>
                  <ChevronRight size={14} className="text-[var(--text-muted)] group-hover:text-[var(--gold)] transition-colors" />
                </button>
              ))}
            </div>

            <a
              href="https://wa.me/224000000000?text=Bonjour%20Syli"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[var(--gold)]/10 text-[var(--gold)] text-xs font-medium hover:bg-[var(--gold)]/20 transition-colors"
            >
              <MessageCircle size={14} />
              {lang === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default SyliWidget;
