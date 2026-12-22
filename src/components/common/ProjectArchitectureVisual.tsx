import {
  BarChart3,
  Bot,
  Calculator,
  CalendarClock,
  Database,
  FileSpreadsheet,
  Fuel,
  GitBranch,
  Layers,
  Monitor,
  Navigation,
  PackageCheck,
  ReceiptText,
  Server,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import type { TranslationKey } from '../../i18n/translations';
import type { ProjectDiagramType } from '../../types/portfolio';

interface DiagramNode {
  step: string;
  title: string;
  subKey: TranslationKey;
  Icon: LucideIcon;
}

interface DiagramSpec {
  titleKey: TranslationKey;
  badge: string;
  footerTokens: [string, string, string];
  nodes: DiagramNode[];
}

const DIAGRAM_SPECS: Record<ProjectDiagramType, DiagramSpec> = {
  sella: {
    titleKey: 'diagram.sella.title',
    badge: 'Nuxt · Hono · PostgreSQL',
    footerTokens: ['Nuxt Web', 'Hono API', 'PostgreSQL'],
    nodes: [
      { step: '01', title: 'Chatbot 24/7', subKey: 'diagram.sella.n1', Icon: Bot },
      { step: '02', title: 'Order & Stock', subKey: 'diagram.sella.n2', Icon: PackageCheck },
      { step: '03', title: 'Logistics', subKey: 'diagram.sella.n3', Icon: Truck },
      { step: '04', title: 'Analytics', subKey: 'diagram.sella.n4', Icon: BarChart3 },
    ],
  },
  kongthun: {
    titleKey: 'diagram.kongthun.title',
    badge: 'Localhost · Ledger',
    footerTokens: ['Mae Houay', 'Louk Houay', 'Auto Balance'],
    nodes: [
      { step: '01', title: 'Organizer', subKey: 'diagram.kongthun.n1', Icon: Users },
      { step: '02', title: 'Schedules', subKey: 'diagram.kongthun.n2', Icon: CalendarClock },
      { step: '03', title: 'Calculations', subKey: 'diagram.kongthun.n3', Icon: Calculator },
      { step: '04', title: 'Statements', subKey: 'diagram.kongthun.n4', Icon: FileSpreadsheet },
    ],
  },
  haultrack: {
    titleKey: 'diagram.haultrack.title',
    badge: 'Nuxt TS · NestJS · PostgreSQL',
    footerTokens: ['Nuxt TS', 'NestJS API', 'PostgreSQL'],
    nodes: [
      { step: '01', title: 'Trip Tracking', subKey: 'diagram.haultrack.n1', Icon: Navigation },
      { step: '02', title: 'Load Volume', subKey: 'diagram.haultrack.n2', Icon: Layers },
      { step: '03', title: 'Fuel & Wages', subKey: 'diagram.haultrack.n3', Icon: Fuel },
      { step: '04', title: 'Accounting', subKey: 'diagram.haultrack.n4', Icon: ReceiptText },
    ],
  },
  fx: {
    titleKey: 'diagram.fx.title',
    badge: 'Nuxt · Hono · MariaDB · Linux',
    footerTokens: ['Nuxt + Hono', 'MariaDB Proc', 'Nginx Linux'],
    nodes: [
      { step: '01', title: 'Nuxt Frontend', subKey: 'diagram.fx.n1', Icon: Monitor },
      { step: '02', title: 'Hono API', subKey: 'diagram.fx.n2', Icon: Server },
      { step: '03', title: 'MariaDB Procedures', subKey: 'diagram.fx.n3', Icon: Database },
      { step: '04', title: 'Nginx · Linux VPS', subKey: 'diagram.fx.n4', Icon: GitBranch },
    ],
  },
};

export function ProjectArchitectureVisual({
  type,
}: {
  type: ProjectDiagramType;
}) {
  const { t } = useTranslation();
  const spec = DIAGRAM_SPECS[type];

  return (
    <div className="w-full h-full min-h-[260px] bg-[#F4F4F6] dark:bg-[#0D0D10] p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-4 border-b border-[#E4E4E7] dark:border-[#232329] pb-3">
        <span className="text-xs font-semibold text-[#111114] dark:text-[#F4F4F6] truncate">
          {t(spec.titleKey)}
        </span>
        <span className="font-mono text-[11px] text-[#71717A] dark:text-[#A1A1AA] whitespace-nowrap shrink-0 tabular-nums">
          {spec.badge}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 my-4">
        {spec.nodes.map(({ step, title, subKey, Icon }) => (
          <div
            key={step}
            className="bg-white dark:bg-[#141419] border border-[#E4E4E7] dark:border-[#24242C] rounded-lg p-3 flex flex-col gap-1.5 transition-colors hover:border-[#DC2626]/60 dark:hover:border-[#EF4444]/60"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-[#DC2626] dark:text-[#EF4444] tabular-nums">
                {step}
              </span>
              <Icon
                className="w-3.5 h-3.5 text-[#71717A] dark:text-[#A1A1AA] shrink-0"
                aria-hidden="true"
              />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#111114] dark:text-white leading-snug">
              {title}
            </p>
            <p className="text-[11px] sm:text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              {t(subKey)}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#52525B] dark:text-[#A1A1AA] border-t border-[#E4E4E7] dark:border-[#232329] pt-3">
        <span>{spec.footerTokens[0]}</span>
        <span aria-hidden="true" className="text-[#DC2626] dark:text-[#EF4444]">
          →
        </span>
        <span>{spec.footerTokens[1]}</span>
        <span aria-hidden="true" className="text-[#DC2626] dark:text-[#EF4444]">
          →
        </span>
        <span className="text-[#111114] dark:text-white font-semibold">
          {spec.footerTokens[2]}
        </span>
      </div>
    </div>
  );
}
