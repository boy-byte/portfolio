import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, type CaseStudy } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';

const WorkShowcase = lazy(() =>
  import('./sections/WorkShowcase').then((mod) => ({ default: mod.WorkShowcase }))
);
const ExperienceSection = lazy(() =>
  import('./sections/ExperienceSection').then((mod) => ({ default: mod.ExperienceSection }))
);
const LeadershipAndCapabilitiesSection = lazy(() =>
  import('./sections/LeadershipAndCapabilitiesSection').then((mod) => ({
    default: mod.LeadershipAndCapabilitiesSection,
  }))
);
const AboutAndContactSection = lazy(() =>
  import('./sections/AboutAndContactSection').then((mod) => ({
    default: mod.AboutAndContactSection,
  }))
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((mod) => ({ default: mod.CaseStudyModal }))
);

export function App() {
  const [modalList, setModalList] = useState<CaseStudy[]>(CASE_STUDIES);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (spotRef.current) {
          spotRef.current.style.background = `radial-gradient(560px circle at ${lastX}px ${lastY}px, rgba(66, 107, 80, 0.12), transparent 68%)`;
        }
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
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

  const openCase = useCallback((caseStudy: CaseStudy, list: CaseStudy[] = CASE_STUDIES) => {
    setModalList(list);
    setSelectedCaseId(caseStudy.id);
    window.history.replaceState(null, '', `#case/${caseStudy.slug}`);
  }, []);

  const openCaseById = useCallback(
    (caseId: string) => {
      const found = CASE_STUDIES.find((c) => c.id === caseId);
      if (found) openCase(found, CASE_STUDIES);
    },
    [openCase]
  );

  const closeCase = useCallback(() => {
    setSelectedCaseId(null);
    if (window.location.hash.startsWith('#case/')) {
      window.history.replaceState(null, '', '#work');
    }
  }, []);

  const selectedIndex = modalList.findIndex((c) => c.id === selectedCaseId);
  const selectedCase = selectedIndex >= 0 ? modalList[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + modalList.length) % modalList.length;
    openCase(modalList[prevIdx], modalList);
  }, [selectedIndex, modalList, openCase]);

  const handleNext = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % modalList.length;
    openCase(modalList[nextIdx], modalList);
  }, [selectedIndex, modalList, openCase]);

  return (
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
        <Suspense fallback={<div id="work" className="min-h-[1000px] bg-[#0B0F0D]" />}>
          <WorkShowcase onOpenCase={openCase} />
        </Suspense>
        <Suspense fallback={<div id="experience" className="min-h-[900px] bg-[#111514]" />}>
          <ExperienceSection onOpenCaseById={openCaseById} />
        </Suspense>
        <Suspense fallback={<div id="capabilities" className="min-h-[900px] bg-[#08090B]" />}>
          <LeadershipAndCapabilitiesSection onOpenCaseById={openCaseById} />
        </Suspense>
        <Suspense fallback={<div id="about" className="min-h-[900px] bg-[#0C100E]" />}>
          <AboutAndContactSection onOpenCaseById={openCaseById} />
        </Suspense>
      </main>

      {selectedCase && (
        <Suspense fallback={null}>
          <CaseStudyModal
            caseStudy={selectedCase}
            onClose={closeCase}
            onPrev={handlePrev}
            onNext={handleNext}
            currentIndex={selectedIndex}
            totalCount={modalList.length}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
