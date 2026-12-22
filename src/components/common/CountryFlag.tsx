export type CountryFlagCode = 'lo' | 'en' | 'zh';

interface CountryFlagProps {
  code: CountryFlagCode;
  className?: string;
  label?: string;
}

export function CountryFlag({
  code,
  className = 'w-5 h-3.5',
  label,
}: CountryFlagProps) {
  const sharedProps = {
    viewBox: '0 0 28 20',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    role: label ? ('img' as const) : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    className: `${className} rounded-[2px] shrink-0 ring-1 ring-black/10 dark:ring-white/15`,
  };

  if (code === 'lo') {
    return (
      <svg {...sharedProps}>
        <rect width="28" height="20" fill="#CE1126" />
        <rect y="5" width="28" height="10" fill="#002868" />
        <circle cx="14" cy="10" r="3.6" fill="#FFFFFF" />
      </svg>
    );
  }

  if (code === 'en') {
    return (
      <svg {...sharedProps}>
        <rect width="28" height="20" fill="#012169" />
        <path d="M0 0L28 20M28 0L0 20" stroke="#FFFFFF" strokeWidth="3.6" />
        <path d="M0 0L28 20M28 0L0 20" stroke="#C8102E" strokeWidth="1.8" />
        <path d="M14 0V20M0 10H28" stroke="#FFFFFF" strokeWidth="5.4" />
        <path d="M14 0V20M0 10H28" stroke="#C8102E" strokeWidth="3.2" />
      </svg>
    );
  }

  // China flag (5-star red flag)
  return (
    <svg {...sharedProps}>
      <rect width="28" height="20" fill="#DE2910" />
      <polygon
        points="5.2,2.4 5.9,4.5 8.1,4.5 6.3,5.8 7.0,7.9 5.2,6.6 3.4,7.9 4.1,5.8 2.3,4.5 4.5,4.5"
        fill="#FFDE00"
      />
      <polygon
        points="10.2,1.6 10.5,2.4 11.3,2.4 10.6,2.9 10.9,3.7 10.2,3.2 9.5,3.7 9.8,2.9 9.1,2.4 9.9,2.4"
        fill="#FFDE00"
      />
      <polygon
        points="12.1,3.6 12.4,4.4 13.2,4.4 12.5,4.9 12.8,5.7 12.1,5.2 11.4,5.7 11.7,4.9 11.0,4.4 11.8,4.4"
        fill="#FFDE00"
      />
      <polygon
        points="12.1,6.4 12.4,7.2 13.2,7.2 12.5,7.7 12.8,8.5 12.1,8.0 11.4,8.5 11.7,7.7 11.0,7.2 11.8,7.2"
        fill="#FFDE00"
      />
      <polygon
        points="10.2,8.4 10.5,9.2 11.3,9.2 10.6,9.7 10.9,10.5 10.2,10.0 9.5,10.5 9.8,9.7 9.1,9.2 9.9,9.2"
        fill="#FFDE00"
      />
    </svg>
  );
}
