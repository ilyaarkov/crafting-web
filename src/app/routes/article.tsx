import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router';
import { PageContactLink, PageLanguageButton } from '../../components/PageHeaderActions';
import { useLanguage } from '../../context/LanguageContext';
import * as articleRu from '../../data/businessWebsiteArticle';
import * as articleEn from '../../data/businessWebsiteArticle.en';
import { businessWebsiteArticle } from '../../data/businessWebsiteArticleMeta';
import { seoMeta, SITE_URL } from '../seo';
import './article.css';

const author = 'Илья Арьков';

export function meta() {
  const url = SITE_URL + businessWebsiteArticle.path;

  return [
    ...seoMeta(businessWebsiteArticle.path),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: businessWebsiteArticle.title,
        description: businessWebsiteArticle.description,
        inLanguage: 'ru',
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: author, url: SITE_URL + '/#about' },
      },
    },
  ];
}

const readingMinutes = 7;
const copy = {
  ru: {
    skip: 'К статье',
    home: 'На главную',
    author,
    readingTime: `Около ${readingMinutes} мин чтения`,
    contents: 'Содержание',
    contentsLabel: 'Содержание статьи',
    progress: 'Прогресс чтения',
    nextStep: 'Следующий шаг',
    services: 'Посмотреть услуги',
  },
  en: {
    skip: 'Skip to article',
    home: 'Back to home',
    author: 'Ilya Arkov',
    readingTime: `About ${readingMinutes} min read`,
    contents: 'Contents',
    contentsLabel: 'Article contents',
    progress: 'Reading progress',
    nextStep: 'Next step',
    services: 'View services',
  },
};

function Contents({ className, sections, label }: {
  className: string;
  sections: typeof articleRu.sections;
  label: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul role="list">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} className="flex min-h-10 items-center rounded-md px-2 py-2 text-sm leading-5 text-slate-300 hover:bg-white/5 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function useReadingProgress(
  article: RefObject<HTMLElement | null>,
  desktop: RefObject<HTMLDivElement | null>,
  mobile: RefObject<HTMLDivElement | null>,
  percentage: RefObject<HTMLSpanElement | null>,
) {
  useEffect(() => {
    const bars = [desktop.current, mobile.current];
    let frame = 0;
    let lastPercent = -1;

    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      const percent = Math.floor(fraction * 100);

      for (const bar of bars) {
        if (!bar) continue;
        (bar.firstElementChild as HTMLElement).style.transform = `scaleX(${fraction})`;
        if (percent !== lastPercent) bar.setAttribute('aria-valuenow', String(percent));
      }
      if (percent !== lastPercent && percentage.current) {
        percentage.current.textContent = `${percent}%`;
      }
      lastPercent = percent;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule);
    if (article.current) observer?.observe(article.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [article, desktop, mobile, percentage]);
}

export default function ArticleRoute() {
  const { lang } = useLanguage();
  const labels = copy[lang];
  const { introduction, sections } = lang === 'ru' ? articleRu : articleEn;
  const title = lang === 'ru' ? businessWebsiteArticle.title : businessWebsiteArticle.titleEn;
  const articleRef = useRef<HTMLElement>(null);
  const desktopProgressRef = useRef<HTMLDivElement>(null);
  const mobileProgressRef = useRef<HTMLDivElement>(null);
  const percentageRef = useRef<HTMLSpanElement>(null);
  useReadingProgress(articleRef, desktopProgressRef, mobileProgressRef, percentageRef);

  return (
    <div data-static-content lang={lang} className="min-h-screen bg-site font-sans text-slate-100 scheme-only-dark">
      <a href="#article-main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-5 focus:z-30 focus:rounded-md focus:bg-site-raised focus:p-3 focus:text-cyan-200">
        {labels.skip}
      </a>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-site/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8">
          <Link to="/#about" aria-label={labels.home} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md text-slate-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
            <ArrowLeft className="size-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <span className="hidden min-[380px]:inline">{labels.home}</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-5">
            <PageLanguageButton />
            <PageContactLink showOnMobile />
          </div>
        </div>
        <div ref={mobileProgressRef} role="progressbar" aria-label={labels.progress} aria-valuenow={0} className="absolute inset-x-0 top-full h-0.75 overflow-hidden bg-white/10 lg:hidden">
          <span className="block h-full origin-left transform-[scaleX(0)] bg-cyan-400" />
        </div>
      </header>
      <main id="article-main" tabIndex={-1} className="mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-14">
        <article ref={articleRef} aria-labelledby="article-title" className="min-w-0">
          <header className="border-b border-white/10 pb-7 sm:pb-8">
            <h1 id="article-title" className="text-3xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
              {title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-400">
              <time dateTime={`PT${readingMinutes}M`}>{labels.readingTime}</time>
              <span aria-hidden="true" className="size-1 rounded-full bg-slate-600" />
              <Link to="/#about" rel="author" className="rounded-sm underline decoration-white/25 underline-offset-4 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                {labels.author}
              </Link>
            </div>
          </header>
          <div className="article-prose mt-7 max-w-[72ch] sm:mt-9">
            {introduction}
          </div>
          <details className="group mt-8 rounded-lg border border-white/12 bg-site-raised lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3 font-medium text-slate-100 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 [&::-webkit-details-marker]:hidden">
              {labels.contents}
              <ChevronDown className="size-5 shrink-0 text-cyan-300 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <Contents className="px-2 pb-2" label={labels.contentsLabel} sections={sections} />
          </details>
          <div className="article-prose max-w-[72ch]">
            {sections.map(({ id, title, content }) => (
              <section key={id} aria-labelledby={id} className="mt-10 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
                <h2 id={id} tabIndex={-1} className="scroll-mt-24 target:text-cyan-200">{title}</h2>
                {content}
              </section>
            ))}
          </div>
          <footer aria-label={labels.nextStep} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <PageContactLink showOnMobile variant="solid" />
            <Link to="/#specialization" className="inline-flex min-h-11 items-center rounded-sm text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              {labels.services}
            </Link>
          </footer>
        </article>
        <aside className="hidden min-w-0 lg:block">
          <div className="sticky top-26 max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-l border-white/10 pl-4">
            <div className="mb-3 px-2">
              <p className="flex items-baseline justify-between gap-3 text-sm font-semibold text-white">
                {labels.contents}
                <span ref={percentageRef} aria-hidden="true" className="font-medium text-cyan-200 tabular-nums">0%</span>
              </p>
              <div ref={desktopProgressRef} role="progressbar" aria-label={labels.progress} aria-valuenow={0} className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full origin-left transform-[scaleX(0)] rounded-full bg-cyan-400" />
              </div>
            </div>
            <Contents className="pr-1" label={labels.contentsLabel} sections={sections} />
          </div>
        </aside>
      </main>
    </div>
  );
}
