import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_EXPOSURE,
  EXPERIENCE_TIMELINE,
  getLogoSize,
} from '../data/portfolio';
import { LazyDoom3D } from '../components/LazyDoom3D';

interface ExperienceSectionProps {
  onOpenCaseById: (caseId: string) => void;
}

export function ExperienceSection({ onOpenCaseById }: ExperienceSectionProps) {
  const [statueSpinTick, setStatueSpinTick] = useState(0);

  return (
    <section
      id="experience"
      data-nav-theme="dark"
      className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#426B50]/35 bg-[#111514] py-20 text-[#E8E5DC] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        {/* Chronological Experience */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
              02 · Experience
            </span>
            <h2
              className="mt-2.5 text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#E8E5DC]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Chronological roles <span className="text-[#83B58A]">&amp;</span> credibility.
            </h2>
            <p className="mt-4 max-w-[38ch] text-sm leading-[1.65] text-[#A6AAA8]">
              Media leadership, editing ownership, agency delivery, and frontend web exposure across active teams since 2020.
            </p>

            {/* Borderless Free-Standing Dr. Doom Statue (No Box Inside Box, No Wireframe/Mesh Chrome) */}
            <div
              onClick={() => setStatueSpinTick((t) => t + 1)}
              className="mt-6 h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[380px]"
              title="Drag or tap to turn Dr. Doom Statue"
            >
              <LazyDoom3D
                variant="statue"
                interactiveSpinTick={statueSpinTick}
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-8 border-l border-[#426B50]/45 pl-6 sm:pl-8">
              {EXPERIENCE_TIMELINE.map((entry) => {
                const hasCase =
                  entry.relatedCaseId &&
                  CASE_STUDIES.some((c) => c.id === entry.relatedCaseId);

                return (
                  <li
                    key={entry.id}
                    className="relative border-b border-[#292F31] pb-8 last:border-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-2 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-[#111514] sm:-left-[37px] ${
                        entry.isLeadership ? 'bg-[#83B58A]' : 'bg-[#8E2028]'
                      }`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        {entry.logoSrc && (() => {
                          const [lw, lh] = getLogoSize(entry.logoSrc);
                          return (
                            <div
                              className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-lg p-1.5 ${
                                entry.logoDarkBg ? 'bg-[#08090B]' : 'bg-[#D9D5C9]'
                              }`}
                            >
                              <img
                                src={entry.logoSrc}
                                alt={entry.organization}
                                width={lw}
                                height={lh}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          );
                        })()}
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3
                              className="text-lg font-bold tracking-[-0.02em] text-[#E8E5DC] sm:text-xl"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {entry.position}
                            </h3>
                            {entry.isLeadership && (
                              <span className="font-mono text-[10px] font-medium text-[#83B58A] uppercase">
                                · Leadership
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-sm text-[#A6AAA8]">
                            {entry.organization}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] text-[#A6AAA8]">
                        {entry.period}
                      </span>
                    </div>

                    <ul className="mt-4 max-w-[62ch] space-y-2 text-sm leading-[1.6] text-[#E8E5DC]/85">
                      {entry.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83B58A]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#A6AAA8]">
                        {entry.skillsDemonstrated.join(' · ')}
                      </span>

                      {hasCase && entry.relatedCaseId && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseById(entry.relatedCaseId!)}
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#426B50] bg-[#426B50]/20 px-3.5 font-mono text-[11px] font-medium text-[#83B58A] transition hover:bg-[#426B50] hover:text-[#E8E5DC]"
                        >
                          {entry.evidenceLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Client & Project Exposure */}
        <div className="mt-20 border-t border-[#292F31] pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
                Client &amp; Project Exposure
              </span>
              <h3
                className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#E8E5DC] sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Selected collaborations, freelance work &amp; internships
              </h3>
            </div>
            <p className="max-w-[46ch] text-xs leading-[1.6] text-[#A6AAA8] sm:text-sm">
              Every organization is categorized honestly by engagement type—direct client work, freelance delivery, media collaboration, leadership, or internship.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CLIENT_EXPOSURE.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-[#292F31] bg-[#0B0E0D] p-4 transition-colors hover:border-[#426B50]"
              >
                <div
                  className={`flex h-16 items-center justify-center rounded-lg p-2.5 ${
                    item.logoSrc
                      ? item.logoDarkBg
                        ? 'bg-[#08090B]'
                        : 'bg-[#D9D5C9]'
                      : 'bg-[#15191B]'
                  }`}
                >
                  {item.logoSrc ? (() => {
                    const [lw, lh] = getLogoSize(item.logoSrc);
                    return (
                      <img
                        src={item.logoSrc}
                        alt={item.name}
                        width={lw}
                        height={lh}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-auto max-w-[140px] object-contain"
                      />
                    );
                  })() : (
                    <span
                      className="text-center text-sm font-semibold text-[#E8E5DC]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.name}
                    </span>
                  )}
                </div>

                <div className="mt-3 pt-2.5">
                  <span className="block text-xs font-semibold text-[#E8E5DC]">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-[#83B58A]">
                    {item.relationship}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
