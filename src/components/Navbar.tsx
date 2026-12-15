import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Mail, MessageCircle, X } from 'lucide-react';
import { CASE_STUDIES, PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenCaseById: (caseId: string) => void;
}

export function Navbar({ onOpenCaseById }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [onIvoryGround, setOnIvoryGround] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkSurface = () => {
      const probeY = 72;
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let isLight = false;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          isLight = sec.dataset.navTheme === 'ivory';
        }
      });
      setOnIvoryGround(isLight);
    };

    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface, { passive: true });
    checkSurface();
    return () => {
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    document.addEventListener('keydown', onKey, true);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, menuOpen ? 150 : 0);
  };

  const chittiCase = CASE_STUDIES.find((c) => c.id === 'score-with-chitti');
  const gitamCase = CASE_STUDIES.find((c) => c.id === 'gitam-athletics-events');
  const featuredCases = [chittiCase, null, gitamCase].filter(Boolean) as typeof CASE_STUDIES;
  const primaryFeature = chittiCase;
  const secondaryFeature = gitamCase;
  void featuredCases;

  return (
    <>
      {/* Full-width Architectural Top Bar that prevents transparent text collisions */}
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 backdrop-blur-xl ${
          menuOpen
            ? 'border-b border-[#426B50]/45 bg-[#08090B]/95'
            : onIvoryGround
              ? 'border-b border-[#08090B]/12 bg-[#D9D5C9]/92'
              : 'border-b border-[#292F31]/85 bg-[#08090B]/90'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#426B50]/75 to-transparent"
        />
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-6 sm:px-10">
          {/* Left Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex h-10 items-center text-lg font-bold tracking-[-0.03em] transition-colors duration-200 focus-visible:outline-none ${
              onIvoryGround && !menuOpen ? 'text-[#08090B]' : 'text-[#E8E5DC]'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Rishikesh<span className="text-[#83B58A]">.</span>
          </a>

          {/* Center Frosted Menu Pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-all duration-200 ${
              menuOpen
                ? 'border-[#83B58A] bg-[#426B50] text-[#E8E5DC]'
                : onIvoryGround
                  ? 'border-[#08090B]/20 bg-[#08090B] text-[#E8E5DC] hover:bg-[#426B50]'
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

          {/* Right Action Pair with Explicit Ground Contrast */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 font-mono text-[11px] transition sm:inline-flex ${
                onIvoryGround && !menuOpen
                  ? 'border-[#08090B]/20 bg-[#F2EFE8] text-[#08090B] hover:border-[#426B50] hover:text-[#426B50]'
                  : 'border-[#292F31] bg-[#15191B] text-[#E8E5DC] hover:border-[#83B58A] hover:text-[#83B58A]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#83B58A]" />
              WhatsApp
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition ${
                onIvoryGround && !menuOpen
                  ? 'bg-[#08090B] text-[#E8E5DC] hover:bg-[#426B50]'
                  : 'bg-[#E8E5DC] text-[#08090B] hover:bg-[#83B58A]'
              }`}
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Fullscreen Bento Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setMenuOpen(false);
            }}
            className="fixed inset-0 z-40 bg-[#08090B]/94 p-4 pt-20 backdrop-blur-lg outline-none sm:p-6 sm:pt-22"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio menu"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto grid max-h-[calc(100vh-6.5rem)] max-w-[1320px] grid-cols-1 gap-8 overflow-y-auto rounded-2xl border border-[#426B50]/45 bg-[#15191B] p-6 text-[#E8E5DC] sm:p-10 lg:grid-cols-12"
            >
              {/* Left Featured Case Previews with explicit layout heights */}
              <div className="hidden gap-4 lg:col-span-5 lg:grid lg:grid-cols-2">
                {primaryFeature?.videos[0] && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCaseById(primaryFeature.id);
                    }}
                    className="group relative col-span-2 flex h-[230px] w-full flex-col justify-end overflow-hidden rounded-xl border border-[#292F31] bg-[#08090B] p-5 text-left"
                  >
                    <img
                      src={primaryFeature.videos[0].posterSrc}
                      alt={primaryFeature.title}
                      loading="eager"
                      decoding="sync"
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/45 to-transparent" />
                    <div className="relative z-10">
                      <span className="font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                        Featured Case Study
                      </span>
                      <span
                        className="mt-1 block text-lg leading-snug font-semibold tracking-[-0.02em] text-[#E8E5DC]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {primaryFeature.title}
                      </span>
                    </div>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCaseById('social-mitra');
                  }}
                  className="group flex h-[200px] w-full flex-col justify-between rounded-xl border border-[#292F31] bg-[#E8E5DC] p-5 text-left text-[#08090B] transition hover:border-[#426B50]"
                >
                  <img
                    src={PROFILE.socialMitraLogoSrc}
                    alt="Social Mitra Student Community"
                    loading="eager"
                    decoding="sync"
                    className="block h-12 w-12 shrink-0 object-contain"
                  />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.06em] text-[#8E2028] uppercase">
                      Video Editing Head
                    </span>
                    <span
                      className="mt-1 block text-base leading-tight font-semibold tracking-[-0.02em]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Social Mitra Community
                    </span>
                  </div>
                </button>

                {secondaryFeature?.videos[0] && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCaseById(secondaryFeature.id);
                    }}
                    className="group relative flex h-[200px] w-full flex-col justify-end overflow-hidden rounded-xl border border-[#292F31] bg-[#08090B] p-4 text-left"
                  >
                    <img
                      src={secondaryFeature.videos[0].posterSrc}
                      alt={secondaryFeature.title}
                      loading="eager"
                      decoding="sync"
                      className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/40 to-transparent" />
                    <div className="relative z-10">
                      <span className="font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                        Head of Media
                      </span>
                      <span
                        className="mt-1 block text-base leading-tight font-semibold tracking-[-0.02em] text-[#E8E5DC]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        GITAM Athletics &amp; Events
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Right Navigation & Expertise */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pl-4">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-[#A6AAA8] uppercase">
                      Sections
                    </p>
                    <ul className="mt-4 space-y-3">
                      {NAV_ITEMS.map((item, idx) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollTo(item.id);
                            }}
                            className="inline-flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.02em] text-[#E8E5DC] transition hover:text-[#83B58A] sm:text-3xl"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            <span className="font-mono text-xs text-[#83B58A]">
                              0{idx + 1}
                            </span>
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-[#A6AAA8] uppercase">
                      Core Capabilities
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A6AAA8]">
                      <li>Video Editing &amp; Motion Graphics</li>
                      <li>Graphic Design &amp; Visual Communication</li>
                      <li>Social Media Management</li>
                      <li>Content Strategy &amp; Digital Marketing</li>
                      <li>UI/UX &amp; Digital Product Workflows</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#292F31] pt-5 text-sm">
                  <div>
                    <p className="font-medium text-[#E8E5DC]">
                      {PROFILE.name} — {PROFILE.roleHeadline}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#A6AAA8]">
                      {PROFILE.location} · {PROFILE.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#426B50] px-4 font-mono text-xs text-[#E8E5DC] transition hover:bg-[#83B58A] hover:text-[#08090B]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#A6AAA8]/25 px-4 font-mono text-xs text-[#E8E5DC] transition hover:border-[#83B58A]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      {PROFILE.instagramHandle}
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#E8E5DC] px-4 font-mono text-xs font-medium text-[#08090B]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
