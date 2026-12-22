import { Moon, Sun } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useTheme } from '../../theme/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('controls.theme.switchToLight') : t('controls.theme.switchToDark')}
      title={isDark ? t('controls.theme.switchToLight') : t('controls.theme.switchToDark')}
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] dark:border-[#242429] bg-white dark:bg-[#121216] text-[#111114] dark:text-[#F4F4F6] hover:border-[#DC2626] dark:hover:border-[#EF4444] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors shrink-0 cursor-pointer"
    >
      {isDark ? (
        <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
      ) : (
        <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
