import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Reviews: React.FC = () => {
  const { t, lang } = useLanguage();
  const reviews = t.reviews.items;
  const count = reviews.length;
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const updatePerView = () => {
      const width = window.innerWidth;
      setPerView(width >= 1100 ? 4 : width >= 700 ? 3 : 1);
    };

    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const placement = (i: number) => {
    const d = (i - index + count) % count;
    if (d < perView) return { offset: d, visible: true };
    if (d === count - 1) return { offset: -1, visible: false };
    return { offset: d, visible: false };
  };

  const prevLabel = lang === 'ru' ? 'Предыдущий отзыв' : 'Previous review';
  const nextLabel = lang === 'ru' ? 'Следующий отзыв' : 'Next review';
  const dotLabel = (n: number) => (lang === 'ru' ? `Отзыв ${n + 1}` : `Review ${n + 1}`);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    goTo(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-24 relative bg-site z-10">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight leading-tight">
            {t.reviews.title}
          </h2>
        </div>

        <div
          className="relative grid touch-pan-y"
          style={{ gridTemplateColumns: '100%' }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {reviews.map((review, i) => {
            const { offset, visible } = placement(i);
            const initials = review.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('');
            const showPhoto = Boolean(review.photo) && !failedPhotos[review.name];

            return (
              <article
                key={review.name}
                aria-hidden={!visible}
                className={`col-start-1 row-start-1 flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6 transition-opacity duration-500 motion-reduce:transition-none ${
                  visible ? '' : 'pointer-events-none'
                }`}
                style={{
                  width: `calc((100% - ${24 * (perView - 1)}px) / ${perView})`,
                  transform: `translateX(calc(${offset} * (100% + 24px)))`,
                  opacity: visible ? 1 : 0,
                }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0" aria-hidden="true">
                    {showPhoto ? (
                      <img
                        src={review.photo}
                        alt=""
                        loading="lazy"
                        width={48}
                        height={48}
                        onError={() =>
                          setFailedPhotos((prev) => ({ ...prev, [review.name]: true }))
                        }
                        className="absolute inset-0 h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center rounded-full border border-white/10 bg-white/10 text-xs font-semibold text-white">
                        {initials}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-white">{review.name}</div>
                    <div className="text-xs leading-snug text-slate-400">{review.role}</div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-200">{review.text}</p>
              </article>
            );
          })}
        </div>

        {count > 1 && (
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label={prevLabel}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((_, n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => goTo(n)}
                  aria-label={dotLabel(n)}
                  aria-current={n === index}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    n === index ? 'w-7 bg-white' : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label={nextLabel}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;