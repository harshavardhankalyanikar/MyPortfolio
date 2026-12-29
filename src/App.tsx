import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { LearningsTimeline } from './components/LearningsTimeline';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ResumeHubSection, ResumeModal } from './components/ResumeHubSection';
import { ContactFooter } from './components/ContactFooter';
import { RoleKey } from './data/portfolioData';

export function App() {
  const [activeRole, setActiveRole] = useState<RoleKey>('all');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [resumeModalRole, setResumeModalRole] = useState<RoleKey | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <Navbar
        activeRole={activeRole}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection
          activeRole={activeRole}
          onSelectRole={setActiveRole}
          onOpenResumeModal={(rk) => setResumeModalRole(rk)}
        />
        <ProjectsSection activeRole={activeRole} />
        <GitHubActivitySection />
        <LearningsTimeline />
        <ExperienceEducationSection activeRole={activeRole} />
        <CertificationsSection />
        <ResumeHubSection
          activeRole={activeRole}
          onOpenResumeModal={(rk) => setResumeModalRole(rk)}
        />
      </main>

      <ContactFooter />

      <ResumeModal roleKey={resumeModalRole} onClose={() => setResumeModalRole(null)} />
    </>
  );
}

export default App;
