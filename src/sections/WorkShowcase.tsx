import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  CASE_CATEGORIES,
  CASE_STUDIES,
  type CaseCategory,
  type CaseStudy,
  getLogoSize,
  getPosterSize,
  getPosterThumbSrc,
} from '../data/portfolio';
import { VideoPreviewPlayer } from '../components/VideoPreviewPlayer';

interface WorkShowcaseProps {
  onOpenCase: (caseStudy: CaseStudy, list: CaseStudy[]) => void;
}

export function WorkShowcase({ onOpenCase }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CaseCategory>('All');
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeCategory);

  return (
    <section
      id="work"
      data-nav-theme="dark"
      className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#426B50]/35 bg-[#0B0F0D] py-20 text-[#E8E5DC] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        {/* Aligned 12-Column Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#292F31] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
              01 · Selected Work &amp; Case Studies
            </span>
            <h2
              className="mt-2.5 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#E8E5DC]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Evidence across <span className="text-[#83B58A]">video</span>, strategy{' '}
              <span className="text-[#D4646D]">&amp;</span> product.
            </h2>
          </div>

          <p className="max-w-[52ch] text-sm leading-[1.65] text-[#A6AAA8] lg:col-span-5 lg:justify-self-end">
            Each case study documents context, my specific contribution, creative execution, deliverables, and honest status — paired directly with playable cuts where available.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter case studies by discipline"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {CASE_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? CASE_STUDIES.length
                : CASE_STUDIES.filter((c) => c.category === category).length;
            if (count === 0) return null;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 font-mono text-[11px] transition duration-200 ${
                  isActive
                    ? 'border-[#83B58A] bg-[#426B50] text-[#E8E5DC]'
                    : 'border-[#292F31] bg-[#15191B] text-[#A6AAA8] hover:border-[#83B58A] hover:text-[#E8E5DC]'
                }`}
              >
                <span>{category}</span>
                <span className={isActive ? 'text-[#E8E5DC]' : 'text-[#83B58A]'}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Direct Editorial Rows on Dark Metallic Ground */}
        <div className="mt-10 divide-y divide-[#292F31] border-t border-b border-[#292F31]">
          {filtered.map((study, index) => {
            const primaryVideo = study.videos[0] ?? null;
            const extraVideos = study.videos.slice(1, 4);
            const reverseDesktop = index % 2 === 1;

            return (
              <article
                key={study.id}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-start lg:gap-12"
              >
                {/* Media Column */}
                <div
                  className={`lg:col-span-6 ${
                    reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {primaryVideo ? (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => onOpenCase(study, filtered)}
                        onMouseEnter={() => setHoveredVideoId(primaryVideo.id)}
                        onMouseLeave={() => setHoveredVideoId(null)}
                        className="group relative block w-full overflow-hidden rounded-xl border border-[#292F31] bg-[#08090B] text-left transition hover:border-[#83B58A]/55 focus-visible:outline-none"
                      >
                        <span className="sr-only">Watch </span>
                        <div
                          className={`relative w-full overflow-hidden bg-[#08090B] ${
                            primaryVideo.aspect === 'landscape'
                              ? 'aspect-video'
                              : 'aspect-[4/4.2]'
                          }`}
                        >
                          <VideoPreviewPlayer
                            src={primaryVideo.videoSrc}
                            poster={primaryVideo.posterSrc}
                            alt={primaryVideo.title}
                            aspect={primaryVideo.aspect}
                            active={hoveredVideoId === primaryVideo.id}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/18 to-transparent" />

                          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2 font-mono text-[10px] text-[#E8E5DC]">
                            <span className="rounded bg-[#08090B]/80 px-2.5 py-1 text-[#83B58A]">
                              {String(index + 1).padStart(2, '0')} · {study.category}
                            </span>
                            <span className="rounded bg-[#08090B]/80 px-2.5 py-1">
                              {primaryVideo.format} · {primaryVideo.duration}
                            </span>
                          </div>

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#E8E5DC]">
                            <div>
                              <span className="block font-mono text-[10px] tracking-[0.06em] text-[#A6AAA8] uppercase">
                                {study.organization}
                              </span>
                              <span
                                className="mt-1 block text-xl leading-snug font-semibold tracking-[-0.02em] text-[#E8E5DC] sm:text-2xl"
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {primaryVideo.title}
                              </span>
                            </div>

                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#426B50] text-[#E8E5DC] transition group-hover:bg-[#83B58A] group-hover:text-[#08090B]">
                              <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                            </span>
                          </div>
                        </div>
                      </button>

                      {extraVideos.length > 0 && (
                        <div className="grid grid-cols-3 gap-2.5">
                          {extraVideos.map((vid) => {
                            const [tw, th] = getPosterSize(vid.aspect, vid.posterSrc, true);
                            return (
                              <button
                                key={vid.id}
                                type="button"
                                onClick={() => onOpenCase(study, filtered)}
                                className="group relative overflow-hidden rounded-lg border border-[#292F31] bg-[#08090B] text-left transition hover:border-[#83B58A]/50 focus-visible:outline-none"
                              >
                                <div className="relative aspect-[9/11] w-full overflow-hidden">
                                  <img
                                    src={getPosterThumbSrc(vid.posterSrc)}
                                    alt={vid.title}
                                    width={tw}
                                    height={th}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#08090B] via-[#08090B]/30 to-transparent p-2.5">
                                    <span className="font-mono text-[9px] text-[#83B58A]">
                                      {vid.duration}
                                    </span>
                                    <span className="line-clamp-1 text-[11px] font-medium text-[#E8E5DC]">
                                      {vid.title}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex h-full min-h-[300px] flex-col justify-between rounded-xl border border-[#292F31] bg-[#121714] p-6 text-[#E8E5DC] sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        {study.logoSrc && (() => {
                          const [lw, lh] = getLogoSize(study.logoSrc);
                          return (
                            <div
                              className={`flex h-16 w-24 items-center justify-center rounded-lg p-2.5 ${
                                study.logoDarkBg ? 'bg-[#08090B]' : 'bg-[#D9D5C9]'
                              }`}
                            >
                              <img
                                src={study.logoSrc}
                                alt={study.organization}
                                width={lw}
                                height={lh}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          );
                        })()}
                        <span className="font-mono text-[10px] text-[#83B58A]">
                          {study.relationship} · {study.period}
                        </span>
                      </div>

                      <div className="mt-8">
                        <span className="font-mono text-[10px] tracking-[0.08em] text-[#83B58A] uppercase">
                          Documented Deliverables
                        </span>
                        <ul className="mt-3 space-y-2.5">
                          {study.deliverablesSummary.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2.5 border-b border-[#A6AAA8]/15 pb-2 text-xs leading-relaxed text-[#E8E5DC]/85 last:border-none"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83B58A]" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Narrative Column */}
                <div
                  className={`flex flex-col justify-between ${
                    reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                  } lg:col-span-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#A6AAA8]">
                        <span className="font-semibold text-[#83B58A]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span>
                          {study.relationship} · {study.period}
                        </span>
                      </div>

                      {study.logoSrc && (() => {
                        const [lw, lh] = getLogoSize(study.logoSrc);
                        return (
                          <div
                            className={`flex h-9 w-14 items-center justify-center rounded-lg border border-[#292F31] p-1.5 ${
                              study.logoDarkBg ? 'bg-[#08090B]' : 'bg-[#D9D5C9]'
                            }`}
                          >
                            <img
                              src={study.logoSrc}
                              alt={study.organization}
                              width={lw}
                              height={lh}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        );
                      })()}
                    </div>

                    <h3
                      className="mt-4 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[#E8E5DC] sm:text-[1.85rem]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenCase(study, filtered)}
                        className="text-left transition-colors hover:text-[#83B58A] focus-visible:outline-none"
                      >
                        {study.title}
                      </button>
                    </h3>

                    <div className="mt-4 border-l-2 border-[#426B50] pl-3.5">
                      <span className="block font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                        My Contribution
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[#E8E5DC]">
                        {study.myRole}
                      </span>
                    </div>

                    <dl className="mt-5 max-w-[58ch] space-y-3 text-sm leading-[1.65] text-[#A6AAA8]">
                      <div>
                        <dt className="inline font-mono text-[11px] font-medium text-[#E8E5DC] uppercase">
                          Context:{' '}
                        </dt>
                        <dd className="inline">{study.context}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono text-[11px] font-medium text-[#E8E5DC] uppercase">
                          Execution:{' '}
                        </dt>
                        <dd className="inline">{study.execution}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono text-[11px] font-medium text-[#D4646D] uppercase">
                          Outcome:{' '}
                        </dt>
                        <dd className="inline">{study.outcome}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292F31] pt-5">
                    <span className="font-mono text-[11px] text-[#A6AAA8]">
                      {study.tools.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenCase(study, filtered)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#E8E5DC] px-5 text-xs font-semibold text-[#08090B] transition hover:bg-[#83B58A]"
                    >
                      Read Full Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
