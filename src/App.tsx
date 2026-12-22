import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { LightboxModal } from './components/modals/LightboxModal';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsExperienceSection } from './components/sections/SkillsExperienceSection';
import { I18nProvider } from './i18n/useTranslation';
import { ThemeProvider } from './theme/useTheme';
import type { ModalState, ProjectItem } from './types/portfolio';

function PortfolioShell() {
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });

  const handleInspectProject = (project: ProjectItem, imageIndex = 0) => {
    setModal({ type: 'project', project, imageIndex });
  };

  const handleChangeProjectImage = (index: number) => {
    setModal((prev) =>
      prev.type === 'project' ? { ...prev, imageIndex: index } : prev
    );
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAFAFA] text-[#111114] dark:bg-[#08080A] dark:text-[#F4F4F6] transition-colors"
    >
      <Navbar />

      <main>
        <HeroSection onOpenCvModal={() => setModal({ type: 'cv' })} />
        <ProjectsSection onInspectProject={handleInspectProject} />
        <SkillsExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <LightboxModal
        modal={modal}
        onClose={() => setModal({ type: 'closed' })}
        onChangeProjectImage={handleChangeProjectImage}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <PortfolioShell />
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
