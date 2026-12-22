import type {
  CompetitionSlide,
  LanguageSkill,
  LearningTopic,
  ProjectItem,
  SkillGroup,
  WorkHistoryItem,
} from '../types/portfolio';
import { ASSETS } from './assets';

export const PROFILE_META = {
  brandName: 'SKY DEV',
  facebookName: 'Sukanya Leuthsakda',
  facebookUrl: 'https://www.facebook.com/olay.led/',
  whatsappDisplay: '020 28988476',
  whatsappUrl: 'https://wa.me/8562028988476',
  email: 'sukanya28988lsd@gmail.com',
  suayDuanUrl: 'https://suay-duan-laos.pages.dev/',
  suayDuanDisplay: 'suay-duan-laos.pages.dev',
  khuaAchipUrl: 'https://khua-achip.pages.dev/',
  internshipCompany: 'BCEL Bank',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'suay-duan-laos',
    titleKey: 'project.suayduan.title',
    subtitleKey: 'project.suayduan.subtitle',
    status: 'ongoing',
    statusLabelKey: 'project.suayduan.status',
    periodKey: 'project.suayduan.period',
    summaryKey: 'project.suayduan.summary',
    detailKeys: [
      'project.suayduan.d1',
      'project.suayduan.d2',
      'project.suayduan.d3',
    ],
    techStack: [
      { label: 'React 19 PWA', iconId: 'react' },
      { label: 'Tailwind CSS', iconId: 'tailwindcss' },
      { label: 'React Native Expo', iconId: 'expo' },
      { label: 'Go + Gin', iconId: 'go' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
    ],
    liveUrl: PROFILE_META.suayDuanUrl,
    liveUrlLabel: PROFILE_META.suayDuanDisplay,
    icon: ASSETS.suayDuanIcon,
    images: [
      {
        src: ASSETS.suayDuanHome,
        alt: 'Suay Duan Laos SOS home screen with GPS status, incident categories, and 191/190/195 hotlines',
        captionKey: 'project.suayduan.img1',
        orientation: 'portrait',
      },
      {
        src: ASSETS.suayDuanMap,
        alt: 'Suay Duan Laos live rescue dispatch map and 6-step tracker',
        captionKey: 'project.suayduan.img2',
        orientation: 'portrait',
      },
      {
        src: ASSETS.suayDuanNearby,
        alt: 'Suay Duan Laos nearby hospitals, police, and fire stations map',
        captionKey: 'project.suayduan.img3',
        orientation: 'portrait',
      },
      {
        src: ASSETS.suayDuanFirstAid,
        alt: 'Suay Duan Laos first-aid emergency guide with CPR and treatment categories',
        captionKey: 'project.suayduan.img4',
        orientation: 'portrait',
      },
      {
        src: ASSETS.suayDuanProfile,
        alt: 'Suay Duan Laos on-device emergency medical profile and contacts',
        captionKey: 'project.suayduan.img5',
        orientation: 'portrait',
      },
      {
        src: ASSETS.suayDuanIcon,
        alt: 'Suay Duan Laos official application icon',
        captionKey: 'project.suayduan.img6',
        orientation: 'square',
      },
    ],
  },
  {
    id: 'sella-shop',
    titleKey: 'project.sella.title',
    subtitleKey: 'project.sella.subtitle',
    status: 'ongoing',
    statusLabelKey: 'project.sella.status',
    periodKey: 'project.sella.period',
    summaryKey: 'project.sella.summary',
    detailKeys: ['project.sella.d1', 'project.sella.d2', 'project.sella.d3'],
    techStack: [
      { label: 'Nuxt', iconId: 'nuxt' },
      { label: 'Hono API', iconId: 'hono' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
    ],
    icon: ASSETS.sellaIcon,
    images: [
      {
        src: ASSETS.sellaLogo,
        alt: 'Sella Shop official logo - Sell Smarter. Grow Faster.',
        captionKey: 'project.sella.img1',
        orientation: 'logo',
      },
    ],
    diagramType: 'sella',
  },
  {
    id: 'kongthun',
    titleKey: 'project.kongthun.title',
    subtitleKey: 'project.kongthun.subtitle',
    status: 'ongoing',
    statusLabelKey: 'project.kongthun.status',
    periodKey: 'project.kongthun.period',
    summaryKey: 'project.kongthun.summary',
    detailKeys: ['project.kongthun.d1', 'project.kongthun.d2', 'project.kongthun.d3'],
    techStack: [
      { label: 'React', iconId: 'react' },
      { label: 'NestJS API', iconId: 'nestjs' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
    ],
    icon: ASSETS.kongthunLogo,
    images: [
      {
        src: ASSETS.kongthunLogin,
        alt: 'Kongthun Financial Operating System login interface for rotating savings and loan management',
        captionKey: 'project.kongthun.img1',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'haultrack',
    titleKey: 'project.haultrack.title',
    subtitleKey: 'project.haultrack.subtitle',
    status: 'ongoing',
    statusLabelKey: 'project.haultrack.status',
    periodKey: 'project.haultrack.period',
    summaryKey: 'project.haultrack.summary',
    detailKeys: ['project.haultrack.d1', 'project.haultrack.d2', 'project.haultrack.d3'],
    techStack: [
      { label: 'Nuxt', iconId: 'nuxt' },
      { label: 'TypeScript', iconId: 'typescript' },
      { label: 'NestJS API', iconId: 'nestjs' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
    ],
    icon: ASSETS.haultrackLogo,
    images: [],
    diagramType: 'haultrack',
  },
  {
    id: 'pos-system',
    titleKey: 'project.pos.title',
    subtitleKey: 'project.pos.subtitle',
    status: 'completed',
    statusLabelKey: 'project.pos.status',
    periodKey: 'project.pos.period',
    summaryKey: 'project.pos.summary',
    detailKeys: ['project.pos.d1', 'project.pos.d2', 'project.pos.d3'],
    techStack: [
      { label: 'Flutter', iconId: 'flutter' },
      { label: 'FastAPI', iconId: 'fastapi' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
      { label: 'Supabase', iconId: 'supabase' },
    ],
    icon: ASSETS.posLogo,
    images: [
      {
        src: ASSETS.posDashboard,
        alt: 'POS Restaurant customer order receipt and table QR code admin dashboard',
        captionKey: 'project.pos.img1',
        orientation: 'landscape',
      },
      {
        src: ASSETS.posLogin,
        alt: 'POS Restaurant staff authentication screen',
        captionKey: 'project.pos.img2',
        orientation: 'square',
      },
    ],
  },
  {
    id: 'dms-pro',
    titleKey: 'project.dms.title',
    subtitleKey: 'project.dms.subtitle',
    status: 'completed',
    statusLabelKey: 'project.dms.status',
    periodKey: 'project.dms.period',
    summaryKey: 'project.dms.summary',
    detailKeys: ['project.dms.d1', 'project.dms.d2', 'project.dms.d3'],
    techStack: [
      { label: 'React Web', iconId: 'react' },
      { label: 'React Native Expo', iconId: 'expo' },
      { label: 'Django REST', iconId: 'django' },
      { label: 'SQLite', iconId: 'sqlite' },
      { label: 'PostgreSQL', iconId: 'postgresql' },
    ],
    icon: ASSETS.dmsLogo,
    images: [
      {
        src: ASSETS.dmsDashboard,
        alt: 'DMS Pro all documents dashboard with search and category filters',
        captionKey: 'project.dms.img1',
        orientation: 'landscape',
      },
      {
        src: ASSETS.dmsLogo,
        alt: 'DMS Pro brand mark and folder icon',
        captionKey: 'project.dms.img2',
        orientation: 'square',
      },
    ],
  },
  {
    id: 'fx-exchange-bcel',
    titleKey: 'project.fx.title',
    subtitleKey: 'project.fx.subtitle',
    status: 'completed',
    statusLabelKey: 'project.fx.status',
    periodKey: 'project.fx.period',
    summaryKey: 'project.fx.summary',
    detailKeys: ['project.fx.d1', 'project.fx.d2', 'project.fx.d3'],
    techStack: [
      { label: 'Nuxt Web', iconId: 'nuxt' },
      { label: 'Hono API', iconId: 'hono' },
      { label: 'MariaDB', iconId: 'mariadb' },
      { label: 'Nginx', iconId: 'nginx' },
      { label: 'Linux', iconId: 'linux' },
    ],
    icon: ASSETS.fxLogo,
    images: [
      {
        src: ASSETS.fxLogin,
        alt: 'FX Limit System login screen for BCEL Bank internal exchange rate and monthly limit management',
        captionKey: 'project.fx.img1',
        orientation: 'landscape',
      },
    ],
    diagramType: 'fx',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    titleKey: 'skills.group.frontend',
    items: [
      { name: 'Svelte / SvelteKit', iconId: 'svelte' },
      { name: 'TypeScript', iconId: 'typescript' },
      { name: 'Tailwind CSS', iconId: 'tailwindcss' },
      { name: 'React', iconId: 'react' },
      { name: 'Nuxt', iconId: 'nuxt' },
      { name: 'Flutter', iconId: 'flutter' },
    ],
  },
  {
    index: '02.',
    titleKey: 'skills.group.backend',
    items: [
      { name: 'FastAPI', iconId: 'fastapi' },
      { name: 'Django', iconId: 'django' },
      { name: 'Hono', iconId: 'hono' },
      { name: 'NestJS', iconId: 'nestjs' },
    ],
  },
  {
    index: '03.',
    titleKey: 'skills.group.database',
    items: [
      { name: 'PostgreSQL', iconId: 'postgresql' },
      { name: 'MariaDB', iconId: 'mariadb', noteKey: 'skills.note.maria' },
      { name: 'Prisma', iconId: 'prisma' },
      { name: 'Drizzle', iconId: 'drizzle' },
      { name: 'Supabase', iconId: 'supabase' },
    ],
  },
  {
    index: '04.',
    titleKey: 'skills.group.devops',
    items: [
      { name: 'Docker', iconId: 'docker' },
      { name: 'Linux', iconId: 'linux', noteKey: 'skills.note.linux' },
      { name: 'Nginx', iconId: 'nginx' },
      { name: 'Git Auto-Deploy', iconId: 'git', noteKey: 'skills.note.git' },
    ],
  },
];

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    name: 'Rust',
    iconId: 'rust',
    detailKey: 'skills.learning.rust',
    subDetailKey: 'skills.learning.rust.sub',
  },
  {
    name: 'Go (Golang)',
    iconId: 'go',
    detailKey: 'skills.learning.go',
    subDetailKey: 'skills.learning.go.sub',
  },
  {
    name: 'React Native Expo',
    iconId: 'react',
    secondaryIconId: 'expo',
    detailKey: 'skills.learning.expo',
    subDetailKey: 'skills.learning.expo.sub',
  },
  {
    name: 'Kali via Ubuntu (WSL2)',
    iconId: 'kalilinux',
    secondaryIconId: 'ubuntu',
    detailKey: 'skills.learning.kali',
    subDetailKey: 'skills.learning.kali.sub',
  },
];

export const LANGUAGES: LanguageSkill[] = [
  { flag: 'lo', nameKey: 'skills.lang.lo', levelKey: 'skills.lang.lo.level' },
  { flag: 'en', nameKey: 'skills.lang.en', levelKey: 'skills.lang.en.level' },
  { flag: 'zh', nameKey: 'skills.lang.zh', levelKey: 'skills.lang.zh.level' },
];

export const COMPETITION_SLIDES: CompetitionSlide[] = [
  {
    id: 'toyota-pitch',
    src: ASSETS.toyotaPitch,
    alt: 'Sukanya Leuthsakda pitching problem analysis and statistics at Toyota Business Challenge 2026',
    tagKey: 'exp.comp.s1.tag',
    titleKey: 'exp.comp.s1.title',
    captionKey: 'exp.comp.s1.caption',
  },
  {
    id: 'toyota-demo',
    src: ASSETS.toyotaDemo,
    alt: 'Live stage presentation of Khua Achip Demo web application at Toyota Business Challenge 2026',
    tagKey: 'exp.comp.s2.tag',
    titleKey: 'exp.comp.s2.title',
    captionKey: 'exp.comp.s2.caption',
  },
  {
    id: 'toyota-award',
    src: ASSETS.toyotaAward,
    alt: 'Team and judges group photo on stage at Toyota Business Challenge 2026',
    tagKey: 'exp.comp.s3.tag',
    titleKey: 'exp.comp.s3.title',
    captionKey: 'exp.comp.s3.caption',
  },
];

export const OTHER_WORK_HISTORY: WorkHistoryItem[] = [
  {
    roleKey: 'exp.other.guard',
    durationKey: 'exp.other.guard.dur',
    icon: ASSETS.workGuardIcon,
    iconAlt: 'Security Guard icon',
    iconFit: 'contain',
  },
  {
    roleKey: 'exp.other.fuel',
    durationKey: 'exp.other.fuel.dur',
    icon: ASSETS.workFuelIcon,
    iconAlt: 'Fuel Station icon',
    iconFit: 'contain',
  },
  {
    roleKey: 'exp.other.hotel',
    durationKey: 'exp.other.hotel.dur',
    icon: ASSETS.workHotelIcon,
    iconAlt: 'Hotel Staff icon',
    iconFit: 'contain',
  },
  {
    roleKey: 'exp.other.bigc',
    durationKey: 'exp.other.bigc.dur',
    icon: ASSETS.workBigcIcon,
    iconAlt: 'BigC official logo',
    iconFit: 'cover',
  },
];
