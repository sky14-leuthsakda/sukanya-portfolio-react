import { ASSETS } from '../../data/assets';
import { ResilientImage } from '../common/ResilientImage';

export function SkyDevLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span className="w-8 h-8 rounded-full overflow-hidden shrink-0">
        <ResilientImage
          src={ASSETS.navLogo}
          alt="SKY DEV — Sukanya Leuthsakda"
          fallbackTitle="SKY"
          loading="eager"
          className="w-full h-full object-cover object-top"
        />
      </span>
      <span className="font-display text-base sm:text-lg font-extrabold tracking-tight leading-none">
        <span className="text-[#DC2626] dark:text-[#EF4444]">SKY</span>{' '}
        <span className="text-[#111114] dark:text-white">DEV</span>
      </span>
    </span>
  );
}
