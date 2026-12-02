import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const elem = document.querySelector(id);
    if (!elem) return;

    e.preventDefault();
    const offsetTop = elem.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({
      top: offsetTop,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="relative overflow-hidden isolate h-[100dvh] max-h-[100dvh] flex flex-col justify-between bg-[#080b12]">
      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-title { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .hero-tags { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards; opacity: 0; }
        .hero-desc { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards; opacity: 0; }
        .hero-metrics { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards; opacity: 0; }
        .hero-cta { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.4s forwards; opacity: 0; }
        .hero-scroll { animation: heroFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.5s forwards; opacity: 0; }
        @media (prefers-reduced-motion: reduce) {
          .hero-title, .hero-tags, .hero-desc, .hero-metrics, .hero-cta, .hero-scroll {
            animation: none; opacity: 1;
          }
        }
      `}</style>

      <div className="flex lg:hidden flex-col h-full w-full relative z-20" style={{ isolation: 'isolate', zIndex: 10 }}>
        <div className="h-[50dvh] flex flex-col justify-end items-center px-4 pb-2 sm:pb-3 text-center">
          <h1 className="hero-title text-[26px] sm:text-3xl font-medium tracking-tight leading-[1.14] max-w-md mx-auto">
            <span className="block text-white mb-0.5">
              {t.hero.titlePrefix}
            </span>
            <span className="block text-cyan-300">
              {t.hero.titleHighlight}
            </span>
          </h1>
        </div>

        <div className="h-[50dvh] min-h-0 flex flex-col justify-between items-center w-full relative">
          <div className="flex-1 w-full flex flex-col justify-between items-center min-h-0 py-1">
            <div className="hero-tags shrink-0 w-full flex items-center min-h-[30px] overflow-hidden pointer-events-none">
              <div className="w-full overflow-hidden py-0.5 sm:py-1 flex items-center justify-center gap-2 flex-wrap">
                {t.hero.tags.map((tag, idx) => (
                  <span key={idx} className="text-[11px] sm:text-xs font-medium text-slate-300 tracking-[0.08em] px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-desc shrink-0 px-4 text-center max-w-sm mx-auto my-auto">
              <p className="text-sm sm:text-[15px] md:text-base text-slate-300 leading-relaxed text-balance font-normal">
                {t.hero.description}
              </p>
            </div>

            <div className="flex-1 w-full min-h-[10px]" />
          </div>

          <div className="hero-cta relative shrink-0 flex flex-col items-center w-full pb-2 px-4 z-20" style={{ zIndex: 20 }}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-xs sm:max-w-none w-full mb-1.5">
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="relative w-full sm:w-auto min-h-11 px-6 py-2.5 rounded-full font-semibold text-slate-950 bg-cyan-400 transition-colors duration-200 active:scale-[0.98] text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {t.hero.ctaPrimary}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200" />
                </span>
              </a>

              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="relative w-full sm:w-auto min-h-11 px-6 py-2.5 rounded-full font-medium text-slate-200 transition-colors duration-200 active:scale-[0.98] text-xs flex items-center justify-center gap-2 cursor-pointer bg-[#080b12] border border-white/10 hover:border-white/30 hover:text-white"
              >
                <span className="relative z-10 transition-colors duration-200">
                  {t.hero.ctaSecondary}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex relative z-20 flex-col justify-center pt-16 pb-4 max-w-6xl mx-auto px-6 w-full text-center h-full" style={{ isolation: 'isolate', zIndex: 10 }}>
        <div className="py-6 flex flex-col items-center justify-center">
          <h1 className="hero-title text-5xl xl:text-6xl font-medium tracking-tight leading-[1.10] mb-4 max-w-4xl mx-auto">
            <span className="block text-white mb-1">
              {t.hero.titlePrefix}
            </span>
            <span className="block text-cyan-300">
              {t.hero.titleHighlight}
            </span>
          </h1>

          <div className="hero-tags flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-300 my-4 w-full max-w-5xl mx-auto">
            {t.hero.tags.map((tag, idx) => (
              <span key={idx} className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                {tag}
              </span>
            ))}
          </div>

          <p className="hero-desc text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto text-balance font-normal px-3 mt-2">
            {t.hero.description}
          </p>
        </div>

        <div className="relative mt-10 pb-2 flex flex-col items-center w-full shrink-0">
          <div className="hero-metrics grid grid-cols-3 gap-4 max-w-4xl mx-auto text-center mb-8 w-full">
            <div className="p-4 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-300/30 transition-colors flex flex-col items-center justify-center text-center">
              <div className="text-white font-semibold text-lg tracking-tight mb-0.5">
                {t.hero.metrics.days}
              </div>
              <div className="text-[13px] text-slate-400">
                {t.hero.metrics.daysLabel}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-300/30 transition-colors flex flex-col items-center justify-center text-center">
              <div className="text-white font-semibold text-lg tracking-tight mb-0.5">
                {t.hero.metrics.price}
              </div>
              <div className="text-[13px] text-slate-400">
                {t.hero.metrics.priceLabel}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-300/30 transition-colors flex flex-col items-center justify-center text-center">
              <div className="text-white font-semibold text-lg tracking-tight mb-0.5">
                {t.hero.metrics.direct}
              </div>
              <div className="text-[13px] text-slate-400">
                {t.hero.metrics.directLabel}
              </div>
            </div>
          </div>

          <div className="hero-cta flex flex-row items-center justify-center gap-4 mx-auto w-full mb-6 px-3">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="relative px-9 py-4 rounded-full font-semibold text-slate-950 bg-cyan-400 transition-colors duration-200 active:scale-[0.98] text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4 transition-transform duration-200" />
              </span>
            </a>

            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="relative px-9 py-4 rounded-full font-medium text-slate-200 transition-colors duration-200 active:scale-[0.98] text-base flex items-center justify-center gap-2 cursor-pointer bg-[#080b12] border border-white/10 hover:border-white/30 hover:text-white"
            >
              <span className="relative z-10 transition-colors duration-200">
                {t.hero.ctaSecondary}
              </span>
            </a>
          </div>

          <div className="hero-scroll flex justify-center pb-1">
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, '#about')}
              aria-label="Перейти к разделу Обо мне"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-5 h-5 text-cyan-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;