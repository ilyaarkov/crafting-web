import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { MacBrowserFrame } from './MacBrowserFrame';
import { PROJECTS_DATA } from '../data/projectsData';
import { useNavigate } from 'react-router';

export const Projects: React.FC = () => {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = (t.projects.items || []).slice(0, 4);

  const navigate = useNavigate();
  const navigateTo = (url: string) => navigate(url);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 sm:py-20 lg:py-24 relative bg-site z-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight leading-tight">
            {t.projects.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => {
            const meta = PROJECTS_DATA[project.id];
            const imageSrc = meta?.previewImage || project.image;
            const projectHref = `/portfolio/${project.id}`;

            return (
              <div
                key={project.id}
                style={{
                  transitionDelay: `${idx * 80}ms`,
                }}
                className={`group flex flex-col justify-start transition-opacity duration-500 ease-out motion-reduce:transition-none pb-8 md:pb-0 border-b border-white/10 md:border-b-0 last:border-b-0 last:pb-0 ${
                  isVisible
                    ? 'opacity-100'
                    : 'opacity-0'
                }`}
              >
                <a
                  href={projectHref}
                  className="mb-4 sm:mb-5 block rounded-xl overflow-hidden"
                >
                  <MacBrowserFrame
                    imageSrc={imageSrc}
                    imageAlt={project.title}
                    overlayText={lang === 'ru' ? 'Посмотреть' : 'View'}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </a>

                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  <a
                    href={projectHref}
                    className="rounded-sm text-white hover:text-cyan-300 transition-colors"
                  >
                    {project.title}
                  </a>
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mt-2.5">
                  {project.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 sm:mt-18 flex justify-center">
          <a
            href="/portfolio"
            className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-cyan-400/50 bg-transparent text-sm font-semibold text-white overflow-hidden transition-colors duration-200 hover:border-cyan-300 hover:text-cyan-300 cursor-pointer"
          >
            <span className="relative z-10 transition-colors duration-200">
              {t.projects.allProjectsBtn || 'Все проекты'}
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;