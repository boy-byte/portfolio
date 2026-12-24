import { useState } from 'react';
import {
  ArrowUpRight,
  Clapperboard,
  Code2,
  Layers,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import {
  CAPABILITIES,
  LEADERSHIP_INITIATIVES,
  PROFILE,
  getLogoSize,
} from '../data/portfolio';
import { LazyDoom3D } from '../components/LazyDoom3D';

interface LeadershipAndCapabilitiesProps {
  onOpenCaseById: (caseId: string) => void;
}

export function LeadershipAndCapabilitiesSection({
  onOpenCaseById,
}: LeadershipAndCapabilitiesProps) {
  const [activeCapId, setActiveCapId] = useState<string>(
    CAPABILITIES[0]?.id ?? 'creative-production'
  );
  const [capSpinTick, setCapSpinTick] = useState(0);
  const [socialMitraRotated, setSocialMitraRotated] = useState(false);

  const capabilityIcons = [Clapperboard, Layers, Megaphone, Code2];
  const activeCapIdx = Math.max(
    0,
    CAPABILITIES.findIndex((c) => c.id === activeCapId)
  );
  const activeCap = CAPABILITIES[activeCapIdx] ?? CAPABILITIES[0];

  const handleSelectCapability = (id: string) => {
    setActiveCapId(id);
    setCapSpinTick((t) => t + 1);
  };

  return (
    <>
      {/* SECTION E — LEADERSHIP & INITIATIVES (Dark Latverian Slate — reduced light cream area) */}
      <section
        data-nav-theme="dark"
        className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#292F31] bg-[#0B0F0D] py-20 text-[#E8E5DC] sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-8 border-b border-[#292F31] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
                03 · Leadership &amp; Initiatives
              </span>
              <h2
                className="mt-2.5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#E8E5DC]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ownership beyond individual edits.
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-[46ch] text-sm leading-[1.65] text-[#A6AAA8]">
                Leading student media teams, running recurring video pipelines, and building student communities through structured content.
              </p>

              <div className="inline-flex items-center gap-3 self-start rounded-xl border border-[#292F31] bg-[#15191B] px-3.5 py-2 text-left text-[#E8E5DC] lg:self-end">
                <img
                  src={PROFILE.socialMitraLogoSrc}
                  alt="Social Mitra Student Community"
                  width={getLogoSize(PROFILE.socialMitraLogoSrc)[0]}
                  height={getLogoSize(PROFILE.socialMitraLogoSrc)[1]}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 rounded-md bg-[#D9D5C9] object-contain p-0.5"
                />
                <div className="leading-tight">
                  <span className="block font-mono text-[10px] text-[#83B58A]">
                    Active Community Role
                  </span>
                  <span className="text-xs font-semibold">
                    Video Editing Head — Social Mitra
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {LEADERSHIP_INITIATIVES.map((init) => {
              const isSocialMitra = init.id === 'social-mitra';

              return (
                <article
                  key={init.id}
                  onMouseEnter={() => {
                    if (isSocialMitra) setSocialMitraRotated(true);
                  }}
                  onMouseLeave={() => {
                    if (isSocialMitra) setSocialMitraRotated(false);
                  }}
                  className={`flex flex-col justify-between border-t pt-6 ${
                    isSocialMitra
                      ? 'border-[#83B58A]'
                      : 'border-[#292F31]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {init.logoSrc && (() => {
                          const [lw, lh] = getLogoSize(init.logoSrc);
                          return (
                            <button
                              type="button"
                              onClick={() => {
                                if (isSocialMitra) {
                                  setSocialMitraRotated((prev) => !prev);
                                } else if (init.relatedCaseId) {
                                  onOpenCaseById(init.relatedCaseId);
                                }
                              }}
                              aria-label={`${init.name} insignia`}
                              className={`flex h-12 w-14 shrink-0 items-center justify-center rounded-lg p-1.5 transition-transform duration-300 ${
                                isSocialMitra && socialMitraRotated
                                  ? 'scale-105 rotate-6'
                                  : ''
                              } ${
                                init.logoDarkBg ? 'bg-[#08090B]' : 'bg-[#D9D5C9]'
                              }`}
                            >
                              <img
                                src={init.logoSrc}
                                alt={init.name}
                                width={lw}
                                height={lh}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            </button>
                          );
                        })()}
                        <div>
                          <span className="block font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                            {init.status} · {init.period}
                          </span>
                          <h3
                            className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#E8E5DC] sm:text-2xl"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {init.name}
                          </h3>
                        </div>
                      </div>

                      {isSocialMitra && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#83B58A]">
                          <Sparkles className="h-3 w-3" />
                          Interactive
                        </span>
                      )}
                    </div>

                    <p className="mt-4 font-mono text-xs font-medium text-[#A6AAA8]">
                      Role: {init.role}
                    </p>

                    <p className="mt-3 max-w-[54ch] text-sm leading-[1.65] text-[#E8E5DC]/85">
                      {init.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-[1.6] text-[#A6AAA8]">
                      {init.actions.map((act) => (
                        <li key={act} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83B58A]" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {init.relatedCaseId && (
                    <div className="mt-6 flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenCaseById(init.relatedCaseId!)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#426B50] bg-[#426B50]/20 px-4 font-mono text-[11px] font-medium text-[#83B58A] transition hover:bg-[#426B50] hover:text-[#E8E5DC]"
                      >
                        Inspect Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {isSocialMitra && (
                        <span className="font-mono text-[10px] text-[#A6AAA8]">
                          Tap emblem above
                        </span>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D — CAPABILITIES (Obsidian Black BG + Floating Borderless Geometric Doom Logo) */}
      <section
        id="capabilities"
        data-nav-theme="dark"
        className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#426B50]/35 bg-[#08090B] py-20 text-[#E8E5DC] sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-6 border-b border-[#292F31] pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
                04 · Capabilities
              </span>
              <h2
                className="mt-2.5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#E8E5DC]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Strategic thinking supported by{' '}
                <span className="text-[#83B58A]">hands-on execution.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#A6AAA8] lg:col-span-5 lg:justify-end">
              <span>Production</span>
              <span className="text-[#D4646D]">/</span>
              <span>Design</span>
              <span className="text-[#D4646D]">/</span>
              <span>Strategy</span>
              <span className="text-[#D4646D]">/</span>
              <span>Web</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left 7 Columns: Clean Borderless Index Rows */}
            <div className="divide-y divide-[#292F31] border-b border-[#292F31] lg:col-span-7">
              {CAPABILITIES.map((cap, idx) => {
                const Icon = capabilityIcons[idx] ?? Clapperboard;
                const isActive = cap.id === activeCapId;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => handleSelectCapability(cap.id)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#83B58A]' : 'text-[#A6AAA8]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-xl leading-tight font-bold tracking-[-0.025em] transition sm:text-3xl ${
                            isActive ? 'text-[#83B58A]' : 'text-[#E8E5DC]'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {cap.label}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#A6AAA8]">
                        {cap.items.join(' · ')}
                      </p>
                    </div>

                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                        isActive
                          ? 'border-[#83B58A] bg-[#426B50] text-[#E8E5DC]'
                          : 'border-[#292F31] bg-[#15191B] text-[#A6AAA8] group-hover:text-[#E8E5DC]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right 5 Columns: Free-Floating Geometric Doom Logo (NO Box Borders) + Active Details */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setCapSpinTick((t) => t + 1)}
                className="h-64 w-full cursor-grab active:cursor-grabbing"
                title="Drag or tap to turn Geometric Doom Logo"
              >
                <LazyDoom3D
                  variant="logo-relic"
                  interactiveSpinTick={capSpinTick}
                  targetYaw={(activeCapIdx - 1.5) * 0.25}
                />
              </div>

              <div className="mt-4 border-t border-[#292F31] pt-5">
                <span className="font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                  0{activeCapIdx + 1} · {activeCap.label}
                </span>
                <h3
                  className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#E8E5DC]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeCap.label}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#A6AAA8]">
                  {activeCap.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[#292F31] pt-4 sm:grid-cols-2">
                  {activeCap.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 py-0.5 text-xs font-medium text-[#E8E5DC]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#83B58A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-l-2 border-[#8E2028] pl-3.5 font-mono text-[11px] leading-relaxed text-[#A6AAA8]">
                  {activeCap.evidenceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
