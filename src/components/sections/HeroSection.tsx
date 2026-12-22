import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { useTranslation } from '../../i18n/useTranslation';
import { CompetitionCarousel3D } from '../common/CompetitionCarousel3D';
import { ResilientImage } from '../common/ResilientImage';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const HERO_AUTOPLAY_MS = 4200;

const HERO_PORTRAITS = [
  {
    id: 'outdoor',
    src: ASSETS.portrait,
    alt: 'Portrait of Sukanya Leuthsakda, Full-Stack Software Developer',
    positionClass: 'object-[50%_28%]',
  },
  {
    id: 'formal',
    src: ASSETS.navLogo,
    alt: 'Formal portrait of Sukanya Leuthsakda, SKY DEV',
    positionClass: 'object-[50%_15%]',
  },
  {
    id: 'garden',
    src: ASSETS.portraitGarden,
    alt: 'Full portrait of Sukanya Leuthsakda at traditional Lao wooden house',
    positionClass: 'object-[50%_40%]',
  },
] as const;

function getFanOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const { t } = useTranslation();
  const [portraitIndex, setPortraitIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPortraitIndex((prev) => (prev + 1) % HERO_PORTRAITS.length);
    }, HERO_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [portraitIndex]);

  return (
    <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E4E4E7] dark:border-[#1E1E24] overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[460px] h-[320px] rounded-full bg-[#DC2626]/[0.07] dark:bg-[#DC2626]/[0.14] blur-3xl"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Bio & Single CV Entry Point */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 sm:py-2">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="text-xs sm:text-[13px] text-[#52525B] dark:text-[#A1A1AA] pb-5 border-b border-[#E4E4E7] dark:border-[#1E1E24]"
              >
                <span className="font-semibold text-[#111114] dark:text-white">
                  {t('profile.name')}
                </span>
                <span className="mx-2 text-[#DC2626] dark:text-[#EF4444]" aria-hidden="true">
                  ·
                </span>
                <span>{t('profile.role')}</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.03, ease: EASE }}
                className="mt-7 text-[clamp(2.1rem,4vw,3.4rem)] font-bold tracking-tight text-[#111114] dark:text-white leading-[1.14] [text-wrap:balance]"
              >
                {t('hero.headline')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.06, ease: EASE }}
                className="mt-6 text-[15px] sm:text-base text-[#3F3F46] dark:text-[#C4C4CC] leading-[1.72] max-w-[62ch]"
              >
                {t('hero.lead')}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.09, ease: EASE }}
              className="mt-9 pt-7 border-t border-[#E4E4E7] dark:border-[#1E1E24] flex flex-nowrap items-center gap-2.5 sm:gap-3"
            >
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.14 }}
                href="#projects"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap min-w-0"
              >
                <span className="truncate">{t('hero.cta.projects')}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </motion.a>

              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.14 }}
                type="button"
                onClick={onOpenCvModal}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 text-sm font-semibold text-[#111114] dark:text-white bg-white dark:bg-[#141419] border border-[#D4D4D8] dark:border-[#2A2A32] hover:border-[#DC2626] dark:hover:border-[#EF4444] rounded-lg transition-colors whitespace-nowrap min-w-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#DC2626] dark:text-[#EF4444] shrink-0" aria-hidden="true" />
                <span className="truncate">{t('hero.cta.cv')}</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Centered 3-Card 3D Fan-Stacked Auto-Play Portrait Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.05, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div
              className="relative w-full max-w-[420px] h-[395px] sm:h-[450px] flex items-center justify-center select-none"
              style={{ perspective: '1250px' }}
            >
              {/* Soft Red Ambient Glow behind the 3D Fan */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[250px] h-[250px] rounded-full bg-[#DC2626]/[0.11] dark:bg-[#DC2626]/[0.2] blur-3xl"
              />

              {/* 3 Real Profile Photo 3D Fan Cards (Left Wing · Center Front · Right Wing) */}
              {HERO_PORTRAITS.map((slide, idx) => {
                const offset = getFanOffset(idx, portraitIndex, HERO_PORTRAITS.length);
                const isFront = offset === 0;

                return (
                  <motion.figure
                    key={slide.id}
                    role={isFront ? undefined : 'button'}
                    tabIndex={isFront ? undefined : 0}
                    aria-label={isFront ? undefined : slide.alt}
                    onClick={() => {
                      if (!isFront) setPortraitIndex(idx);
                    }}
                    onKeyDown={(e) => {
                      if (!isFront && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setPortraitIndex(idx);
                      }
                    }}
                    initial={false}
                    animate={{
                      x: isFront ? 0 : offset * 42,
                      y: isFront ? -6 : 12,
                      rotateZ: isFront ? 0 : offset * 9,
                      rotateY: isFront ? 0 : -offset * 15,
                      scale: isFront ? 1 : 0.89,
                      opacity: isFront ? 1 : 0.84,
                    }}
                    whileHover={
                      isFront
                        ? { y: -10, scale: 1.015 }
                        : { scale: 0.93, opacity: 0.96 }
                    }
                    transition={{
                      duration: 0.78,
                      ease: EASE,
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      transformOrigin: '50% 88%',
                      zIndex: isFront ? 25 : 12,
                    }}
                    className={`absolute w-[244px] sm:w-[292px] rounded-2xl overflow-hidden bg-white dark:bg-[#111115] flex flex-col will-change-transform ${
                      isFront
                        ? 'border border-[#DC2626]/45 dark:border-[#EF4444]/45 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.34)] dark:shadow-[0_28px_65px_-14px_rgba(220,38,38,0.28)]'
                        : 'border border-[#D4D4D8] dark:border-[#2A2A34] shadow-xl cursor-pointer'
                    }`}
                  >
                    <div className="relative w-full aspect-[3/4] bg-[#EFEFF2] dark:bg-[#16161C] overflow-hidden">
                      <ResilientImage
                        src={slide.src}
                        alt={slide.alt}
                        fallbackTitle="Sukanya Leuthsakda"
                        loading="eager"
                        className={`w-full h-full object-cover ${slide.positionClass}`}
                      />
                    </div>

                    <figcaption className="px-4 py-3 border-t border-[#E4E4E7] dark:border-[#23232A] bg-white dark:bg-[#111115] flex items-center justify-between gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      <span className="font-medium text-[#111114] dark:text-white truncate">
                        {t('profile.name')}
                      </span>
                      <span className="font-mono text-[11px] text-[#DC2626] dark:text-[#EF4444] font-semibold shrink-0">
                        SKY DEV
                      </span>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>

            {/* Minimal Auto-Play Progress Indicators (Zero Prev/Next/Pause Buttons) */}
            <div
              className="mt-4 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Portrait cards"
            >
              {HERO_PORTRAITS.map((slide, idx) => {
                const active = idx === portraitIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={slide.alt}
                    onClick={() => setPortraitIndex(idx)}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-9 bg-[#DC2626]/25 dark:bg-[#EF4444]/25'
                        : 'w-2.5 bg-[#D4D4D8] dark:bg-[#32323D] hover:bg-[#A1A1AA]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        key={portraitIndex}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: HERO_AUTOPLAY_MS / 1000,
                          ease: 'linear',
                        }}
                        className="absolute inset-y-0 left-0 bg-[#DC2626] dark:bg-[#EF4444] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Competition 3D Showcase directly below Hero & Main Portrait */}
        <CompetitionCarousel3D />
      </div>
    </section>
  );
}
