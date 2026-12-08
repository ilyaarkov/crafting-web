import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

export function PageLanguageButton() {
  const { lang, setLang } = useLanguage();
  const label = lang === 'ru' ? 'Switch to English' : 'Переключить на русский';

  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
      className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs font-semibold text-slate-300 transition-all hover:border-cyan-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      aria-label={label}
      title={label}
    >
      <Globe className="size-3.5 text-cyan-400" aria-hidden="true" />
      <span>{lang.toUpperCase()}</span>
    </button>
  );
}

export function PageContactLink({ showOnMobile = false, variant = 'outline' }: {
  showOnMobile?: boolean;
  variant?: 'outline' | 'solid';
}) {
  const { t } = useLanguage();
  const solid = variant === 'solid';
  const Icon = solid ? ArrowUpRight : ArrowRight;

  return (
    <Link
      to="/#contact"
      className={`group relative min-h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full py-2.5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${showOnMobile ? 'inline-flex' : 'hidden sm:inline-flex'} ${
        solid
          ? 'bg-cyan-400 px-5 text-base text-slate-950'
          : 'border border-cyan-400/40 bg-linear-to-r from-cyan-950/70 to-blue-950/70 px-3 text-xs text-white transition-all duration-300 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] sm:px-5 sm:text-sm'
      }`}
    >
      <span className={`pointer-events-none absolute inset-0 -translate-x-full rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0 motion-reduce:transition-none ${solid ? 'bg-white' : 'bg-cyan-400'}`} />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-slate-950">{t.header.cta}</span>
      <Icon className={`relative z-10 size-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-slate-950 motion-reduce:transition-none ${solid ? 'group-hover:-translate-y-0.5' : ''}`} aria-hidden="true" />
    </Link>
  );
}
