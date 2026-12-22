import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { COMPETITION_SLIDES, PROFILE_META } from '../../data/portfolioData';
import { useTranslation } from '../../i18n/useTranslation';
import { ResilientImage } from './ResilientImage';

const AUTOPLAY_MS = 4200;
const EASE = [0.16, 1, 0.3, 1] as const;

function getCircularOffset(index: number, active: number, length: number): number {
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function CompetitionCarousel3D() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const count = COMPETITION_SLIDES.length;
  const isPlaying = lightboxIndex === null;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  // Automatic 3D Carousel sliding
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, goNext, activeIndex]);

  // Fullscreen keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % count));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + count) % count
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, count]);

  const activeSlide = COMPETITION_SLIDES[activeIndex];

  return (
    <div id="competition" className="mt-12 sm:mt-16 pt-10 border-t border-[#E4E4E7] dark:border-[#1E1E24]">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111114] dark:text-white [text-wrap:balance]">
            {t('exp.comp.title')}
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-2 leading-relaxed">
            {t('exp.comp.summary')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto shrink-0">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.14 }}
            href={PROFILE_META.khuaAchipUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <ResilientImage
              src={ASSETS.khuaAchipLogo}
              alt="Khua Achip logo"
              className="w-4 h-4 object-contain shrink-0"
            />
            <span>{t('exp.comp.openDemo')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.a>
        </div>
      </div>

      {/* 3D Perspective Coverflow Stage */}
      <div className="relative rounded-2xl border border-[#E4E4E7] dark:border-[#23232A] bg-gradient-to-b from-[#F4F4F6] via-[#FAFAFA] to-[#F4F4F6] dark:from-[#0E0E12] dark:via-[#121218] dark:to-[#0C0C10] px-3 sm:px-6 pt-8 pb-6 overflow-hidden select-none">
        {/* Subtle Red Ambient Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[220px] rounded-full bg-[#DC2626]/[0.09] dark:bg-[#DC2626]/[0.16] blur-3xl"
        />

        <div
          className="relative h-[280px] sm:h-[380px] lg:h-[430px] w-full flex items-center justify-center"
          style={{ perspective: '1250px' }}
        >
          {COMPETITION_SLIDES.map((slide, idx) => {
            const offset = getCircularOffset(idx, activeIndex, count);
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;

            return (
              <motion.div
                key={slide.id}
                role="button"
                tabIndex={0}
                aria-label={t(slide.titleKey)}
                onClick={() => {
                  if (isCenter) {
                    setLightboxIndex(idx);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCenter) {
                      setLightboxIndex(idx);
                    } else {
                      setActiveIndex(idx);
                    }
                  }
                }}
                animate={{
                  x: isCenter ? '0%' : isLeft ? '-48%' : isRight ? '48%' : '0%',
                  scale: isCenter ? 1 : 0.8,
                  rotateY: isCenter ? 0 : isLeft ? 28 : isRight ? -28 : 0,
                  z: isCenter ? 40 : -110,
                  opacity: isCenter ? 1 : 0.5,
                }}
                whileHover={
                  isCenter
                    ? { scale: 1.015, y: -4 }
                    : { opacity: 0.78, scale: 0.83 }
                }
                transition={{
                  duration: 0.6,
                  ease: EASE,
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: isCenter ? 30 : 10,
                }}
                className={`absolute w-[88%] sm:w-[70%] lg:w-[60%] max-w-[660px] aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
                  isCenter
                    ? 'border border-[#DC2626]/50 dark:border-[#EF4444]/50 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.45)] dark:shadow-[0_28px_65px_-14px_rgba(220,38,38,0.28)]'
                    : 'border border-[#D4D4D8] dark:border-[#2A2A34] shadow-xl'
                }`}
              >
                <ResilientImage
                  src={slide.src}
                  alt={slide.alt}
                  fallbackTitle={t(slide.titleKey)}
                  className="w-full h-full object-cover"
                />

                {/* Gradient Footer Inside 3D Card */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/55 to-transparent px-4 sm:px-6 pt-12 pb-4 sm:pb-5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-sans text-xs font-semibold text-[#FCA5A5] tracking-normal">
                      {t(slide.tagKey)}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                      {t(slide.titleKey)}
                    </p>
                    <p className="text-xs text-white/80 line-clamp-1 mt-0.5 hidden sm:block">
                      {t(slide.captionKey)}
                    </p>
                  </div>

                  {isCenter && (
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs text-white border border-white/20 shrink-0">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Progress Indicators */}
        <div className="relative z-40 mt-5 flex flex-col items-center gap-3">
          <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] text-center sm:hidden">
            {t(activeSlide.captionKey)}
          </p>

          <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Competition slides">
            {COMPETITION_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={t(slide.titleKey)}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all cursor-pointer ${
                    isActive
                      ? 'w-10 bg-[#DC2626]/25 dark:bg-[#EF4444]/25'
                      : 'w-2.5 bg-[#D4D4D8] dark:bg-[#2E2E38] hover:bg-[#A1A1AA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${activeIndex}-${isPlaying ? 'play' : 'pause'}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: isPlaying ? AUTOPLAY_MS / 1000 : 0.2,
                        ease: 'linear',
                      }}
                      className="absolute inset-y-0 left-0 bg-[#DC2626] dark:bg-[#EF4444] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Competition Photos */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(COMPETITION_SLIDES[lightboxIndex].titleKey)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#25252D] rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E4E4E7] dark:border-[#23232A]">
                <div className="min-w-0">
                  <p className="font-sans text-xs font-semibold text-[#DC2626] dark:text-[#EF4444]">
                    {t(COMPETITION_SLIDES[lightboxIndex].tagKey)}
                  </p>
                  <h4 className="text-base font-bold text-[#111114] dark:text-white truncate">
                    {t(COMPETITION_SLIDES[lightboxIndex].titleKey)}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={t('modal.close')}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111114] dark:hover:text-white hover:bg-[#F4F4F5] dark:hover:bg-[#1C1C23] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#09090B] flex items-center justify-center p-3 sm:p-5">
                <ResilientImage
                  src={COMPETITION_SLIDES[lightboxIndex].src}
                  alt={COMPETITION_SLIDES[lightboxIndex].alt}
                  className="max-h-[70vh] w-auto rounded-lg object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + count) % count)
                  }
                  aria-label={t('modal.prevImage')}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 dark:bg-[#18181E]/95 border border-[#E4E4E7] dark:border-[#2D2D36] text-[#111114] dark:text-white hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % count)}
                  aria-label={t('modal.nextImage')}
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 dark:bg-[#18181E]/95 border border-[#E4E4E7] dark:border-[#2D2D36] text-[#111114] dark:text-white hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 py-3.5 border-t border-[#E4E4E7] dark:border-[#23232A] flex items-center justify-between gap-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span>{t(COMPETITION_SLIDES[lightboxIndex].captionKey)}</span>
                <span className="font-mono tabular-nums shrink-0">
                  {lightboxIndex + 1} / {count}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
