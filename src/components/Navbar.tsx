import { lazy, Suspense, useCallback, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NavbarDrawer = lazy(() =>
  import('./NavbarDrawer').then((mod) => ({ default: mod.NavbarDrawer }))
);

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  onOpenCaseById: (caseId: string) => void;
}

export function Navbar({ onOpenCaseById }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerLoaded, setDrawerLoaded] = useState(false);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  }, []);

  const armDrawer = () => {
    if (!drawerLoaded) setDrawerLoaded(true);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 md:backdrop-blur-xl ${
          menuOpen
            ? 'border-b border-[#426B50]/45 bg-[#08090B]/95'
            : 'border-b border-[#292F31]/85 bg-[#08090B]/95 md:bg-[#08090B]/90'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#426B50]/75 to-transparent"
        />
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-6 sm:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex h-10 items-center text-lg font-bold tracking-[-0.03em] text-[#E8E5DC] transition-colors duration-200 focus-visible:outline-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Rishikesh<span className="text-[#83B58A]">.</span>
          </a>

          <button
            type="button"
            onMouseEnter={armDrawer}
            onFocus={armDrawer}
            onClick={() => {
              armDrawer();
              setMenuOpen((prev) => !prev);
            }}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-all duration-200 ${
              menuOpen
                ? 'border-[#83B58A] bg-[#426B50] text-[#E8E5DC]'
                : 'border-[#292F31] bg-[#15191B] text-[#E8E5DC] hover:border-[#83B58A] hover:bg-[#426B50]'
            }`}
          >
            {menuOpen ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </>
            ) : (
              <>
                <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                  <span className="h-1 w-1 rounded-full bg-[#83B58A]" />
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span className="h-1 w-1 rounded-full bg-[#8E2028]" />
                </span>
                <span>Menu</span>
              </>
            )}
          </button>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#292F31] bg-[#15191B] px-3.5 font-mono text-[11px] text-[#E8E5DC] transition hover:border-[#83B58A] hover:text-[#83B58A] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#83B58A]" />
              WhatsApp
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E8E5DC] px-4 text-xs font-semibold text-[#08090B] transition hover:bg-[#83B58A]"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {(drawerLoaded || menuOpen) && (
        <Suspense fallback={null}>
          <NavbarDrawer
            open={menuOpen}
            navItems={NAV_ITEMS}
            onClose={closeMenu}
            onNavigate={scrollTo}
            onOpenCaseById={onOpenCaseById}
          />
        </Suspense>
      )}
    </>
  );
}
