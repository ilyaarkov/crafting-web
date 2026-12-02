import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { MacBrowserFrame } from './MacBrowserFrame';
import { PROJECTS_DATA } from '../data/projectsData';

export const Pricing: React.FC = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  const handleProjectClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(href);
  };

  const handleScrollToContact = () => {
    const elem = document.querySelector('#contact');
    if (elem) {
      const offsetTop = elem.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 relative bg-site z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight leading-tight">
            {t.pricing.title}
          </h2>
        </div>

        <div className="rounded-xl p-6 sm:p-8 mb-8 sm:mb-10 border border-white/10 bg-white/5 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div className="shrink-0">
              <div className="text-[11px] sm:text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-2">
                {t.pricing.briefLabel}
              </div>
              <div className="text-3xl sm:text-5xl font-semibold text-white tracking-tight">
                {t.pricing.briefRange}
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed sm:max-w-md">
              {t.pricing.briefNote}
            </p>
          </div>
        </div>

        <div className="mb-8 sm:mb-10">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
            {t.pricing.detailsLabel}
          </div>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed [text-wrap:pretty]">
            {t.pricing.detailsText}
          </p>
        </div>

        <div className="mb-10 sm:mb-12">
          <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            {t.pricing.examplesLabel}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {t.pricing.examples.map((example, idx) => {
              const href = `/portfolio/${example.id}`;
              const meta = PROJECTS_DATA[example.id];
              return (
                <a
                  key={example.id}
                  href={href}
                  onClick={(event) => handleProjectClick(event, href)}
                  className="group relative block rounded-xl p-4 sm:p-5 border border-white/10 bg-white/5 hover:border-cyan-300/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  style={{ transitionDelay: `${idx * 40}ms` }}
                >
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <MacBrowserFrame
                      imageSrc={meta?.previewImage}
                      imageAlt={example.title}
                      overlayText={lang === 'ru' ? 'Посмотреть' : 'View'}
                      loading="lazy"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                      {example.price}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-cyan-300 shrink-0 mt-1 opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                    {example.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {example.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8 [text-wrap:balance]">
            {t.pricing.conclusion}
          </p>
          <button
            type="button"
            onClick={handleScrollToContact}
            className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-slate-950 bg-cyan-400 transition-colors duration-200 active:scale-[0.98] text-sm sm:text-base cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>{t.pricing.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;