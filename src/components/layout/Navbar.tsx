import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { SkyDevLogo } from '../brand/SkyDevLogo';
import { LanguageSelector } from '../controls/LanguageSelector';
import { ThemeToggle } from '../controls/ThemeToggle';

export function Navbar() {
  const { t } = useTranslation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems = [
    { href: '#projects', label: t('nav.projects') },
    { href: '#skills', label: t('nav.skills') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/90 dark:bg-[#08080A]/90 backdrop-blur-md border-b border-[#E4E4E7] dark:border-[#1E1E24] transition-colors">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[#DC2626] dark:bg-[#EF4444] origin-left"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="SKY DEV home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-md"
        >
          <SkyDevLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#111114] dark:hover:text-white hover:underline underline-offset-4 decoration-[#DC2626] dark:decoration-[#EF4444] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector align="right" />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] dark:border-[#242429] bg-white dark:bg-[#121216] text-[#111114] dark:text-white hover:border-[#DC2626] dark:hover:border-[#EF4444] transition-colors"
          >
            {mobileNavOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0E0E12] px-5 py-3 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="py-2.5 text-sm font-medium text-[#111114] dark:text-[#F4F4F6] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
