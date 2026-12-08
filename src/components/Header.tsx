import React, { useState, useEffect, useRef } from 'react';
import { Glass } from 'glisse';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

export const Header: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastScrollY = Math.max(0, window.scrollY);
    const handleScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (mobileMenuOpen) return;
      setHasScrolled(y > 20);
      if (y <= 80 || y < lastScrollY - 5) {
        setIsVisible(true);
      } else if (y > lastScrollY + 5) {
        setIsVisible(false);
      } else {
        return;
      }
      lastScrollY = y;
    };

    const initFrame = requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initFrame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const header = headerRef.current;
    const toggle = toggleRef.current;
    const desktop = window.matchMedia('(width >= 80rem)');
    const pageContent = Array.from(header?.parentElement?.querySelectorAll<HTMLElement>(
      ':scope > main, :scope > footer, :scope > .home-scroll-to-top',
    ) ?? []).filter((element) => !element.inert);
    pageContent.forEach((element) => { element.inert = true; });
    menuRef.current?.querySelector('a')?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      pageContent.forEach((element) => { element.inert = false; });
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
      if (!desktop.matches) toggle?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    setLang(lang === 'ru' ? 'en' : 'ru');
  };

  const navItems = [
    { label: t.header.nav.about, href: '#about' },
    { label: t.header.nav.process, href: '#process' },
    { label: t.header.nav.projects, href: '#projects' },
    { label: t.header.nav.pricing, href: '#pricing' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const element = document.querySelector(href);
    if (!element) return;

    e.preventDefault();
    setMobileMenuOpen(false);
    const offsetTop = element.getBoundingClientRect().top + window.scrollY - 90;
    requestAnimationFrame(() => {
      window.scrollTo({
        top: offsetTop,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    });
  };

  return (
    <>
    {mobileMenuOpen && (
      <div
        className="fixed inset-0 z-[45] touch-none bg-black/35 xl:hidden"
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
      />
    )}
    <header
      ref={headerRef}
      data-menu-open={mobileMenuOpen || undefined}
      inert={!isVisible && !mobileMenuOpen}
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-[translate] duration-300 motion-reduce:transition-none ${
        isVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
      } ${hasScrolled ? 'pt-3 pb-2' : 'pt-5 pb-3'}`}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <Glass
          className="site-header-glass flex items-center justify-between px-4 sm:px-6 py-3 rounded-full"
          data-scrolled={hasScrolled ? '' : undefined}
        >
          {/* Brand Wordmark */}
          <a
            href="/"
            className="flex min-h-11 items-center gap-2 group text-base sm:text-lg font-bold tracking-tight text-white hover:text-cyan-400 transition-colors whitespace-nowrap"
          >
            <span>{t.header.name}</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 xl:gap-8 text-xs xl:text-sm font-medium text-slate-300">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="min-h-11 flex items-center hover:text-white transition-colors relative py-3 hover:after:w-full after:w-0 after:h-[2px] after:bg-cyan-400 after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher + CTA */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              aria-label={lang === 'ru' ? 'Переключить язык на английский' : 'Switch language to Russian'}
              className="flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className={lang === 'ru' ? 'text-cyan-300' : 'text-slate-400'}>RU</span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'en' ? 'text-cyan-300' : 'text-slate-400'}>EN</span>
            </button>

            {/* Primary Action Button */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="relative group overflow-hidden hidden sm:inline-flex min-h-11 items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-slate-950 bg-cyan-400 transition-colors duration-300 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              {/* Эффект смены цвета слева направо с тем же border-radius */}
              <span className="absolute inset-0 bg-white rounded-full -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none" />
              <span className="relative z-10 flex items-center gap-1.5">
                <span>{t.header.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="xl:hidden flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/5 text-slate-300 hover:text-white border border-white/10"
              aria-label={mobileMenuOpen
                ? (lang === 'ru' ? 'Закрыть меню' : 'Close navigation menu')
                : (lang === 'ru' ? 'Открыть меню' : 'Open navigation menu')}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </Glass>

        {/* Mobile Dropdown Menu */}
        <div
          ref={menuRef}
          id="mobile-navigation"
          hidden={!mobileMenuOpen}
          className={`absolute top-full inset-x-4 sm:inset-x-6 mt-2 max-h-[calc(100dvh-7rem)] touch-pan-y overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0d1118]/95 p-5 shadow-2xl flex-col gap-4 ${mobileMenuOpen ? 'flex xl:hidden' : 'hidden'}`}
        >
          <nav aria-label={lang === 'ru' ? 'Навигация' : 'Navigation'} className="flex flex-col gap-3">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex min-h-11 items-center px-3 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="relative group overflow-hidden w-full min-h-11 py-2.5 px-4 rounded-full text-center text-sm font-bold text-slate-950 bg-cyan-400 transition-colors duration-300 active:scale-[0.98]"
            >
              <span className="absolute inset-0 bg-white rounded-full -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out pointer-events-none" />
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                <span>{t.header.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
    </>
  );
};
