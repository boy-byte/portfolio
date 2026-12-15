import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CASE_STUDIES, type CaseStudy } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Hero } from './sections/Hero';
import { WorkShowcase } from './sections/WorkShowcase';
import { ExperienceSection } from './sections/ExperienceSection';
import { LeadershipAndCapabilitiesSection } from './sections/LeadershipAndCapabilitiesSection';
import { AboutAndContactSection } from './sections/AboutAndContactSection';

export function App() {
  const [modalList, setModalList] = useState<CaseStudy[]>(CASE_STUDIES);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(66, 107, 80, 0.12), transparent 68%)`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Support meaningful deep-link hashes like #case/score-with-chitti
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#case/')) {
      const slug = hash.replace('#case/', '');
      const found = CASE_STUDIES.find((c) => c.slug === slug);
      if (found) setSelectedCaseId(found.id);
    }
  }, []);

  const openCase = (caseStudy: CaseStudy, list: CaseStudy[] = CASE_STUDIES) => {
    setModalList(list);
    setSelectedCaseId(caseStudy.id);
    window.history.replaceState(null, '', `#case/${caseStudy.slug}`);
  };

  const openCaseById = (caseId: string) => {
    const found = CASE_STUDIES.find((c) => c.id === caseId);
    if (found) openCase(found, CASE_STUDIES);
  };

  const closeCase = () => {
    setSelectedCaseId(null);
    if (window.location.hash.startsWith('#case/')) {
      window.history.replaceState(null, '', '#work');
    }
  };

  const selectedIndex = modalList.findIndex((c) => c.id === selectedCaseId);
  const selectedCase = selectedIndex >= 0 ? modalList[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + modalList.length) % modalList.length;
    openCase(modalList[prevIdx], modalList);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % modalList.length;
    openCase(modalList[nextIdx], modalList);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-[#E8E5DC]">
        {/* Zero-rerender Ambient Doomsday Cursor Spotlight */}
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
        />

        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#426B50] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#E8E5DC]"
        >
          Skip to Selected Work
        </a>

        <Navbar onOpenCaseById={openCaseById} />

        <main>
          <Hero onOpenCase={openCaseById} />
          <WorkShowcase onOpenCase={openCase} />
          <ExperienceSection onOpenCaseById={openCaseById} />
          <LeadershipAndCapabilitiesSection onOpenCaseById={openCaseById} />
          <AboutAndContactSection onOpenCaseById={openCaseById} />
        </main>

        <CaseStudyModal
          caseStudy={selectedCase}
          onClose={closeCase}
          onPrev={handlePrev}
          onNext={handleNext}
          currentIndex={selectedIndex}
          totalCount={modalList.length}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
