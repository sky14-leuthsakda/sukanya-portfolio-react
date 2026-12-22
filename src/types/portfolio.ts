import type { BrandIconId } from '../components/common/BrandIcon';
import type { CountryFlagCode } from '../components/common/CountryFlag';
import type { TranslationKey } from '../i18n/translations';

export type Lang = 'lo' | 'en';
export type Theme = 'dark' | 'light';
export type ProjectCategory = 'all' | 'ongoing' | 'completed';
export type ProjectDiagramType = 'fx' | 'sella' | 'kongthun' | 'haultrack';

export interface ProjectImage {
  src: string;
  alt: string;
  captionKey: TranslationKey;
  orientation?: 'portrait' | 'landscape' | 'square' | 'logo';
}

export interface TechItem {
  label: string;
  iconId?: BrandIconId;
}

export interface ProjectItem {
  id: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  status: 'ongoing' | 'completed';
  statusLabelKey: TranslationKey;
  periodKey: TranslationKey;
  summaryKey: TranslationKey;
  detailKeys: TranslationKey[];
  techStack: TechItem[];
  liveUrl?: string;
  liveUrlLabel?: string;
  icon?: string;
  images: ProjectImage[];
  diagramType?: ProjectDiagramType;
}

export interface SkillGroup {
  index: string;
  titleKey: TranslationKey;
  items: Array<{
    name: string;
    iconId: BrandIconId;
    noteKey?: TranslationKey;
  }>;
}

export interface LearningTopic {
  name: string;
  iconId: BrandIconId;
  secondaryIconId?: BrandIconId;
  detailKey: TranslationKey;
  subDetailKey?: TranslationKey;
}

export interface LanguageSkill {
  flag: CountryFlagCode;
  nameKey: TranslationKey;
  levelKey: TranslationKey;
}

export interface CompetitionSlide {
  id: string;
  src: string;
  alt: string;
  tagKey: TranslationKey;
  titleKey: TranslationKey;
  captionKey: TranslationKey;
}

export interface WorkHistoryItem {
  roleKey: TranslationKey;
  durationKey: TranslationKey;
  icon: string;
  iconAlt: string;
  iconFit?: 'contain' | 'cover';
}

export type ModalState =
  | { type: 'closed' }
  | { type: 'cv' }
  | { type: 'project'; project: ProjectItem; imageIndex: number };
