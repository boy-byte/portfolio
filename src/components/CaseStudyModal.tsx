import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import {
  type CaseStudy,
  getLogoSize,
  getPosterSize,
  getPosterThumbSrc,
} from '../data/portfolio';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function CaseStudyModal({
  caseStudy,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: CaseStudyModalProps) {
  const [videoIdx, setVideoIdx] = useState(0);

  useEffect(() => {
    setVideoIdx(0);
  }, [caseStudy?.id]);

  useEffect(() => {
    if (!caseStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [caseStudy, onClose, onPrev, onNext]);

  const activeVideo = caseStudy?.videos[videoIdx] ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
      {caseStudy && (
        <motion.div
          key="case-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090B]/88 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <motion.div
            key={caseStudy.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-6xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#426B50]/45 bg-[#15191B] text-[#E8E5DC] shadow-2xl lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Left Video / Artifact Stage */}
            <div className="flex flex-col justify-between border-b border-[#292F31] bg-[#08090B] p-5 text-[#E8E5DC] sm:p-7 lg:col-span-6 lg:border-r lg:border-b-0">
              {activeVideo ? (
                <>
                  <div className="flex items-center justify-between gap-2 pb-3 font-mono text-[11px] text-[#A6AAA8]">
                    <span className="truncate text-[#E8E5DC]">{activeVideo.title}</span>
                    <span className="shrink-0 rounded-md border border-[#292F31] bg-[#15191B] px-2.5 py-0.5 text-[10px] text-[#83B58A]">
                      {activeVideo.format} · {activeVideo.duration}
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#292F31] bg-black p-2">
                    <div
                      className={`relative w-full overflow-hidden bg-black ${
                        activeVideo.aspect === 'landscape'
                          ? 'aspect-video max-h-[52vh]'
                          : 'mx-auto aspect-[9/16] max-h-[56vh] max-w-[310px]'
                      }`}
                    >
                      <video
                        key={activeVideo.videoSrc}
                        src={activeVideo.videoSrc}
                        poster={activeVideo.posterSrc}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs leading-relaxed text-[#A6AAA8]">
                      {activeVideo.caption}
                    </p>

                    {caseStudy.videos.length > 1 && (
                      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {caseStudy.videos.map((v, i) => {
                          const [tw, th] = getPosterSize(v.aspect, v.posterSrc, true);
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => setVideoIdx(i)}
                              className={`flex items-center gap-2 rounded-lg border p-1.5 text-left transition ${
                                i === videoIdx
                                  ? 'border-[#83B58A] bg-[#426B50]/25 text-[#E8E5DC]'
                                  : 'border-[#292F31] bg-[#15191B] text-[#A6AAA8] hover:border-[#426B50]'
                              }`}
                            >
                              <img
                                src={getPosterThumbSrc(v.posterSrc)}
                                alt={v.title}
                                width={tw}
                                height={th}
                                loading="lazy"
                                decoding="async"
                                className="h-8 w-8 shrink-0 rounded object-cover"
                              />
                              <span className="line-clamp-2 font-mono text-[10px] leading-tight">
                                {v.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-[#292F31] bg-[#15191B] p-8 text-center">
                  {caseStudy.logoSrc && (() => {
                    const [lw, lh] = getLogoSize(caseStudy.logoSrc);
                    return (
                      <div
                        className={`mb-5 flex h-24 w-36 items-center justify-center rounded-xl border border-[#A6AAA8]/20 p-3 ${
                          caseStudy.logoDarkBg ? 'bg-[#08090B]' : 'bg-[#E8E5DC]'
                        }`}
                      >
                        <img
                          src={caseStudy.logoSrc}
                          alt={caseStudy.organization}
                          width={lw}
                          height={lh}
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    );
                  })()}
                  <p className="font-mono text-xs tracking-[0.06em] text-[#83B58A] uppercase">
                    {caseStudy.relationship}
                  </p>
                  <h4
                    className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#E8E5DC]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {caseStudy.organization}
                  </h4>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#A6AAA8]">
                    This entry documents product, brand, or community leadership responsibilities rather than standalone video exports.
                  </p>
                </div>
              )}
            </div>

            {/* Right Structured Case Study Narrative */}
            <div className="flex flex-col justify-between bg-[#15191B] p-6 sm:p-8 lg:col-span-6 lg:max-h-[90vh] lg:overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#292F31] pb-4">
                  <div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#83B58A] uppercase">
                      {caseStudy.category} · {caseStudy.period}
                    </span>
                    <h3
                      id="case-modal-title"
                      className="mt-1.5 text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-[#E8E5DC]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {caseStudy.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close case study"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#292F31] bg-[#08090B] text-[#E8E5DC] transition hover:border-[#8E2028] hover:bg-[#8E2028]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-b border-[#292F31] pb-4 text-xs">
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.06em] text-[#A6AAA8] uppercase">
                      My Role
                    </span>
                    <span className="mt-1 block font-semibold text-[#E8E5DC]">
                      {caseStudy.myRole}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.06em] text-[#A6AAA8] uppercase">
                      Client / Organisation
                    </span>
                    <span className="mt-1 block font-semibold text-[#E8E5DC]">
                      {caseStudy.organization} ({caseStudy.relationship})
                    </span>
                  </div>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#83B58A] uppercase">
                      01 · Context
                    </dt>
                    <dd className="mt-1 leading-[1.6] text-[#E8E5DC]/85">
                      {caseStudy.context}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#83B58A] uppercase">
                      02 · Objective
                    </dt>
                    <dd className="mt-1 leading-[1.6] text-[#E8E5DC]/85">
                      {caseStudy.objective}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#83B58A] uppercase">
                      03 · Execution
                    </dt>
                    <dd className="mt-1 leading-[1.6] text-[#E8E5DC]/85">
                      {caseStudy.execution}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#83B58A] uppercase">
                      04 · Deliverables
                    </dt>
                    <dd className="mt-1.5">
                      <ul className="space-y-1.5">
                        {caseStudy.deliverablesSummary.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#E8E5DC]/85"
                          >
                            <Play className="mt-0.5 h-3 w-3 shrink-0 text-[#83B58A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#D4646D] uppercase">
                      05 · Outcome / Status
                    </dt>
                    <dd className="mt-1 border-l-2 border-[#426B50] pl-3 text-xs leading-relaxed text-[#A6AAA8]">
                      {caseStudy.outcome}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#292F31] pt-4">
                  {caseStudy.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#292F31] bg-[#08090B] px-2.5 py-1 font-mono text-[11px] text-[#E8E5DC]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#292F31] pt-4 text-xs">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#292F31] bg-[#08090B] px-4 font-medium text-[#E8E5DC] transition hover:border-[#426B50] hover:bg-[#426B50]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Case
                </button>

                <span className="font-mono text-[11px] text-[#A6AAA8]">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalCount).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#292F31] bg-[#08090B] px-4 font-medium text-[#E8E5DC] transition hover:border-[#426B50] hover:bg-[#426B50]"
                >
                  Next Case
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </MotionConfig>
  );
}
