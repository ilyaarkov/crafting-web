import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';
import { introduction, sections } from '../../data/businessWebsiteArticle';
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

function Contents({ className }: { className: string }) {
  return (
    <nav aria-label="Содержание статьи" className={className}>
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

export default function ArticleRoute() {
  return (
    <div data-static-content lang="ru" className="min-h-screen bg-site font-sans text-slate-100 scheme-only-dark">
      <a href="#article-main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-5 focus:z-30 focus:rounded-md focus:bg-site-raised focus:p-3 focus:text-cyan-200">
        К статье
      </a>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-site/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
          <Link to="/#about" className="inline-flex min-h-11 items-center gap-2 rounded-md text-slate-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
            <ArrowLeft className="size-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>На главную</span>
          </Link>
        </div>
      </header>
      <main id="article-main" tabIndex={-1} className="mx-auto grid max-w-6xl scroll-mt-20 gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-14">
        <article aria-labelledby="article-title" className="min-w-0">
          <header className="border-b border-white/10 pb-7 sm:pb-8">
            <h1 id="article-title" className="text-3xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
              {businessWebsiteArticle.title}
            </h1>
            <p className="mt-5 text-slate-400">
              <Link to="/#about" rel="author" className="rounded-sm underline decoration-white/25 underline-offset-4 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                {author}
              </Link>
            </p>
          </header>
          <div className="article-prose mt-7 max-w-[72ch] sm:mt-9">
            {introduction}
          </div>
          <details className="group mt-8 rounded-lg border border-white/12 bg-site-raised lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3 font-medium text-slate-100 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 [&::-webkit-details-marker]:hidden">
              Содержание
              <ChevronDown className="size-5 shrink-0 text-cyan-300 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <Contents className="px-2 pb-2" />
          </details>
          <div className="article-prose max-w-[72ch]">
            {sections.map(({ id, title, content }) => (
              <section key={id} aria-labelledby={id} className="mt-10 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
                <h2 id={id} tabIndex={-1} className="scroll-mt-24 target:text-cyan-200">{title}</h2>
                {content}
              </section>
            ))}
          </div>
          <footer aria-label="Следующий шаг" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/#contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              Обсудить проект
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link to="/#specialization" className="inline-flex min-h-11 items-center rounded-sm text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              Посмотреть услуги
            </Link>
          </footer>
        </article>
        <aside className="hidden min-w-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto border-l border-white/10 pl-4">
            <p className="mb-2 pl-2 text-sm font-semibold text-white">Содержание</p>
            <Contents className="pr-1" />
          </div>
        </aside>
      </main>
    </div>
  );
}
