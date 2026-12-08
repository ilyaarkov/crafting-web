import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Rocket } from 'lucide-react';
import { ParallaxStarfield } from './ParallaxStarfield';

export const Process: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastMobileStepTextRef = useRef<HTMLDivElement>(null);
  const [svgPath, setSvgPath] = useState<string>('');
  const [totalLength, setTotalLength] = useState<number>(0);
  const progressRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const activeStepsRef = useRef<boolean[]>([]);
  const [activeSteps, setActiveSteps] = useState<boolean[]>(() => t.process.steps.map(() => false));

  const steps = t.process.steps || [];

  const updateRouteGeometry = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const points: { x: number; y: number; radiusY: number }[] = [];

    pinRefs.current.forEach((el) => {
      if (el) {
        const rect = el.getBoundingClientRect();
        points.push({
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
          radiusY: rect.height / 2,
        });
      }
    });

    if (points.length < 2) return;

    let d = `M ${points[0].x} ${Math.max(0, points[0].y - 30)}`;
    d += ` L ${points[0].x} ${points[0].y}`;

    const mobileText = lastMobileStepTextRef.current?.getBoundingClientRect();

    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      let turnY = p1.y;

      if (i === points.length - 2 && mobileText?.height) {
        // Stay in the left gutter until the last numbered step's text clears.
        turnY = Math.min(p2.y, Math.max(p1.y, mobileText.bottom - containerRect.top + 8));
        d += ` V ${turnY}`;

        // Join two rounded turns before the final vertical approach to the pin.
        const entryY = p2.y - p2.radiusY - 12;
        const dx = p2.x - p1.x;
        const rx = Math.abs(dx) / 2;
        const ry = (entryY - turnY) / 2;
        if (rx > 0 && ry > 0) {
          const sweep = dx > 0 ? 0 : 1;
          d += ` A ${rx} ${ry} 0 0 ${sweep} ${p1.x + dx / 2} ${turnY + ry}`;
          d += ` A ${rx} ${ry} 0 0 ${1 - sweep} ${p2.x} ${entryY} V ${p2.y}`;
          continue;
        }
      }

      const deltaY = p2.y - turnY;
      d += ` C ${p1.x} ${turnY + deltaY * 0.55}, ${p2.x} ${turnY + deltaY * 0.45}, ${p2.x} ${p2.y}`;
    }

    setSvgPath((prev) => (prev === d ? prev : d));
  }, []);

  useEffect(() => {
    if (pathRef.current && svgPath) {
      try {
        const len = pathRef.current.getTotalLength();
        setTotalLength(len);
      } catch {
        // Fallback
      }
    }
  }, [svgPath]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight;

      // Skip heavy calculations if section is far offscreen
      if (containerRect.bottom < -200 || containerRect.top > viewportH + 200) {
        return;
      }

      const triggerY = viewportH * 0.74;

      const positions = pinRefs.current.map((el) => {
        if (!el) return Infinity;
        const rect = el.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const newActive = positions.map((y) => y <= triggerY);
      if (newActive.some((active, i) => active !== activeStepsRef.current[i])) {
        activeStepsRef.current = newActive;
        setActiveSteps(newActive);
      }

      const first = positions[0];
      const last = positions[positions.length - 1];
      if (!pathRef.current || !progressRef.current || !totalLength || !(last > first)) return;

      const start = Math.max(containerRect.top, first - 30);
      const progress = Math.max(0, Math.min(1, (triggerY - start) / (last - start)));
      const reduced = motion.matches;
      const distance = totalLength * (reduced ? 1 : progress);
      progressRef.current.setAttribute('stroke-dashoffset', String(totalLength - distance));

      const tip = tipRef.current;
      if (tip) {
        const showTip = !reduced && progress > 0 && progress < 1;
        if (showTip) {
          const { x, y } = pathRef.current.getPointAtLength(distance);
          tip.setAttribute('cx', String(x));
          tip.setAttribute('cy', String(y));
        }
        tip.setAttribute('visibility', showTip ? 'visible' : 'hidden');
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        handleScroll();
      });
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateRouteGeometry();
        handleScroll();
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    motion.addEventListener('change', onScroll);
    const observer = new ResizeObserver(onResize);
    if (containerRef.current) observer.observe(containerRef.current);
    if (lastMobileStepTextRef.current) observer.observe(lastMobileStepTextRef.current);

    // Initial calculation after short render tick
    const initTimer = setTimeout(() => {
      updateRouteGeometry();
      handleScroll();
    }, 100);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motion.removeEventListener('change', onScroll);
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(initTimer);
      clearTimeout(resizeTimer);
    };
  }, [totalLength, updateRouteGeometry]);

  return (
    <section id="process" className="py-14 sm:py-18 lg:py-22 relative overflow-hidden isolate z-0 bg-site">
      {/* ФОН СЕКЦИИ: равномерное звёздное поле в три слоя глубины с параллаксом при скролле */}
      <ParallaxStarfield />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Заголовок блока: компактный и выразительный */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
            {t.process.title}
          </h2>
        </div>

        {/* Интерактивная траектория маршрута */}
        <div ref={containerRef} className="relative w-full">
          {/* Keep the route in its own layer below the step content. */}
          <svg aria-hidden="true" className="absolute inset-0 z-0 w-full h-full pointer-events-none overflow-visible">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="65%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>

            {svgPath && (
              <path
                ref={pathRef}
                d={svgPath}
                fill="none"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
            )}
            {svgPath && totalLength > 0 && (
              <path
                ref={progressRef}
                d={svgPath}
                fill="none"
                stroke="url(#routeGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={totalLength}
                strokeDashoffset={totalLength}
              />
            )}
            <circle ref={tipRef} r="4" fill="#a5f3fc" visibility="hidden" />
          </svg>

          {/* Список шагов: компактные отступы (space-y-8 sm:space-y-10 lg:space-y-12) */}
          <div className="process-steps space-y-8 sm:space-y-10 lg:space-y-12 relative z-10">
            {steps.map((step, idx) => {
              const isActive = activeSteps[idx];
              const isFinish = idx === steps.length - 1;
              const isLeftOnDesktop = idx % 2 === 0 && !isFinish;

              if (isFinish) {
                return (
                  <div
                    key={idx}
                    className="w-full flex flex-col items-center text-center pt-10 md:pt-2"
                  >
                    <div
                      ref={(el) => {
                        pinRefs.current[idx] = el;
                      }}
                      className={`w-13 h-13 sm:w-15 sm:h-15 rounded-full flex items-center justify-center mb-4 select-none transition-all duration-500 ${
                        isActive
                          ? 'bg-[#081a18] border-2 border-emerald-400 text-emerald-300 shadow-[0_0_30px_rgba(52,211,153,0.65)] scale-105'
                          : 'bg-[#080c14] border border-white/15 text-slate-500 opacity-60'
                      }`}
                    >
                      <Rocket
                        className={`w-6 h-6 transition-transform duration-500 ${
                          isActive ? 'text-emerald-300 rotate-12 scale-110' : 'text-slate-500'
                        }`}
                      />
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${
                        isActive
                          ? 'text-emerald-300 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]'
                          : 'text-white'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed mt-2 max-w-lg mx-auto [text-wrap:balance] transition-colors duration-300 ${
                        isActive ? 'text-slate-100 font-medium' : 'text-slate-300'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                );
              }

              return (
                <div key={idx} className="w-full relative">
                  {/* МОБИЛЬНАЯ ВЕРСТКА (< md): Пин слева, текст справа */}
                  <div className="flex md:hidden items-start gap-3.5">
                    <div
                      ref={(el) => {
                        if (typeof window !== 'undefined' && window.innerWidth < 768) {
                          pinRefs.current[idx] = el;
                        }
                      }}
                      className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-mono font-bold text-xs select-none transition-all duration-500 ${
                        isActive
                          ? 'bg-[#09182a] border-2 border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.7)] scale-105'
                          : 'bg-[#080c14] border border-white/15 text-slate-500 opacity-60'
                      }`}
                    >
                      {step.number}
                    </div>

                    <div ref={idx === steps.length - 2 ? lastMobileStepTextRef : undefined} className="flex-1 min-w-0">
                      <h3
                        className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                          isActive ? 'text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]' : 'text-white'
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`text-xs leading-relaxed mt-1 [text-wrap:balance] transition-colors duration-300 ${
                          isActive ? 'text-slate-100 font-medium' : 'text-slate-300'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* ДЕСКТОП ВЕРСТКА (>= md): Шахматное чередование (влево / вправо) вокруг центральной линии */}
                  <div className="hidden md:grid md:grid-cols-2 md:gap-10 items-center">
                    {/* Левая половина */}
                    <div
                      className={`flex items-center justify-end ${
                        isLeftOnDesktop ? 'text-right' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {isLeftOnDesktop && (
                        <div className="max-w-md pr-4">
                          <h3
                            className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                              isActive
                                ? 'text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                                : 'text-slate-500'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p
                            className={`text-xs lg:text-sm leading-relaxed mt-1 [text-wrap:balance] transition-colors duration-300 ${
                              isActive ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      )}
                      {isLeftOnDesktop && (
                        <div
                          ref={(el) => {
                            if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                              pinRefs.current[idx] = el;
                            }
                          }}
                          className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-mono font-bold text-sm select-none transition-all duration-500 ${
                            isActive
                              ? 'bg-[#09182a] border-2 border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.7)] scale-105'
                              : 'bg-[#080c14] border border-white/15 text-slate-500 opacity-60'
                          }`}
                        >
                          {step.number}
                        </div>
                      )}
                    </div>

                    {/* Правая половина */}
                    <div
                      className={`flex items-center justify-start ${
                        !isLeftOnDesktop ? 'text-left' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {!isLeftOnDesktop && (
                        <div
                          ref={(el) => {
                            if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                              pinRefs.current[idx] = el;
                            }
                          }}
                          className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-mono font-bold text-sm select-none transition-all duration-500 ${
                            isActive
                              ? 'bg-[#09182a] border-2 border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.7)] scale-105'
                              : 'bg-[#080c14] border border-white/15 text-slate-500 opacity-60'
                          }`}
                        >
                          {step.number}
                        </div>
                      )}
                      {!isLeftOnDesktop && (
                        <div className="max-w-md pl-4">
                          <h3
                            className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                              isActive
                                ? 'text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                                : 'text-slate-500'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p
                            className={`text-xs lg:text-sm leading-relaxed mt-1 [text-wrap:balance] transition-colors duration-300 ${
                              isActive ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
