import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Expand,
  Images,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { useTranslation } from '../../i18n/useTranslation';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { BrandIcon } from '../common/BrandIcon';
import { ProjectArchitectureVisual } from '../common/ProjectArchitectureVisual';
import { ResilientImage } from '../common/ResilientImage';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem, imageIndex?: number) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  const ongoingCount = PROJECTS.filter((p) => p.status === 'ongoing').length;
  const completedCount = PROJECTS.filter((p) => p.status === 'completed').length;

  const filterTabs: Array<{ id: ProjectCategory; label: string; count: number }> = [
    { id: 'all', label: t('projects.filter.all'), count: PROJECTS.length },
    { id: 'ongoing', label: t('projects.filter.ongoing'), count: ongoingCount },
    { id: 'completed', label: t('projects.filter.completed'), count: completedCount },
  ];

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === filter);

  const handleFilterChange = (nextFilter: ProjectCategory) => {
    setFilter(nextFilter);
    if (
      openProjectId &&
      nextFilter !== 'all' &&
      !PROJECTS.some((p) => p.id === openProjectId && p.status === nextFilter)
    ) {
      setOpenProjectId(null);
    }
  };

  const toggleProject = (id: string) => {
    setOpenProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-[#E4E4E7] dark:border-[#1E1E24]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111114] dark:text-white [text-wrap:balance]">
              {t('projects.heading')}
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-2">
              {t('projects.accordion.hint')}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex items-center gap-1 p-1 bg-[#EFEFF2] dark:bg-[#141419] border border-[#E4E4E7] dark:border-[#23232A] rounded-lg self-start lg:self-auto shrink-0"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111114] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ duration: 0.18, ease: EASE }}
                      className="absolute inset-0 bg-[#DC2626] rounded-md"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span className={isActive ? 'opacity-85' : 'opacity-65'}>
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Collapsible Accordion Project List (Per-Project Dedicated Gallery) */}
        <div className="mt-8 flex flex-col gap-3">
          {visibleProjects.map((project, idx) => {
            const isOpen = openProjectId === project.id;
            const hasImages = project.images.length > 0;
            const isMobileShowcase =
              hasImages &&
              project.images.filter((img) => img.orientation === 'portrait').length >= 3;
            const panelId = `project-panel-${project.id}`;
            const orderLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.2, delay: idx * 0.03, ease: EASE }}
                className={`rounded-2xl border transition-colors overflow-hidden bg-white dark:bg-[#111115] ${
                  isOpen
                    ? 'border-[#DC2626]/60 dark:border-[#EF4444]/60'
                    : 'border-[#E4E4E7] dark:border-[#23232A] hover:border-[#D4D4D8] dark:hover:border-[#32323D]'
                }`}
              >
                {/* Accordion Header Row (Zero inline images dumped on main page) */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 sm:p-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleProject(project.id)}
                    className="flex-1 flex items-start sm:items-center gap-4 text-left min-w-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-lg"
                  >
                    {project.icon ? (
                      <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                        <ResilientImage
                          src={project.icon}
                          alt={`${t(project.titleKey)} icon`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-[#F4F4F6] dark:bg-[#18181F] border border-[#E4E4E7] dark:border-[#272730] flex items-center justify-center shrink-0">
                        <span className="font-mono text-xs font-semibold text-[#DC2626] dark:text-[#EF4444] tabular-nums">
                          {orderLabel}
                        </span>
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        <span className="font-semibold text-[#DC2626] dark:text-[#EF4444]">
                          {t(project.statusLabelKey)}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#111114] dark:text-white group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] transition-colors mt-0.5">
                        {t(project.titleKey)}
                      </h3>

                      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-0.5 line-clamp-2 sm:line-clamp-1">
                        {t(project.subtitleKey)}
                      </p>

                      {/* Clean Icon-Only Tech Stack (Zero redundant text labels) */}
                      {project.techStack.some((tech) => tech.iconId) && (
                        <div className="flex flex-wrap items-center gap-2 mt-3">
                          {project.techStack.map((tech) =>
                            tech.iconId ? (
                              <span
                                key={tech.label}
                                title={tech.label}
                                aria-label={tech.label}
                                className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F4F4F6] dark:bg-[#18181F] border border-[#E4E4E7] dark:border-[#272730]"
                              >
                                <BrandIcon id={tech.iconId} className="w-4 h-4" />
                              </span>
                            ) : null
                          )}
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Right Actions: Single Horizontal Row on all screen sizes */}
                  <div className="flex flex-nowrap items-center gap-2 w-full sm:w-auto shrink-0 lg:pl-4">
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap min-w-0"
                      >
                        {project.icon && (
                          <ResilientImage
                            src={project.icon}
                            alt=""
                            className="w-4 h-4 object-contain shrink-0"
                          />
                        )}
                        <span className="truncate">{t('projects.action.openLive')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </motion.a>
                    )}

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleProject(project.id)}
                      className={`${
                        project.liveUrl ? 'flex-1 sm:flex-none' : 'w-full sm:w-auto'
                      } inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap min-w-0 cursor-pointer ${
                        isOpen
                          ? 'bg-[#111114] dark:bg-white text-white dark:text-[#111114] border-transparent'
                          : 'bg-[#F4F4F6] dark:bg-[#18181F] text-[#111114] dark:text-[#E4E4E7] border-[#E4E4E7] dark:border-[#272730] hover:border-[#DC2626]/50 dark:hover:border-[#EF4444]/50'
                      }`}
                    >
                      {hasImages ? (
                        <Images className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="inline-flex items-center gap-1.5 tabular-nums truncate">
                        <span className="truncate">
                          {hasImages
                            ? isOpen
                              ? t('projects.accordion.closeGallery')
                              : t('projects.accordion.openGallery')
                            : isOpen
                            ? t('projects.accordion.closeDetails')
                            : t('projects.accordion.openDetails')}
                        </span>
                        {hasImages && (
                          <span className="font-mono text-[11px] opacity-75 shrink-0">
                            {project.images.length}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Accordion Content: Dedicated Project Details + Gallery */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="overflow-hidden border-t border-[#E4E4E7] dark:border-[#23232A]"
                    >
                      <div className="p-5 sm:p-7 bg-[#FAFAFA] dark:bg-[#0D0D11] flex flex-col gap-7">
                        {/* Project Summary & Key Points */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                          <div className="lg:col-span-6">
                            <p className="text-sm sm:text-[15px] text-[#3F3F46] dark:text-[#C4C4CC] leading-relaxed">
                              {t(project.summaryKey)}
                            </p>
                          </div>

                          <ul className="lg:col-span-6 space-y-2 text-sm text-[#3F3F46] dark:text-[#B4B4BE]">
                            {project.detailKeys.map((detailKey, detailIdx) => (
                              <li
                                key={detailKey}
                                className="flex items-start gap-2.5 leading-relaxed"
                              >
                                <span className="font-mono text-xs text-[#DC2626] dark:text-[#EF4444] mt-0.5 tabular-nums shrink-0">
                                  0{detailIdx + 1}.
                                </span>
                                <span>{t(detailKey)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Dedicated Project Gallery (Images) OR Architecture Flow */}
                        {hasImages ? (
                          <div className="pt-6 border-t border-[#E4E4E7] dark:border-[#23232A]">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                              <div className="flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                                <Images
                                  className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#EF4444]"
                                  aria-hidden="true"
                                />
                                <span className="font-semibold text-[#111114] dark:text-white">
                                  {t('projects.action.gallery')}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{t('projects.hint.zoom')}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onInspectProject(project, 0)}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626] dark:text-[#EF4444] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t('projects.accordion.fullscreen')}</span>
                              </button>
                            </div>

                            {isMobileShowcase ? (
                              /* Dedicated Mobile Screens Gallery (Suay Duan Laos — 5 screens + App Icon) */
                              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                                {project.images.map((img, imgIdx) => (
                                  <motion.button
                                    key={img.src}
                                    type="button"
                                    whileHover={{ y: -3 }}
                                    transition={{ duration: 0.16, ease: EASE }}
                                    onClick={() => onInspectProject(project, imgIdx)}
                                    className="group flex flex-col text-left rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#272730] hover:border-[#DC2626] dark:hover:border-[#EF4444] bg-white dark:bg-[#141419] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                                  >
                                    <div className="w-full aspect-[9/16] bg-[#F4F4F6] dark:bg-[#18181F] overflow-hidden flex items-center justify-center">
                                      <ResilientImage
                                        src={img.src}
                                        alt={img.alt}
                                        fallbackTitle={t(project.titleKey)}
                                        className={
                                          img.orientation === 'square'
                                            ? 'w-24 h-24 object-contain transition-transform duration-200 group-hover:scale-105'
                                            : 'w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]'
                                        }
                                      />
                                    </div>
                                    <div className="p-2.5 border-t border-[#E4E4E7] dark:border-[#23232A] flex-1">
                                      <p className="text-[11px] leading-snug text-[#52525B] dark:text-[#A1A1AA] line-clamp-2">
                                        {t(img.captionKey)}
                                      </p>
                                    </div>
                                  </motion.button>
                                ))}
                              </div>
                            ) : (
                              /* Dedicated Desktop / System / Logo Gallery (Sella Shop, Kongthun, POS System, DMS Pro) */
                              <div
                                className={`grid gap-4 ${
                                  project.images.length === 1 && !project.diagramType
                                    ? 'grid-cols-1 max-w-3xl'
                                    : 'grid-cols-1 sm:grid-cols-2'
                                }`}
                              >
                                {project.images.map((img, imgIdx) => (
                                  <motion.button
                                    key={img.src}
                                    type="button"
                                    whileHover={{ y: -2 }}
                                    transition={{ duration: 0.16, ease: EASE }}
                                    onClick={() => onInspectProject(project, imgIdx)}
                                    className="group flex flex-col text-left rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#272730] hover:border-[#DC2626] dark:hover:border-[#EF4444] bg-white dark:bg-[#141419] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] cursor-pointer"
                                  >
                                    <div
                                      className={`w-full overflow-hidden flex items-center justify-center ${
                                        img.orientation === 'logo'
                                          ? 'h-[230px] sm:h-[260px] bg-white p-6'
                                          : project.images.length === 1
                                          ? 'aspect-[16/9] bg-[#F4F4F6] dark:bg-[#18181F]'
                                          : 'h-[220px] sm:h-[250px] bg-[#F4F4F6] dark:bg-[#18181F]'
                                      }`}
                                    >
                                      <ResilientImage
                                        src={img.src}
                                        alt={img.alt}
                                        fallbackTitle={t(project.titleKey)}
                                        className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.02] ${
                                          img.orientation === 'logo'
                                            ? 'object-contain'
                                            : img.orientation === 'square'
                                            ? 'object-contain p-4 bg-[#FAF7F3] dark:bg-[#18181F]'
                                            : 'object-cover object-top'
                                        }`}
                                      />
                                    </div>
                                    <div className="px-3.5 py-2.5 border-t border-[#E4E4E7] dark:border-[#23232A] flex items-center justify-between gap-2">
                                      <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] truncate">
                                        {t(img.captionKey)}
                                      </p>
                                      <Expand
                                        className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444] shrink-0 transition-colors"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  </motion.button>
                                ))}

                                {project.diagramType && (
                                  <div className="rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#272730] bg-white dark:bg-[#111115]">
                                    <ProjectArchitectureVisual type={project.diagramType} />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ) : project.diagramType ? (
                          <div className="pt-6 border-t border-[#E4E4E7] dark:border-[#23232A]">
                            <div className="rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#272730] bg-white dark:bg-[#111115]">
                              <ProjectArchitectureVisual type={project.diagramType} />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
