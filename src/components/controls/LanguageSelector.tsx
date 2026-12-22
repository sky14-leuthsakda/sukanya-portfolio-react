import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Globe } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import type { Lang } from '../../types/portfolio';
import { CountryFlag } from '../common/CountryFlag';

export function LanguageSelector({ align = 'right' }: { align?: 'left' | 'right' }) {
  const { lang, setLang, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const options: Array<{ code: Lang; label: string }> = [
    { code: 'lo', label: t('controls.lang.lo') },
    { code: 'en', label: t('controls.lang.en') },
  ];

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('controls.lang.select')}
        title={t('controls.lang.select')}
        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] dark:border-[#242429] bg-white dark:bg-[#121216] text-[#111114] dark:text-[#F4F4F6] hover:border-[#DC2626] dark:hover:border-[#EF4444] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors shrink-0 cursor-pointer"
      >
        <Globe className="w-[18px] h-[18px]" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t('controls.lang.select')}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute mt-2 w-44 rounded-xl border border-[#E4E4E7] dark:border-[#27272E] bg-white dark:bg-[#121216] shadow-lg overflow-hidden z-50 ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            <div className="p-1.5 flex flex-col gap-0.5">
              {options.map((opt) => {
                const active = opt.code === lang;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLang(opt.code);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#DC2626]/10 dark:bg-[#DC2626]/20 text-[#DC2626] dark:text-[#FCA5A5]'
                        : 'text-[#111114] dark:text-[#E4E4E7] hover:bg-[#F4F4F5] dark:hover:bg-[#1C1C22]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <CountryFlag code={opt.code} />
                      <span>{opt.label}</span>
                    </span>
                    {active && (
                      <Check
                        className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#EF4444] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
