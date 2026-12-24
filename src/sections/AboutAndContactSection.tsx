import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CASE_STUDIES,
  PROFILE,
  getLogoSize,
  getPosterSize,
} from '../data/portfolio';
import { LazyDoom3D } from '../components/LazyDoom3D';

const PROJECT_TYPES = [
  'Video Editing & Motion Graphics',
  'Social Media & Content Strategy',
  'Graphic Design & Brand Creatives',
  'Full-Time / Internship Role Inquiry',
  'Website / Digital Product Collaboration',
];

interface AboutAndContactSectionProps {
  onOpenCaseById: (caseId: string) => void;
}

export function AboutAndContactSection({
  onOpenCaseById,
}: AboutAndContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [handoffText, setHandoffText] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [footerSpinTick, setFooterSpinTick] = useState(0);

  // Live Featured Work Mini-Player transferred cleanly from Hero into About
  const aboutSectionRef = useRef<HTMLElement>(null);
  const reelVideoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const featuredReels = [
    CASE_STUDIES.find((c) => c.id === 'score-with-chitti')?.videos[0],
    CASE_STUDIES.find((c) => c.id === 'gitam-athletics-events')?.videos[0],
    CASE_STUDIES.find((c) => c.id === 'whyusmedia-motion-craft')?.videos[2],
  ].filter(Boolean);

  const currentReel = featuredReels[activeVideoIdx] ?? CASE_STUDIES[0].videos[0];
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  useEffect(() => {
    const el = aboutSectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = reelVideoRef.current;
    if (!v) return;
    if (inView && !reducedMotion) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, currentReel?.videoSrc, reducedMotion]);

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== '') return;

    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${projectType} — ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Rishikesh,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${projectType}\n\nDetails:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setHandoffText(
      `Your email app has been opened to send directly to ${PROFILE.email}. You can also reach out instantly on WhatsApp.`
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked fallback ignored
    }
  };

  return (
    <>
      {/* SECTION F — ABOUT ME (Houses Transferred Hero Matter + Dark Doomsday Palette) */}
      <section
        ref={aboutSectionRef}
        id="about"
        data-nav-theme="dark"
        className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#426B50]/35 bg-[#0C100E] py-20 text-[#E8E5DC] sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Portrait + Transferred Showreel Previewer */}
            <div className="space-y-6 lg:col-span-4">
              <div className="overflow-hidden rounded-xl bg-[#08090B]">
                <img
                  src={PROFILE.portraitSrc}
                  alt="Rishikesh — Creative Strategist and Video Editor"
                  width={960}
                  height={680}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/4.35] w-full object-cover object-top"
                />
              </div>

              {currentReel && (() => {
                const [rw, rh] = getPosterSize(currentReel.aspect, currentReel.posterSrc);
                return (
                  <div className="flex items-center gap-2.5">
                    <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[#292F31] bg-[#15191B] p-1.5">
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#08090B]">
                        {inView ? (
                          <video
                            ref={reelVideoRef}
                            key={currentReel.videoSrc}
                            src={currentReel.videoSrc}
                            poster={currentReel.posterSrc}
                            muted={muted}
                            loop
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <img
                            src={currentReel.posterSrc}
                            alt={currentReel.title}
                            width={rw}
                            height={rh}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        )}
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute featured reel' : 'Mute featured reel'}
                        className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#08090B]/80 text-[#E8E5DC] transition hover:bg-[#426B50]"
                      >
                        {muted ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-1.5 pt-2 pb-0.5">
                      <p className="truncate text-[11px] font-medium text-[#E8E5DC]">
                        {currentReel.title}
                      </p>
                      <div className="flex shrink-0 gap-1">
                        {featuredReels.map((v, i) => (
                          <button
                            key={v?.id ?? i}
                            type="button"
                            onClick={() => setActiveVideoIdx(i)}
                            aria-label={`Switch featured reel ${i + 1}`}
                            className={`h-5 w-5 rounded-full font-mono text-[9px] transition ${
                              i === activeVideoIdx
                                ? 'bg-[#426B50] text-[#E8E5DC]'
                                : 'bg-[#292F31] text-[#A6AAA8] hover:text-[#E8E5DC]'
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenCaseById(
                        activeVideoIdx === 0
                          ? 'score-with-chitti'
                          : activeVideoIdx === 1
                            ? 'gitam-athletics-events'
                            : 'whyusmedia-motion-craft'
                      )
                    }
                    aria-label="Open case study from mini-player"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#292F31] bg-[#15191B] text-[#E8E5DC] transition hover:border-[#83B58A] hover:bg-[#426B50]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                );
              })()}
            </div>

            {/* Right Transferred Intro Summary + About Copy + Education */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#83B58A]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#83B58A]" />
                <span>{PROFILE.availabilityText}</span>
              </div>

              <span className="mt-5 block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
                05 · About
              </span>
              <h2
                className="mt-2.5 text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#E8E5DC]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Creative execution backed by{' '}
                <span className="text-[#83B58A]">technical fluency.</span>
              </h2>

              <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-[#E8E5DC]/90">
                {PROFILE.heroSummary}
              </p>

              <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-[#A6AAA8]">
                {PROFILE.aboutParagraph}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292F31] pt-6 sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                    Education
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#E8E5DC]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6AAA8]">
                    {PROFILE.education.institution}
                  </p>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.06em] text-[#D4646D] uppercase">
                    Focus
                  </span>
                  <p className="mt-1.5 text-xs leading-[1.6] text-[#A6AAA8]">
                    {PROFILE.education.note}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[#292F31] pt-6">
                <button
                  type="button"
                  onClick={() => onOpenCaseById('social-mitra')}
                  className="inline-flex items-center gap-3 rounded-xl bg-[#D9D5C9] px-4 py-2.5 text-left text-[#08090B] transition hover:bg-[#E8E5DC]"
                >
                  <img
                    src={PROFILE.socialMitraLogoSrc}
                    alt="Social Mitra Student Community symbol"
                    width={getLogoSize(PROFILE.socialMitraLogoSrc)[0]}
                    height={getLogoSize(PROFILE.socialMitraLogoSrc)[1]}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 shrink-0 object-contain"
                  />
                  <div>
                    <span className="block font-mono text-[10px] font-medium text-[#8E2028]">
                      Video Editing Head
                    </span>
                    <span
                      className="block text-sm font-bold tracking-[-0.01em]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Social Mitra Student Community
                    </span>
                  </div>
                  <ArrowUpRight className="ml-2 h-4 w-4 text-[#355A42]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G — CONTACT (Deep Doomsday Gunmetal — matching 3D theme cleanly) */}
      <section
        id="contact"
        data-nav-theme="dark"
        className="bg-armor-grid cv-defer relative overflow-x-clip border-t border-[#292F31] bg-[#121614] py-20 text-[#E8E5DC] sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#83B58A] uppercase">
                06 · Contact
              </span>
              <h2
                className="mt-2.5 text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#E8E5DC]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Have a project that needs creative{' '}
                <span className="text-[#83B58A]">thinking</span> &amp;{' '}
                <span className="text-[#D4646D]">execution?</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-[1.65] text-[#A6AAA8] sm:text-base">
                Available for creative, content, and digital marketing roles as well as select client engagements.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#292F31] bg-[#0B0F0D] p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-semibold text-[#E8E5DC] hover:text-[#83B58A]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#83B58A]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#292F31] bg-[#15191B] px-3 font-mono text-[11px] text-[#E8E5DC] transition hover:border-[#83B58A] hover:bg-[#426B50]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#426B50] bg-[#426B50]/25 p-4 text-sm font-semibold text-[#E8E5DC] transition hover:bg-[#426B50]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#83B58A]" />
                    WhatsApp ({PROFILE.whatsappNumberDisplay})
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#292F31] bg-[#0B0F0D] p-4 text-sm font-semibold text-[#E8E5DC] transition hover:border-[#83B58A]"
                >
                  <span className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#83B58A]" />
                    Instagram ({PROFILE.instagramHandle})
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6AAA8]" />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-[#292F31] bg-[#0B0F0D] p-4 text-sm text-[#A6AAA8]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#83B58A]" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#292F31] bg-[#0B0F0D] p-6 text-[#E8E5DC] sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between border-b border-[#292F31] pb-4">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[#83B58A] uppercase">
                    Direct Project Brief
                  </span>
                  <span className="font-mono text-[11px] text-[#A6AAA8]">
                    Visakhapatnam / Remote
                  </span>
                </div>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website_trap">Leave blank</label>
                  <input
                    id="website_trap"
                    type="text"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="recruiter-name"
                      className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#A6AAA8] uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="recruiter-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name or company"
                      className="mt-2 w-full rounded-lg border border-[#292F31] bg-[#15191B] px-4 py-2.5 text-sm text-[#E8E5DC] placeholder:text-[#A6AAA8]/45 focus:border-[#83B58A] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="recruiter-email"
                      className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#A6AAA8] uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="recruiter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-lg border border-[#292F31] bg-[#15191B] px-4 py-2.5 text-sm text-[#E8E5DC] placeholder:text-[#A6AAA8]/45 focus:border-[#83B58A] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="recruiter-topic"
                    className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#A6AAA8] uppercase"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="recruiter-topic"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#292F31] bg-[#15191B] px-4 py-2.5 text-sm text-[#E8E5DC] focus:border-[#83B58A] focus:outline-none"
                  >
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="recruiter-message"
                    className="block font-mono text-[11px] font-medium tracking-[0.04em] text-[#A6AAA8] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="recruiter-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share role details, project scope, or timeline..."
                    className="mt-2 w-full rounded-lg border border-[#292F31] bg-[#15191B] px-4 py-2.5 text-sm text-[#E8E5DC] placeholder:text-[#A6AAA8]/45 focus:border-[#83B58A] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#83B58A] px-6 text-xs font-semibold text-[#08090B] transition hover:bg-[#426B50] hover:text-[#E8E5DC]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send via Email
                  </button>

                  <span className="font-mono text-[11px] text-[#A6AAA8]">
                    Opens email client to {PROFILE.email}
                  </span>
                </div>

                {handoffText && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border-l-2 border-[#83B58A] bg-[#15191B] p-3.5 text-xs text-[#E8E5DC]"
                  >
                    {handoffText}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* DOOMSDAY 3D FOOTER STAGE (Borderless Portal + Geometric Doom Logo + Clean Directory) */}
      <footer
        data-nav-theme="dark"
        className="bg-armor-grid cv-defer relative overflow-hidden border-t border-[#426B50]/45 bg-[#08090B] pt-16 pb-12 text-[#E8E5DC] sm:pt-20"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#83B58A] uppercase">
                Visakhapatnam · Editing Since 2020
              </span>

              <h2
                className="mt-3 text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#E8E5DC]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Let&rsquo;s craft visual stories
                <br />
                <span className="text-[#83B58A]">that hold attention.</span>
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#E8E5DC] px-5 text-xs font-semibold text-[#08090B] transition hover:bg-[#83B58A]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Rishikesh
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#426B50] bg-[#15191B] px-5 text-xs font-medium text-[#E8E5DC] transition hover:border-[#83B58A] hover:bg-[#426B50]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#83B58A]" />
                  WhatsApp Direct
                </a>
              </div>
            </div>

            {/* Borderless Portal + Geometric Doom Logo Floating Stage */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setFooterSpinTick((t) => t + 1)}
                className="h-64 w-full cursor-grab active:cursor-grabbing sm:h-72"
                title="Drag or click to pulse Doom Portal & Logo"
              >
                <LazyDoom3D
                  variant="footer-portal"
                  interactiveSpinTick={footerSpinTick}
                />
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-[#292F31] pt-10">
            <div className="grid grid-cols-1 gap-8 border-b border-[#292F31] pb-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <a
                  href="#top"
                  className="inline-block text-2xl font-bold tracking-[-0.03em] text-[#E8E5DC]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Rishikesh<span className="text-[#83B58A]">.</span>
                </a>
                <p className="mt-2 max-w-[38ch] text-xs leading-[1.6] text-[#A6AAA8]">
                  {PROFILE.roleHeadline}. Video editing, graphic design, social media systems, and digital storytelling from {PROFILE.location}.
                </p>
              </div>

              <div className="md:col-span-3">
                <span className="block font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                  Navigate
                </span>
                <ul className="mt-3 space-y-2 text-xs text-[#E8E5DC]/85">
                  <li>
                    <a href="#work" className="hover:text-[#83B58A]">
                      Selected Work
                    </a>
                  </li>
                  <li>
                    <a href="#experience" className="hover:text-[#83B58A]">
                      Experience
                    </a>
                  </li>
                  <li>
                    <a href="#capabilities" className="hover:text-[#83B58A]">
                      Capabilities
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-[#83B58A]">
                      About &amp; Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4">
                <span className="block font-mono text-[10px] tracking-[0.06em] text-[#83B58A] uppercase">
                  Direct Channels
                </span>
                <ul className="mt-3 space-y-2 text-xs text-[#E8E5DC]/85">
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-[#83B58A]"
                    >
                      {PROFILE.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#83B58A]"
                    >
                      WhatsApp: {PROFILE.whatsappNumberDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#83B58A]"
                    >
                      Instagram: {PROFILE.instagramHandle}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#A6AAA8]">
              <p>
                © {currentYear} {PROFILE.name}. Crafted with precision in {PROFILE.location}.
              </p>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#292F31] bg-[#15191B] px-3.5 text-[#E8E5DC] transition hover:border-[#83B58A] hover:bg-[#426B50]"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
