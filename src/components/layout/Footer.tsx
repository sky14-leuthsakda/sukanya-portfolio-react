import { PROFILE_META } from '../../data/portfolioData';
import { useTranslation } from '../../i18n/useTranslation';
import { BrandIcon } from '../common/BrandIcon';

export function Footer() {
  const { t } = useTranslation();

  const socialLinks = [
    {
      id: 'whatsapp' as const,
      href: PROFILE_META.whatsappUrl,
      label: `WhatsApp · ${PROFILE_META.whatsappDisplay}`,
      external: true,
    },
    {
      id: 'facebook' as const,
      href: PROFILE_META.facebookUrl,
      label: `Facebook · ${PROFILE_META.facebookName}`,
      external: true,
    },
    {
      id: 'gmail' as const,
      href: `mailto:${PROFILE_META.email}`,
      label: `Email · ${PROFILE_META.email}`,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E] py-8 transition-colors">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} {t('footer.rights')}
        </p>

        {/* Direct Contact Title + Icon-Only Action Links */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap">
            {t('contact.direct')}
          </span>
          <div className="flex items-center gap-2">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAFAFA] dark:bg-[#14141A] border border-[#E4E4E7] dark:border-[#24242C] hover:border-[#DC2626]/50 dark:hover:border-[#EF4444]/50 hover:-translate-y-0.5 transition-all"
              >
                <BrandIcon id={item.id} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
