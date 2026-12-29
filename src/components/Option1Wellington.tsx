import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
} from 'lucide-react';
import { Header, type ModalKind } from './Header';
import { EditorialModal } from './EditorialModal';
import { Reveal } from './Reveal';
import { FooterAccordion } from './FooterAccordion';
import {
  BRANDS,
  DIVISIONS,
  GALLERY_MOMENTS,
  HERITAGE_IMAGE,
  HERO_SLIDES,
  OFFICES,
  PROFILE_PARAGRAPHS,
  PROJECTS,
} from '../data/sayyarData';

export function Option1Wellington() {
  const [modal, setModal] = useState<ModalKind>({ type: 'none' });
  const [heroIndex, setHeroIndex] = useState(0);
  const [introExpanded, setIntroExpanded] = useState(false);
  const [activeDivision, setActiveDivision] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);

  // Newsletter state
  const [newsName, setNewsName] = useState('');
  const [newsEmail, setNewsEmail] = useState('');
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsStatus, setNewsStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [newsMessage, setNewsMessage] = useState('');

  // Horizontal scroll refs
  const brandsScrollRef = useRef<HTMLDivElement>(null);
  const momentsScrollRef = useRef<HTMLDivElement>(null);

  // Gentle auto-advance hero slider (pauses when modal open)
  useEffect(() => {
    if (modal.type !== 'none') return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [modal.type]);

  const currentHero = HERO_SLIDES[heroIndex];
  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const currentProject = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsName.trim()) {
      setNewsStatus('error');
      setNewsMessage('Please enter your name.');
      return;
    }
    if (!newsEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsStatus('error');
      setNewsMessage('Please enter a valid email address.');
      return;
    }
    if (!newsConsent) {
      setNewsStatus('error');
      setNewsMessage('Please confirm the privacy notice to subscribe.');
      return;
    }
    setNewsStatus('success');
    setNewsMessage('Thank you for subscribing to Sayyar Trading Agencies updates.');
    setNewsName('');
    setNewsEmail('');
    setNewsConsent(false);
  };

  const scrollStrip = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#1c2633]">
      {/* Fixed Floating Overlay Header — original Option 1 design with old sayyar.bh menu items */}
      <Header variant="wellington" onOpenModal={setModal} />

      <main>
        {/* ================================================================
            SECTION 1: FULL-VIEWPORT HERO (mirrors Wellington hero 1:1)
        ================================================================ */}
        <section
          id="hero"
          className="relative flex h-[90svh] min-h-[560px] max-h-[960px] w-full flex-col justify-end overflow-hidden bg-[#061a33] sm:h-[92svh] sm:min-h-[620px]"
        >
          {/* Cross-fading sharp hero photography with slow Ken Burns motion */}
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={`${slide.id}-${idx === heroIndex ? heroIndex : 'idle'}`}
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              decoding="sync"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx === heroIndex ? 'animate-ken-burns opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Measured atmospheric navy scrim for crisp readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#041122]/65 via-[#061a33]/35 to-[#041122]/85" />

          {/* Subtle center circular slide control ring echoing reference geometry */}
          <button
            type="button"
            onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label={`Advance showcase slide (${heroIndex + 1} of ${HERO_SLIDES.length})`}
            className="absolute left-1/2 top-[36%] z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 transition-all duration-300 hover:scale-105 hover:border-white/60 sm:top-[47%] sm:h-20 sm:w-20 md:h-24 md:w-24"
          >
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeDasharray="295"
                strokeDashoffset={295 - ((heroIndex + 1) / HERO_SLIDES.length) * 295}
                className="transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </svg>
            <span className="absolute text-[10px] tracking-[0.18em] text-white/90 tabular-nums">
              {heroIndex + 1}/{HERO_SLIDES.length}
            </span>
          </button>

          {/* Bottom centered display headline + bottom-right sharp navy CTA */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-6 sm:pb-12 md:px-12 md:pb-16">
            <div className="flex flex-col items-center justify-center text-center">
              <h1
                key={currentHero.id}
                className="animate-fade-up font-editorial max-w-4xl text-balance text-[24px] font-light leading-[1.16] tracking-[0.06em] text-white uppercase sm:text-4xl md:text-[50px]"
              >
                {currentHero.titleLine1}
                <br />
                {currentHero.titleLine2}
              </h1>
            </div>

            <div className="mt-6 flex justify-center md:mt-0 md:justify-end">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('divisions');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[44px] cursor-pointer border border-white/65 bg-[#002a5c]/90 px-6 py-2.5 text-[11px] font-medium tracking-[0.1em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#143f73]"
              >
                Explore our divisions
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: EDITORIAL INTRODUCTION (mirrors Wellington intro)
        ================================================================ */}
        <section id="about" className="w-full bg-[#f4f5f7] py-16 md:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-6 md:px-12">
            {/* Script eyebrow + extending hairline */}
            <Reveal className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-5">
              <span className="font-calligraphy shrink-0 text-[26px] leading-none text-[#3c5472] sm:text-[28px] md:text-[32px]">
                Sayyar Trading Agencies
              </span>
              <span className="animate-hairline h-px w-16 bg-[#c8cfd8] sm:w-28" aria-hidden="true" />
            </Reveal>

            {/* Primary serif uppercase display heading */}
            <Reveal delay={90}>
              <h2 className="font-editorial mt-3 max-w-4xl text-balance text-[26px] font-light leading-[1.16] tracking-[0.04em] text-[#002a5c] uppercase sm:text-3xl md:text-[42px]">
                A Diversified Business Group Serving Private and Public Sectors
              </h2>
            </Reveal>

            {/* Asymmetric two-column split below heading */}
            <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-12 md:gap-12">
              <Reveal delay={150} className="md:col-span-4">
                <p className="text-[11px] font-normal leading-[1.85] tracking-[0.14em] text-[#4c5a6a] uppercase">
                  Established in 1978
                  <br />
                  Kingdom of Bahrain
                </p>
              </Reveal>

              <Reveal delay={210} className="md:col-span-8">
                <p className="drop-cap-navy text-[14px] leading-[1.9] text-[#354252]">
                  {PROFILE_PARAGRAPHS[1]}
                </p>
                <p className="mt-4 text-[14px] leading-[1.9] text-[#354252]">
                  {PROFILE_PARAGRAPHS[0]}
                </p>

                {introExpanded && (
                  <div className="animate-fade-up mt-4 space-y-4 text-[14px] leading-[1.9] text-[#354252]">
                    {PROFILE_PARAGRAPHS.slice(2).map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setIntroExpanded((v) => !v)}
                  className="mt-4 cursor-pointer text-[12px] font-medium tracking-[0.06em] text-[#002a5c] underline-offset-4 transition-opacity hover:underline"
                >
                  {introExpanded ? 'Read less' : 'Read more'}
                </button>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: DARK NAVY HERITAGE & 4-COLUMN DIVISIONS
            (mirrors Wellington dark olive rooms/cuisine/events/spa band)
        ================================================================ */}
        <section id="divisions" className="w-full bg-[#061a33] py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 md:px-12">
            {/* Band header row */}
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <h2 className="font-editorial text-[26px] font-light tracking-[0.06em] text-white uppercase sm:text-3xl md:text-[42px]">
                  Sayyar Trading Agencies
                </h2>
                <p className="drop-cap-light mt-4 text-[13px] leading-[1.85] text-white/85">
                  A family enterprise operating in the Kingdom of Bahrain, Qatar, and Saudi
                  Arabia, committed to delivering quality products and specialized services.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModal({ type: 'profile' })}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-opacity hover:opacity-75 md:self-auto"
              >
                Learn more about Sayyar
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </Reveal>
          </div>

          {/* Full-width hairline-bordered 4-column grid (smooth snap scroller on mobile) */}
          <div className="mt-10 flex items-center justify-between px-5 text-[10px] font-medium tracking-[0.14em] text-white/65 uppercase sm:hidden">
            <span>01 — 0{DIVISIONS.length}</span>
            <span className="inline-flex items-center gap-1.5">
              Swipe to explore <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
            </span>
          </div>
          <div className="mt-3 border-y border-white/15 sm:mt-14">
            <div className="mobile-scroller no-scrollbar flex w-full divide-x divide-white/15 overflow-x-auto sm:grid sm:grid-cols-2 sm:divide-x-0 lg:grid-cols-4 lg:divide-x">
              {DIVISIONS.map((division, idx) => (
                <button
                  key={division.id}
                  type="button"
                  onMouseEnter={() => setActiveDivision(idx)}
                  onFocus={() => setActiveDivision(idx)}
                  onClick={() => {
                    setActiveDivision(idx);
                    setModal({ type: 'divisions', id: division.id });
                  }}
                  className="group relative flex min-h-[420px] w-[82vw] max-w-[320px] shrink-0 snap-start cursor-pointer flex-col items-center justify-between overflow-hidden bg-[#061a33] px-5 py-12 text-center focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-white/60 sm:min-h-[500px] sm:w-full sm:max-w-none sm:px-7 sm:py-14 md:min-h-[540px] md:px-9 md:py-16"
                >
                  {/* Full-bleed background photo that smoothly fills the column on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden="true"
                  >
                    <img
                      src={division.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-105 object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-focus-visible:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#041122]/60 via-[#061a33]/35 to-[#041122]/85" />
                  </div>

                  {/* Top centered uppercase serif title */}
                  <h3 className="font-editorial relative z-10 min-h-[3.2rem] text-base font-normal leading-snug tracking-[0.12em] text-white/95 uppercase transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 md:text-[18px]">
                    {division.title}
                  </h3>

                  {/* Default resting portrait thumbnail (fades out softly on hover) */}
                  <div className="relative z-10 mt-6 w-full max-w-[235px] overflow-hidden bg-[#0e2645] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-95 group-hover:opacity-0 group-focus-visible:opacity-0">
                    <img
                      src={division.image}
                      alt={division.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-center"
                    />
                  </div>

                  {/* Hover reveal overlay: subtitle, concise description, and alabaster button */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-5 flex-col items-center px-6 pb-11 text-center opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <p className="font-editorial text-[17px] font-normal leading-snug tracking-[0.06em] text-white uppercase">
                      {division.hoverSubtitle}
                    </p>
                    <p className="mt-3 max-w-[290px] text-[12px] font-light leading-[1.65] text-white/90">
                      {division.shortDescription}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 bg-[#f4f5f7] px-6 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#002a5c] transition-colors group-hover:hover:bg-white">
                      More information
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Minimal bottom centered carousel pager */}
          <div className="mt-6 flex items-center justify-center gap-4 text-[12px] tracking-[0.18em] text-white/80 tabular-nums sm:mt-8 sm:gap-5">
            <button
              type="button"
              onClick={() =>
                setActiveDivision((prev) => (prev - 1 + DIVISIONS.length) % DIVISIONS.length)
              }
              aria-label="Previous division"
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.2} />
            </button>
            <span>
              <strong className="font-medium text-white">{activeDivision + 1}</strong> /{' '}
              {DIVISIONS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveDivision((prev) => (prev + 1) % DIVISIONS.length)}
              aria-label="Next division"
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.2} />
            </button>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: 50/50 ASYMMETRIC HERITAGE SPLIT
            (mirrors "ENJOY THE WELLINGTON Experience")
        ================================================================ */}
        <section className="grid w-full grid-cols-1 md:grid-cols-2">
          {/* Left: White framed ultra-sharp Manama showroom photograph */}
          <div className="flex items-center justify-center bg-[#f4f5f7] p-6 sm:p-12 md:p-16 lg:p-20">
            <Reveal variant="scale" className="aspect-square w-full max-w-[520px] overflow-hidden bg-[#061a33]">
              <img
                src={HERITAGE_IMAGE}
                alt="Sayyar Trading Agencies flagship luxury showroom in Manama, Bahrain"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
              />
            </Reveal>
          </div>

          {/* Right: Cool architectural stone panel with serif + script display */}
          <div className="flex items-center bg-[#ebedf0] px-5 py-12 sm:px-14 sm:py-16 md:px-16 lg:px-24">
            <Reveal delay={120} direction="left" className="max-w-md">
              <h2 className="font-editorial text-[32px] font-light leading-[1.08] tracking-[0.04em] text-[#3c5472] uppercase sm:text-4xl lg:text-[48px]">
                Discover
                <br />
                the Sayyar
                <span className="font-calligraphy mt-1 block text-[38px] font-normal normal-case leading-[0.85] tracking-normal text-[#002a5c] sm:text-[46px] lg:text-[56px]">
                  Heritage
                </span>
              </h2>

              {/* Minimal crest line ornament echoing reference icon */}
              <svg
                className="mt-10 h-5 w-7 text-[#002a5c]/60"
                viewBox="0 0 32 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2 16L0 5l8 5 8-9 8 9 8-5-2 11H2zm0 2h28v2H2v-2z" />
              </svg>

              <p className="mt-5 text-[12px] font-normal leading-[1.85] tracking-[0.12em] text-[#354252] uppercase">
                Empowering employees and encouraging thought leadership within an ethic-driven
                corporate culture committed to quality and customer service.
              </p>

              <button
                type="button"
                onClick={() => setModal({ type: 'profile' })}
                className="group mt-8 inline-flex cursor-pointer items-center gap-2 border border-[#002a5c]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#002a5c] hover:text-white"
              >
                Discover the profile
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.3}
                />
              </button>
            </Reveal>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: FULL-BLEED IMMERSIVE LANDMARK SHOWCASE
            (mirrors "THE PLEASURE OF EXPERIENCING MADRID")
        ================================================================ */}
        <section
          id="projects"
          className="relative flex min-h-[580px] w-full flex-col justify-between overflow-hidden bg-[#061a33] py-16 text-white md:min-h-[760px] md:py-24"
        >
          {/* Full-bleed crisp background project photo with gentle Ken Burns motion */}
          {PROJECTS.map((project, idx) => (
            <img
              key={`${project.id}-${idx === projectIndex ? projectIndex : 'idle'}`}
              src={project.image}
              alt={project.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
                idx === projectIndex ? 'animate-ken-burns opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Deep navy editorial overlay scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#041122]/80 via-[#061a33]/48 to-[#041122]/90" />

          {/* Top centered heading */}
          <Reveal className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-6">
            <h2 className="font-editorial text-[22px] font-light leading-[1.2] tracking-[0.1em] text-white uppercase sm:text-2xl md:text-[34px]">
              Landmark Projects in
              <br />
              Bahrain
            </h2>
          </Reveal>

          {/* Lower featured project title + 3-column interactive switcher */}
          <div className="relative z-10 mx-auto w-full max-w-[1260px] px-5 sm:px-6 md:px-12">
            <div key={currentProject.id} className="animate-fade-up text-center">
              <h3 className="font-editorial text-[22px] font-light tracking-[0.08em] text-white uppercase sm:text-2xl sm:tracking-[0.1em] md:text-[36px]">
                {currentProject.title}
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-2 items-start gap-6 border-t border-white/15 pt-8 md:mt-10 md:grid-cols-12 md:gap-10 md:pt-10">
              {/* Previous project button */}
              <div className="order-2 flex justify-start md:order-1 md:col-span-3">
                <button
                  type="button"
                  onClick={() =>
                    setProjectIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  className="group inline-flex min-h-[44px] cursor-pointer flex-col items-start gap-1.5 text-left text-[11px] font-medium tracking-[0.14em] text-white/85 uppercase transition-colors hover:text-white md:tracking-[0.16em]"
                >
                  <span>{prevProject.shortTitle}</span>
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    strokeWidth={1.3}
                  />
                </button>
              </div>

              {/* Center editorial description with ornate drop cap */}
              <div key={`desc-${currentProject.id}`} className="animate-fade-up order-1 col-span-2 md:order-2 md:col-span-6">
                <p className="drop-cap-light text-[13px] leading-[1.85] text-white/90 md:text-[14px]">
                  {currentProject.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-start gap-3 text-[11px] tracking-[0.14em] text-white/70 uppercase sm:gap-4">
                  <span>{currentProject.location}</span>
                  {currentProject.website && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{currentProject.website}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Next project button */}
              <div className="order-3 flex justify-end md:col-span-3">
                <button
                  type="button"
                  onClick={() => setProjectIndex((prev) => (prev + 1) % PROJECTS.length)}
                  className="group inline-flex min-h-[44px] cursor-pointer flex-col items-end gap-1.5 text-right text-[11px] font-medium tracking-[0.14em] text-white/85 uppercase transition-colors hover:text-white md:tracking-[0.16em]"
                >
                  <span>{nextProject.shortTitle}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.3}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: REGIONAL GCC PRESENCE (3 square tiles)
            (mirrors "IN THE PRIME SALAMANCA NEIGHBOURHOOD / Salamanca")
        ================================================================ */}
        <section id="locations" className="w-full bg-[#f4f5f7] py-16 md:py-28">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-6 md:px-12">
            {/* Centered stacked editorial header */}
            <Reveal className="text-center">
              <p className="text-[11px] font-normal tracking-[0.2em] text-[#566374] uppercase">
                Sayyar Trading Agencies
              </p>
              <h2 className="font-editorial mx-auto mt-3 max-w-2xl text-balance text-[26px] font-light leading-[1.14] tracking-[0.06em] text-[#3c5472] uppercase sm:text-3xl md:text-[42px]">
                Across Three Key GCC Markets
              </h2>
              <p className="font-calligraphy mt-1 text-[38px] leading-none text-[#002a5c] sm:text-[44px] md:text-[54px]">
                Regional
              </p>
            </Reveal>

            {/* Two-column body: text left + 3 crisp square photo cards right */}
            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <Reveal delay={80} className="lg:col-span-4">
                <p className="drop-cap-navy text-[14px] leading-[1.85] text-[#354252]">
                  The Sayyar Group has established active offices serving private and public
                  sector clients across the Kingdom of Bahrain, the State of Qatar, and the
                  Kingdom of Saudi Arabia.
                </p>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                  className="group mt-7 inline-flex cursor-pointer items-center gap-2 border border-[#002a5c]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#002a5c] hover:text-white"
                >
                  Contact details
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.3}
                  />
                </button>
              </Reveal>

              <div className="lg:col-span-8">
                <div className="mb-3 flex items-center justify-end text-[10px] font-medium tracking-[0.14em] text-[#5c6878] uppercase sm:hidden">
                  <span className="inline-flex items-center gap-1.5">
                    Swipe <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
                  </span>
                </div>
                <div className="mobile-scroller no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:px-0 sm:scroll-px-0">
                  {OFFICES.map((office, idx) => (
                    <Reveal
                      key={office.id}
                      delay={120 + idx * 100}
                      className="w-[74vw] max-w-[280px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                    >
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'offices', id: office.id })}
                        className="group w-full cursor-pointer text-center"
                      >
                        <div className="aspect-square w-full overflow-hidden bg-[#dce1e7]">
                          <img
                            src={office.image}
                            alt={office.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-[#002a5c] uppercase transition-opacity group-hover:opacity-75">
                          {office.country}
                        </p>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: DARK NAVY CORPORATE BROCHURE STRIP
            (mirrors "Our proposals / FOR AN UNFORGETTABLE STAY | SEE ALL →")
        ================================================================ */}
        <section className="w-full bg-[#061a33] py-12 text-white md:py-14">
          <Reveal className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6 md:px-12">
            <div>
              <p className="font-calligraphy text-[32px] leading-[0.85] text-white sm:text-[38px] md:text-[44px]">
                Corporate brochure
              </p>
              <p className="mt-2 text-[13px] font-light tracking-[0.14em] text-white/90 uppercase sm:text-[14px] md:text-[18px]">
                Explore our complete profile &amp; services
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModal({ type: 'brochure' })}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
            >
              See overview
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </Reveal>
        </section>

        {/* ================================================================
            SECTION 8: LANDMARK MOMENTS HORIZONTAL GALLERY
            (mirrors "WELLINGTON MOMENTS / HOTELWELLINGTONMADRID 📷")
        ================================================================ */}
        <section className="w-full bg-white py-16 md:py-24">
          <Reveal className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 pb-6 sm:px-6 sm:pb-8 md:px-12">
            <h2 className="font-editorial text-lg font-light tracking-[0.1em] text-[#3c5472] uppercase sm:text-xl sm:tracking-[0.12em] md:text-[26px]">
              Landmark Moments
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollStrip(momentsScrollRef, -1)}
                aria-label="Scroll gallery left"
                className="hidden cursor-pointer p-1 text-[#002a5c]/50 transition-colors hover:text-[#002a5c] sm:inline-flex"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(momentsScrollRef, 1)}
                aria-label="Scroll gallery right"
                className="hidden cursor-pointer p-1 text-[#002a5c]/50 transition-colors hover:text-[#002a5c] sm:inline-flex"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#3c5472] uppercase transition-opacity hover:opacity-75"
              >
                Sayyar.bh
                <Instagram className="h-4 w-4" strokeWidth={1.4} />
              </button>
            </div>
          </Reveal>

          <div
            ref={momentsScrollRef}
            className="mobile-scroller no-scrollbar flex gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:gap-5 sm:px-6 sm:scroll-px-6 md:gap-6 md:px-12"
          >
            {GALLERY_MOMENTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70} className="shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'project', id: item.id.startsWith('gallery') ? PROJECTS[idx % 3].id : item.id })}
                  className="group relative aspect-square w-[76vw] max-w-[260px] shrink-0 cursor-pointer overflow-hidden bg-[#ebedf0] sm:w-[250px] md:w-[270px]"
                  aria-label={`Inspect ${item.shortTitle}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 9: NEWSLETTER SIGNUP BAND
            (mirrors Wellington "Newsletter / STAY UP TO DATE...")
        ================================================================ */}
        <section id="newsletter" className="w-full bg-[#ebedf0] py-14 md:py-20">
          <Reveal className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-5 sm:px-6 md:grid-cols-12 md:items-start md:px-12">
            <div className="md:col-span-4">
              <p className="font-calligraphy text-[34px] leading-[0.85] text-[#002a5c] sm:text-[38px]">
                Newsletter
              </p>
              <p className="mt-2 text-[13px] font-light leading-[1.45] tracking-[0.12em] text-[#3c5472] uppercase sm:text-[14px]">
                Stay up to date with
                <br />
                our latest news
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="md:col-span-8">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={newsName}
                  onChange={(e) => {
                    setNewsName(e.target.value);
                    if (newsStatus !== 'idle') setNewsStatus('idle');
                  }}
                  className="min-h-[44px] border-b border-[#b9c1cc] bg-white/70 px-4 py-2.5 text-[13px] text-[#1c2633] placeholder-[#6c7888] outline-none transition-colors focus:border-[#002a5c] sm:col-span-5"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newsEmail}
                  onChange={(e) => {
                    setNewsEmail(e.target.value);
                    if (newsStatus !== 'idle') setNewsStatus('idle');
                  }}
                  className="min-h-[44px] border-b border-[#b9c1cc] bg-white/70 px-4 py-2.5 text-[13px] text-[#1c2633] placeholder-[#6c7888] outline-none transition-colors focus:border-[#002a5c] sm:col-span-5"
                />
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer bg-[#002a5c] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] text-white transition-colors hover:bg-[#143f73] sm:col-span-2"
                >
                  Send
                </button>
              </div>

              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[10px] leading-[1.55] text-[#5c6878]">
                <input
                  type="checkbox"
                  checked={newsConsent}
                  onChange={(e) => {
                    setNewsConsent(e.target.checked);
                    if (newsStatus !== 'idle') setNewsStatus('idle');
                  }}
                  className="mt-0.5 h-3.5 w-3.5 accent-[#002a5c]"
                />
                <span>
                  I consent to receiving corporate news and product updates from Sayyar Trading
                  Agencies W.L.L. (P.O. Box 549, Manama, Kingdom of Bahrain). Inquiries may be
                  directed to info@sayyar.bh.
                </span>
              </label>

              {newsStatus !== 'idle' && (
                <p
                  className={`mt-3 text-[12px] font-medium ${
                    newsStatus === 'error' ? 'text-red-700' : 'text-[#002a5c]'
                  }`}
                >
                  {newsMessage}
                </p>
              )}
            </form>
          </Reveal>
        </section>
      </main>

      {/* ================================================================
          SECTION 10: MAIN EDITORIAL FOOTER
          (mirrors Wellington soft crest-patterned footer 1:1)
      ================================================================ */}
      <footer className="relative overflow-hidden bg-[#eff1f4] py-16 md:py-20">
        {/* Subtle decorative geometric emblem background echoing reference motif */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#002a5c]/[0.03]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="sayyar-crest-pattern" width="220" height="220" patternUnits="userSpaceOnUse">
              <circle cx="110" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="18" />
              <circle cx="60" cy="110" r="36" fill="none" stroke="currentColor" strokeWidth="18" />
              <circle cx="160" cy="110" r="36" fill="none" stroke="currentColor" strokeWidth="18" />
              <circle cx="110" cy="160" r="36" fill="none" stroke="currentColor" strokeWidth="18" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sayyar-crest-pattern)" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-6 px-5 sm:px-6 md:grid-cols-12 md:gap-12 md:px-12">
          {/* Center column shown first on mobile for crisp identity */}
          <div className="order-1 flex flex-col items-center gap-5 md:order-2 md:col-span-4">
            <img
              src="/assets/sayyar/sayyar-logo-navy.png"
              alt="Sayyar Trading Agencies"
              referrerPolicy="no-referrer"
              className="h-16 w-auto object-contain sm:h-20 md:h-24"
            />
            <div className="flex items-center gap-5 text-[#002a5c] md:hidden">
              <button
                type="button"
                onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                aria-label="Sayyar Facebook"
                className="cursor-pointer p-1 transition-opacity hover:opacity-70"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                aria-label="Sayyar Instagram"
                className="cursor-pointer p-1 transition-opacity hover:opacity-70"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Left column: social icons (desktop) + collapsible Quick Links (mobile) */}
          <div className="order-2 border-t border-[#002a5c]/15 md:order-1 md:col-span-4 md:flex md:flex-col md:items-start md:gap-6 md:border-t-0">
            <div className="hidden items-center gap-4 text-[#002a5c] md:flex">
              <button
                type="button"
                onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                aria-label="Sayyar Facebook"
                className="cursor-pointer transition-opacity hover:opacity-70"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                aria-label="Sayyar Instagram"
                className="cursor-pointer transition-opacity hover:opacity-70"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
            <FooterAccordion
              title="Quick Links"
              theme="light-navy"
              hideDesktopHeading
              headingClassName="text-[11px] font-medium tracking-[0.14em] text-[#002a5c] uppercase"
            >
              <nav className="flex flex-col items-start gap-2.5 text-[11px] font-medium tracking-[0.14em] text-[#455466] uppercase md:flex-row md:flex-wrap md:gap-5">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'profile' })}
                  className="cursor-pointer py-0.5 transition-colors hover:text-[#002a5c]"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'careers' })}
                  className="cursor-pointer py-0.5 transition-colors hover:text-[#002a5c]"
                >
                  Careers
                </button>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                  className="cursor-pointer py-0.5 transition-colors hover:text-[#002a5c]"
                >
                  Contact
                </button>
              </nav>
            </FooterAccordion>
          </div>

          {/* Right column: collapsible Headquarters & Direct Contact on mobile, 2-col static on desktop */}
          <div className="order-3 grid grid-cols-1 gap-0 text-[11px] leading-[1.9] tracking-[0.1em] text-[#4a5869] uppercase md:col-span-4 md:grid-cols-2 md:gap-4 md:text-left md:text-[10px] md:tracking-[0.12em]">
            <FooterAccordion
              title="Headquarters"
              theme="light-navy"
              hideDesktopHeading
              headingClassName="text-[11px] font-medium tracking-[0.14em] text-[#002a5c] uppercase"
            >
              <div>
                <p className="font-medium text-[#002a5c]">Sayyar Trading Agencies</p>
                <p>P.O. Box 549, Manama</p>
                <p>Kingdom of Bahrain</p>
              </div>
            </FooterAccordion>
            <FooterAccordion
              title="Direct Contact"
              theme="light-navy"
              hideDesktopHeading
              headingClassName="text-[11px] font-medium tracking-[0.14em] text-[#002a5c] uppercase"
            >
              <div className="tabular-nums">
                <p>+973 17290111</p>
                <p>Fax: +973 17290507</p>
                <p>info@sayyar.bh</p>
              </div>
            </FooterAccordion>
          </div>
        </div>
      </footer>

      {/* ================================================================
          SECTION 11: BRAND PARTNERS HORIZONTAL CAROUSEL
          (all 19 unique logos from brands.php — zero duplicates!)
      ================================================================ */}
      <section className="w-full border-t border-[#e4e8ee] bg-white py-8">
        <div className="relative mx-auto flex max-w-[1380px] items-center px-2 sm:px-6 md:px-12">
          <button
            type="button"
            onClick={() => scrollStrip(brandsScrollRef, -1)}
            aria-label="Scroll brands left"
            className="mr-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#002a5c]/65 transition-colors hover:text-[#002a5c] sm:mr-3"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <div
            ref={brandsScrollRef}
            className="mobile-scroller-free no-scrollbar flex flex-1 items-center gap-8 overflow-x-auto py-2 sm:gap-10 md:gap-12"
          >
            {BRANDS.map((brand) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => setModal({ type: 'brands' })}
                title={brand.name}
                className="shrink-0 snap-start cursor-pointer opacity-60 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto max-w-[116px] object-contain md:h-10"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollStrip(brandsScrollRef, 1)}
            aria-label="Scroll brands right"
            className="ml-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#002a5c]/65 transition-colors hover:text-[#002a5c] sm:ml-3"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </section>

      {/* ================================================================
          SECTION 12: BOTTOM DEEP NAVY COPYRIGHT BAR
      ================================================================ */}
      <div className="w-full bg-[#002a5c] pt-4 pb-20 text-white/80 sm:py-4">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-3 px-5 text-center text-[10px] tracking-[0.1em] sm:flex-row sm:px-6 sm:text-left md:px-12">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <span>© Sayyar Trading Agencies. All Rights Reserved.</span>
            <button
              type="button"
              onClick={() => setModal({ type: 'profile' })}
              className="cursor-pointer transition-colors hover:text-white"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'brands' })}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Brands We Serve
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Contact Details
            </button>
          </div>
          <span className="text-white/65">Kingdom of Bahrain · Est. 1978</span>
        </div>
      </div>

      {/* Interactive Single-Page Modals (Zero Extra Pages) */}
      <EditorialModal modal={modal} onClose={() => setModal({ type: 'none' })} onSwitch={setModal} />
    </div>
  );
}
