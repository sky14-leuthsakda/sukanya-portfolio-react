import { motion } from 'motion/react';
import { ASSETS } from '../../data/assets';
import {
  LANGUAGES,
  LEARNING_TOPICS,
  OTHER_WORK_HISTORY,
  PROFILE_META,
  SKILL_GROUPS,
} from '../../data/portfolioData';
import { useTranslation } from '../../i18n/useTranslation';
import { BrandIcon } from '../common/BrandIcon';
import { CountryFlag } from '../common/CountryFlag';
import { ResilientImage } from '../common/ResilientImage';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SkillsExperienceSection() {
  const { t } = useTranslation();

  const internshipBullets = [
    t('exp.internship.b1'),
    t('exp.internship.b2'),
    t('exp.internship.b3'),
  ];

  return (
    <>
      {/* Skills & Engineering Stack with Simple Icons */}
      <section
        id="skills"
        className="py-20 sm:py-24 border-b border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="pb-10 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
            <h2 className="max-w-2xl text-2xl sm:text-3xl font-bold tracking-tight text-[#111114] dark:text-white [text-wrap:balance]">
              {t('skills.heading')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.2, delay: idx * 0.04, ease: EASE }}
                className={`py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 border-b sm:border-b-0 border-[#E4E4E7] dark:border-[#1E1E24] last:border-b-0 ${
                  idx % 2 === 1 ? 'sm:border-l lg:border-l' : ''
                } ${idx >= 2 ? 'sm:border-t lg:border-t-0 lg:border-l' : ''}`}
              >
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="font-mono text-xs font-semibold text-[#DC2626] dark:text-[#EF4444] tabular-nums">
                    {group.index}
                  </span>
                  <h3 className="text-base font-semibold text-[#111114] dark:text-white">
                    {t(group.titleKey)}
                  </h3>
                </div>

                <ul className="space-y-3.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="inline-flex items-center gap-2.5 font-medium text-[#111114] dark:text-[#E4E4E7] min-w-0">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F4F4F6] dark:bg-[#16161C] border border-[#E4E4E7] dark:border-[#24242C] shrink-0">
                          <BrandIcon id={item.iconId} className="w-4 h-4" />
                        </span>
                        <span className="truncate">{item.name}</span>
                      </span>
                      {item.noteKey && (
                        <span className="text-[11px] text-[#71717A] dark:text-[#9A9AA6] text-right shrink-0">
                          {t(item.noteKey)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Learning & Languages (Flags) Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-stretch">
            <div className="lg:col-span-8 flex flex-col">
              <h3 className="text-sm font-semibold text-[#111114] dark:text-white mb-4">
                {t('skills.learning.heading')}
              </h3>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LEARNING_TOPICS.map((topic) => (
                  <div
                    key={topic.name}
                    className="p-4 rounded-xl bg-[#FAFAFA] dark:bg-[#121216] border border-[#E4E4E7] dark:border-[#23232A] flex items-center gap-3"
                  >
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-[#18181F] border border-[#E4E4E7] dark:border-[#272730]">
                        <BrandIcon id={topic.iconId} className="w-4 h-4" />
                      </span>
                      {topic.secondaryIconId && (
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-[#18181F] border border-[#E4E4E7] dark:border-[#272730]">
                          <BrandIcon id={topic.secondaryIconId} className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#111114] dark:text-white leading-snug">
                        {t(topic.detailKey)}
                      </p>
                      {topic.subDetailKey && (
                        <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-0.5 leading-snug">
                          {t(topic.subDetailKey)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col">
              <h3 className="text-sm font-semibold text-[#111114] dark:text-white mb-4">
                {t('skills.languages.heading')}
              </h3>
              <div className="flex-1 flex flex-col bg-[#FAFAFA] dark:bg-[#121216] border border-[#E4E4E7] dark:border-[#23232A] rounded-xl divide-y divide-[#E4E4E7] dark:divide-[#23232A]">
                {LANGUAGES.map((item) => (
                  <div
                    key={item.nameKey}
                    className="flex-1 flex items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CountryFlag
                        code={item.flag}
                        label={t(item.nameKey)}
                        className="w-8 h-5.5 shrink-0"
                      />
                      <span className="text-sm font-semibold text-[#111114] dark:text-white truncate">
                        {t(item.nameKey)}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap shrink-0">
                      {t(item.levelKey)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience, Education & Toyota Competition 3D Showcase */}
      <section
        id="experience"
        className="py-20 sm:py-24 border-b border-[#E4E4E7] dark:border-[#1E1E24]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="pb-10 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
            <h2 className="max-w-2xl text-2xl sm:text-3xl font-bold tracking-tight text-[#111114] dark:text-white [text-wrap:balance]">
              {t('exp.heading')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10">
            {/* Internship & Education with Official Logos */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <h3 className="text-sm font-semibold text-[#111114] dark:text-white mb-4">
                  {t('exp.internship.section')}
                </h3>

                <div className="bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#23232A] rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E4E4E7] dark:border-[#23232A]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-[#E4E4E7] dark:border-[#272730] p-0.5 shrink-0 flex items-center justify-center">
                        <ResilientImage
                          src={ASSETS.bcelLogo}
                          alt="BCEL Bank official logo"
                          className="w-full h-full object-contain rounded-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-[#111114] dark:text-white">
                          {t('exp.internship.role')}
                        </h3>
                        <p className="text-sm font-medium text-[#DC2626] dark:text-[#EF4444] mt-0.5">
                          {PROFILE_META.internshipCompany}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap shrink-0 tabular-nums">
                      {t('exp.internship.duration')}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-[#3F3F46] dark:text-[#B4B4BE] leading-relaxed">
                    {internshipBullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[#DC2626] dark:text-[#EF4444] mt-0.5 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.22, delay: 0.05, ease: EASE }}
              >
                <h3 className="text-sm font-semibold text-[#111114] dark:text-white mb-4">
                  {t('exp.edu.section')}
                </h3>

                <div className="bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#23232A] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-white border border-[#E4E4E7] dark:border-[#272730] p-1 shrink-0 flex items-center justify-center">
                      <ResilientImage
                        src={ASSETS.nuolLogo}
                        alt="National University of Laos official logo"
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-[#111114] dark:text-white">
                        {t('exp.edu.institution')}
                      </h3>
                      <p className="text-sm font-medium text-[#18181B] dark:text-[#E4E4E7] mt-1">
                        {t('exp.edu.faculty')}
                      </p>
                      <p className="text-sm font-medium text-[#3F3F46] dark:text-[#D4D4D8] mt-0.5">
                        {t('exp.edu.major')}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#DC2626] dark:text-[#EF4444] font-medium whitespace-nowrap shrink-0 tabular-nums">
                    {t('exp.edu.period')}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Other Work Experience */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.22, delay: 0.08, ease: EASE }}
              className="lg:col-span-5"
            >
              <h3 className="text-sm font-semibold text-[#111114] dark:text-white mb-4">
                {t('exp.other.section')}
              </h3>

              <div className="bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#23232A] rounded-2xl overflow-hidden divide-y divide-[#E4E4E7] dark:divide-[#23232A]">
                {OTHER_WORK_HISTORY.map((item) => (
                  <div
                    key={item.roleKey}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl overflow-hidden bg-white border border-[#E4E4E7] dark:border-[#272730] shrink-0 flex items-center justify-center ${
                          item.iconFit === 'cover' ? '' : 'p-1'
                        }`}
                      >
                        <ResilientImage
                          src={item.icon}
                          alt={item.iconAlt}
                          className={`w-full h-full ${
                            item.iconFit === 'cover'
                              ? 'object-cover'
                              : 'object-contain'
                          }`}
                        />
                      </div>
                      <span className="text-sm font-medium text-[#111114] dark:text-[#E4E4E7] truncate">
                        {t(item.roleKey)}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap shrink-0 tabular-nums">
                      {t(item.durationKey)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
