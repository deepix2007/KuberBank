import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { AtmSimulator } from './components/atm/AtmSimulator';

export default function App() {
  const [mode, setMode] = useState<'landing' | 'atm'>('landing');

  const handleOpenAtm = () => {
    setMode('atm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    setMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F0] text-[#172B45]">
        <Navbar
          mode={mode}
          onOpenAtm={handleOpenAtm}
          onReturnHome={handleReturnHome}
          onNavigateSection={handleNavigateSection}
        />

        {mode === 'landing' ? (
          <LandingPage
            onOpenAtm={handleOpenAtm}
            onNavigateSection={handleNavigateSection}
          />
        ) : (
          <AtmSimulator onExitToLanding={handleReturnHome} />
        )}
      </div>
    </MotionConfig>
  );
}
