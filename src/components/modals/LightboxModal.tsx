import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  X,
} from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { useTranslation } from '../../i18n/useTranslation';
import type { ModalState } from '../../types/portfolio';
import { BrandIcon } from '../common/BrandIcon';
import { ProjectArchitectureVisual } from '../common/ProjectArchitectureVisual';
import { ResilientImage } from '../common/ResilientImage';

interface LightboxModalProps {
  modal: ModalState;
  onClose: () => void;
  onChangeProjectImage: (index: number) => void;
}

export function LightboxModal({
  modal,
  onClose,
  onChangeProjectImage,
}: LightboxModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (modal.type === 'closed') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (modal.type === 'project' && modal.project.images.length > 1) {
        if (e.key === 'ArrowRight') {
          onChangeProjectImage((modal.imageIndex + 1) % modal.project.images.length);
        } else if (e.key === 'ArrowLeft') {
          onChangeProjectImage(
            (modal.imageIndex - 1 + modal.project.images.length) %
              modal.project.images.length
          );
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, onClose, onChangeProjectImage]);

  return (
    <AnimatePresence>
      {modal.type !== 'closed' && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={
            modal.type === 'cv'
              ? 'Sukanya Leuthsakda — CV'
              : t(modal.project.titleKey)
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          {modal.type === 'cv' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-[#111115] rounded-2xl border border-[#E4E4E7] dark:border-[#25252D] w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E4E4E7] dark:border-[#23232A]">
                <h3 className="text-base font-semibold text-[#111114] dark:text-white truncate">
                  Sukanya Leuthsakda — CV
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={ASSETS.cvImage}
                    download="Sukanya_Leuthsakda_CV.jpeg"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('cv.download')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111114] dark:text-white bg-[#F4F4F5] dark:bg-[#1C1C23] hover:bg-[#E4E4E7] dark:hover:bg-[#272730] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('cv.print')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t('modal.close')}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111114] dark:hover:text-white hover:bg-[#F4F4F5] dark:hover:bg-[#1C1C23] transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto bg-[#F4F4F6] dark:bg-[#09090B] p-4 sm:p-8 flex justify-center">
                <ResilientImage
                  src={ASSETS.cvImage}
                  alt="Sukanya Leuthsakda full curriculum vitae"
                  fallbackTitle="Sukanya Leuthsakda CV"
                  className="w-full max-w-2xl h-auto rounded-lg border border-[#E4E4E7] dark:border-[#23232A] bg-white"
                />
              </div>
            </motion.div>
          ) : (
            (() => {
              const { project, imageIndex } = modal;
              const activeImage = project.images[imageIndex];
              const hasMultiple = project.images.length > 1;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white dark:bg-[#111115] rounded-2xl border border-[#E4E4E7] dark:border-[#25252D] w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E4E4E7] dark:border-[#23232A]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        <span className="text-[#DC2626] dark:text-[#EF4444] font-medium">
                          {t(project.statusLabelKey)}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#111114] dark:text-white truncate mt-0.5">
                        {t(project.titleKey)}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('modal.close')}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111114] dark:hover:text-white hover:bg-[#F4F4F5] dark:hover:bg-[#1C1C23] transition-colors shrink-0 cursor-pointer"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-7 bg-[#F4F4F6] dark:bg-[#0B0B0E] p-5 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[#E4E4E7] dark:border-[#23232A]">
                      {activeImage ? (
                        <>
                          <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
                            <ResilientImage
                              src={activeImage.src}
                              alt={activeImage.alt}
                              fallbackTitle={t(project.titleKey)}
                              className={
                                activeImage.orientation === 'portrait'
                                  ? 'max-h-[460px] w-auto rounded-xl border border-[#D4D4D8] dark:border-[#27272E] bg-white object-contain'
                                  : activeImage.orientation === 'square'
                                  ? 'max-h-[340px] w-auto rounded-xl border border-[#D4D4D8] dark:border-[#27272E] bg-white object-contain'
                                  : 'w-full max-h-[440px] rounded-xl border border-[#D4D4D8] dark:border-[#27272E] bg-white object-contain'
                              }
                            />

                            {hasMultiple && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onChangeProjectImage(
                                      (imageIndex - 1 + project.images.length) %
                                        project.images.length
                                    )
                                  }
                                  aria-label={t('modal.prevImage')}
                                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 dark:bg-[#18181E]/95 border border-[#E4E4E7] dark:border-[#2D2D36] text-[#111114] dark:text-white hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onChangeProjectImage(
                                      (imageIndex + 1) % project.images.length
                                    )
                                  }
                                  aria-label={t('modal.nextImage')}
                                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 dark:bg-[#18181E]/95 border border-[#E4E4E7] dark:border-[#2D2D36] text-[#111114] dark:text-white hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                                </button>
                              </>
                            )}
                          </div>

                          <div className="flex flex-col gap-3">
                            <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                              {t(activeImage.captionKey)}
                            </p>
                            {hasMultiple && (
                              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E4E4E7] dark:border-[#23232A]">
                                <div className="flex flex-wrap items-center gap-2">
                                  {project.images.map((img, idx) => (
                                    <button
                                      key={img.src}
                                      type="button"
                                      onClick={() => onChangeProjectImage(idx)}
                                      className={`h-11 w-11 rounded-lg overflow-hidden border transition-all cursor-pointer shrink-0 ${
                                        idx === imageIndex
                                          ? 'border-[#DC2626] dark:border-[#EF4444] ring-2 ring-[#DC2626]/25'
                                          : 'border-[#D4D4D8] dark:border-[#27272E] opacity-65 hover:opacity-100'
                                      }`}
                                    >
                                      <ResilientImage
                                        src={img.src}
                                        alt={img.alt}
                                        className="w-full h-full object-cover object-top"
                                      />
                                    </button>
                                  ))}
                                </div>
                                <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA] tabular-nums whitespace-nowrap shrink-0">
                                  {imageIndex + 1} / {project.images.length}
                                </span>
                              </div>
                            )}
                          </div>
                        </>
                      ) : project.diagramType ? (
                        <ProjectArchitectureVisual type={project.diagramType} />
                      ) : null}
                    </div>

                    <div className="lg:col-span-5 p-6 flex flex-col gap-6">
                      <p className="text-sm text-[#111114] dark:text-[#E4E4E7] leading-relaxed">
                        {t(project.summaryKey)}
                      </p>

                      <div className="border-t border-[#E4E4E7] dark:border-[#23232A] pt-5">
                        <h4 className="text-xs font-semibold text-[#111114] dark:text-white mb-3">
                          {t('modal.highlights')}
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[#3F3F46] dark:text-[#B4B4BE] leading-relaxed">
                          {project.detailKeys.map((detailKey, idx) => (
                            <li key={detailKey} className="flex items-start gap-2.5">
                              <span className="font-mono text-xs text-[#DC2626] dark:text-[#EF4444] mt-0.5 tabular-nums">
                                0{idx + 1}.
                              </span>
                              <span>{t(detailKey)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {project.techStack.some((tech) => tech.iconId) && (
                        <div className="border-t border-[#E4E4E7] dark:border-[#23232A] pt-5">
                          <h4 className="text-xs font-semibold text-[#111114] dark:text-white mb-3">
                            {t('modal.techStack')}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2">
                            {project.techStack.map((tech) =>
                              tech.iconId ? (
                                <span
                                  key={tech.label}
                                  title={tech.label}
                                  aria-label={tech.label}
                                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F4F4F6] dark:bg-[#18181F] border border-[#E4E4E7] dark:border-[#272730]"
                                >
                                  <BrandIcon id={tech.iconId} className="w-4 h-4" />
                                </span>
                              ) : null
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })()
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
