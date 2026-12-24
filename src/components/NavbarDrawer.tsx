import { useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import {
  CASE_STUDIES,
  PROFILE,
  getLogoSize,
  getPosterSize,
} from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarDrawerProps {
  open: boolean;
  navItems: readonly NavItem[];
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenCaseById: (caseId: string) => void;
}

export function NavbarDrawer({
  open,
  navItems,
  onClose,
  onNavigate,
  onOpenCaseById,
}: NavbarDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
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
  }, [open, onClose]);

  const primaryFeature = CASE_STUDIES.find((c) => c.id === 'score-with-chitti');
  const secondaryFeature = CASE_STUDIES.find((c) => c.id === 'gitam-athletics-events');
  const [socialMitraW, socialMitraH] = getLogoSize(PROFILE.socialMitraLogoSrc);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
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
              {/* Left Featured Case Previews with explicit dimensions */}
              <div className="hidden gap-4 lg:col-span-5 lg:grid lg:grid-cols-2">
                {primaryFeature?.videos[0] && (() => {
                  const v = primaryFeature.videos[0];
                  const [pw, ph] = getPosterSize(v.aspect, v.posterSrc);
                  return (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCaseById(primaryFeature.id);
                      }}
                      className="group relative col-span-2 flex h-[230px] w-full flex-col justify-end overflow-hidden rounded-xl border border-[#292F31] bg-[#08090B] p-5 text-left"
                    >
                      <img
                        src={v.posterSrc}
                        alt={primaryFeature.title}
                        width={pw}
                        height={ph}
                        loading="eager"
                        decoding="async"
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
                  );
                })()}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCaseById('social-mitra');
                  }}
                  className="group flex h-[200px] w-full flex-col justify-between rounded-xl border border-[#292F31] bg-[#E8E5DC] p-5 text-left text-[#08090B] transition hover:border-[#426B50]"
                >
                  <img
                    src={PROFILE.socialMitraLogoSrc}
                    alt="Social Mitra Student Community"
                    width={socialMitraW}
                    height={socialMitraH}
                    loading="eager"
                    decoding="async"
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

                {secondaryFeature?.videos[0] && (() => {
                  const v = secondaryFeature.videos[0];
                  const [sw, sh] = getPosterSize(v.aspect, v.posterSrc);
                  return (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCaseById(secondaryFeature.id);
                      }}
                      className="group relative flex h-[200px] w-full flex-col justify-end overflow-hidden rounded-xl border border-[#292F31] bg-[#08090B] p-4 text-left"
                    >
                      <img
                        src={v.posterSrc}
                        alt={secondaryFeature.title}
                        width={sw}
                        height={sh}
                        loading="eager"
                        decoding="async"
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
                  );
                })()}
              </div>

              {/* Right Navigation & Expertise */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pl-4">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-[#A6AAA8] uppercase">
                      Sections
                    </p>
                    <ul className="mt-4 space-y-3">
                      {navItems.map((item, idx) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(item.id);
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
    </MotionConfig>
  );
}
