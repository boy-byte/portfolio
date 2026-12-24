import { useState } from 'react';
import { ArrowDown, ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { PROFILE, getLogoSize } from '../data/portfolio';
import { LazyDoom3D } from '../components/LazyDoom3D';

interface HeroProps {
  onOpenCase: (caseId: string) => void;
}

type HookWord = 'creative' | 'content' | 'visual' | 'phrase' | null;

export function Hero({ onOpenCase }: HeroProps) {
  const [activeTouch, setActiveTouch] = useState<HookWord>(null);
  const [hookLocked, setHookLocked] = useState(false);
  const [stageArmed, setStageArmed] = useState(false);

  const doomAwakened = activeTouch !== null || hookLocked;
  const [socialMitraW, socialMitraH] = getLogoSize(PROFILE.socialMitraLogoSrc);

  const handleToggleLock = () => {
    setStageArmed(true);
    setHookLocked((prev) => {
      if (prev) setActiveTouch(null);
      return !prev;
    });
  };

  const handleRelease = () => {
    setStageArmed(true);
    setHookLocked(false);
    setActiveTouch(null);
  };

  return (
    <section
      id="top"
      data-nav-theme="dark"
      onPointerEnter={() => setStageArmed(true)}
      onTouchStart={() => setStageArmed(true)}
      onFocusCapture={() => setStageArmed(true)}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(66,107,80,0.28),#08090B_68%)] pt-20 pb-12 text-[#E8E5DC]"
    >
      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-armor-grid opacity-55"
      />

      {/* Single 3D Model Hero Stage: Dr. Doom faces forward, lowers neatly below navbar & tracks cursor */}
      <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
        <LazyDoom3D
          variant="hero-stage"
          awakened={doomAwakened}
          mountNow={stageArmed || doomAwakened}
        />
      </div>

      {/* Centered Roles + One Interactive Hook Line */}
      <div
        className={`pointer-events-none relative z-20 mx-auto flex w-full max-w-[1040px] flex-col items-center px-6 text-center transition-transform duration-500 sm:px-10 ${
          doomAwakened ? 'lg:-translate-x-44' : 'translate-x-0'
        }`}
      >
        {/* Role Identity */}
        <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#83B58A] uppercase sm:text-sm">
          {PROFILE.roleHeadline}
        </p>
        <p className="mt-1.5 font-mono text-[11px] text-[#A6AAA8] sm:text-xs">
          {PROFILE.disciplinesLine}
        </p>

        {/* Centered Single Hook Line — Touching Creative, Content, or Visual turns them Doomsday Green & summons Dr. Doom */}
        <h1 className="mt-8 sm:mt-10">
          <div
            onMouseEnter={() => setActiveTouch((prev) => prev ?? 'phrase')}
            onMouseLeave={() => setActiveTouch(null)}
            className="pointer-events-auto relative inline-block rounded-2xl px-4 py-3 sm:px-6"
          >
            <span
              className="block text-[clamp(2rem,4.4vw,3.85rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#E8E5DC]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <button
                type="button"
                onMouseEnter={() => setActiveTouch('creative')}
                onFocus={() => setActiveTouch('creative')}
                onBlur={() => setActiveTouch(null)}
                onClick={handleToggleLock}
                className={`inline cursor-pointer transition-colors duration-200 focus-visible:outline-none ${
                  activeTouch === 'creative' || hookLocked
                    ? 'text-[#83B58A]'
                    : 'text-[#E8E5DC] hover:text-[#83B58A]'
                }`}
              >
                Creative
              </button>{' '}
              thinking.{' '}
              <button
                type="button"
                onMouseEnter={() => setActiveTouch('phrase')}
                onClick={handleToggleLock}
                className="inline cursor-pointer text-[#E8E5DC] focus-visible:outline-none"
              >
                Strategic
              </button>{' '}
              <button
                type="button"
                onMouseEnter={() => setActiveTouch('content')}
                onFocus={() => setActiveTouch('content')}
                onBlur={() => setActiveTouch(null)}
                onClick={handleToggleLock}
                className={`inline cursor-pointer transition-colors duration-200 focus-visible:outline-none ${
                  activeTouch === 'content' || hookLocked
                    ? 'text-[#83B58A]'
                    : 'text-[#E8E5DC] hover:text-[#83B58A]'
                }`}
              >
                content.
              </button>
              <br />
              <button
                type="button"
                onMouseEnter={() => setActiveTouch('visual')}
                onFocus={() => setActiveTouch('visual')}
                onBlur={() => setActiveTouch(null)}
                onClick={handleToggleLock}
                className={`inline cursor-pointer transition-colors duration-200 focus-visible:outline-none ${
                  activeTouch === 'visual' || hookLocked
                    ? 'text-[#83B58A]'
                    : 'text-[#E8E5DC] hover:text-[#83B58A]'
                }`}
              >
                Visual
              </button>{' '}
              <button
                type="button"
                onMouseEnter={() => setActiveTouch('phrase')}
                onClick={handleToggleLock}
                className="inline cursor-pointer text-[#E8E5DC] focus-visible:outline-none"
              >
                execution.
              </button>
            </span>

            <span
              aria-hidden="true"
              className={`mx-auto mt-3 block h-[2px] rounded-full transition-all duration-500 ${
                doomAwakened
                  ? 'w-full bg-[#83B58A]'
                  : 'w-24 bg-[#426B50]'
              }`}
            />

            <button
              type="button"
              onClick={() => (doomAwakened ? handleRelease() : handleToggleLock())}
              className="mt-3 inline-block cursor-pointer font-mono text-[10px] tracking-[0.08em] text-[#A6AAA8] uppercase transition-colors hover:text-[#83B58A]"
            >
              {doomAwakened
                ? 'Dr. Doom Awakened · Move cursor to steer · Click to release'
                : 'Touch Creative, content, or Visual to summon Dr. Doom'}
            </button>
          </div>
        </h1>

        {/* Centered CTA Bar */}
        <div className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#E8E5DC] px-6 text-xs font-semibold text-[#08090B] transition hover:bg-[#83B58A]"
          >
            View Selected Work
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#426B50] bg-[#15191B]/95 px-5 font-mono text-[11px] text-[#E8E5DC] transition hover:bg-[#426B50] md:bg-[#15191B]/85 md:backdrop-blur-md"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#83B58A]" />
            WhatsApp {PROFILE.whatsappNumberDisplay}
          </a>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#292F31] bg-[#15191B]/95 px-4 font-mono text-[11px] text-[#A6AAA8] transition hover:border-[#83B58A] hover:text-[#E8E5DC] md:bg-[#15191B]/85 md:backdrop-blur-md"
          >
            <Instagram className="h-3.5 w-3.5 text-[#83B58A]" />
            {PROFILE.instagramHandle}
          </a>

          <button
            type="button"
            onClick={() => onOpenCase('social-mitra')}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#292F31] bg-[#15191B]/95 px-4 font-mono text-[11px] text-[#E8E5DC] transition hover:border-[#83B58A] md:bg-[#15191B]/85 md:backdrop-blur-md"
          >
            <img
              src={PROFILE.socialMitraLogoSrc}
              alt="Social Mitra"
              width={socialMitraW}
              height={socialMitraH}
              decoding="async"
              className="h-4 w-4 rounded-sm bg-[#E8E5DC] object-contain p-0.5"
            />
            Social Mitra Head
          </button>
        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <a
        href="#work"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="pointer-events-auto relative z-20 mt-10 inline-flex items-center gap-2 font-mono text-[11px] text-[#A6AAA8] transition hover:text-[#83B58A]"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
