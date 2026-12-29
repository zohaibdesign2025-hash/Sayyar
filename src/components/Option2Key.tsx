import { FormEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Facebook,
  Instagram,
  Mail,
  Phone,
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

export function Option2Key() {
  const [modal, setModal] = useState<ModalKind>({ type: 'none' });

  // Hero inline search state (mirrors Key.co bar)
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [selectedMarket, setSelectedMarket] = useState('all');
  const [selectedExplore, setSelectedExplore] = useState('projects');

  // Carousel scroll refs & progress indicators
  const projectsRef = useRef<HTMLDivElement>(null);
  const [projectsProgress, setProjectsProgress] = useState(0);

  const divisionsRef = useRef<HTMLDivElement>(null);
  const [divisionsProgress, setDivisionsProgress] = useState(0);

  const highlightsRef = useRef<HTMLDivElement>(null);
  const [highlightsProgress, setHighlightsProgress] = useState(0);
  const [brandDot, setBrandDot] = useState(0);

  // Footer newsletter state
  const [footerEmail, setFooterEmail] = useState('');
  const [footerNotice, setFooterNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(
    null
  );

  const handleFooterNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = footerEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFooterNotice({ kind: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setFooterNotice({
      kind: 'ok',
      text: 'Thank you for subscribing to Sayyar Trading Agencies updates.',
    });
    setFooterEmail('');
  };

  // 6 evenly spaced starting indices so each dot shows a full single row of 6 logos covering all 19 brands
  const brandRowStarts = [0, 3, 6, 9, 12, 13];
  const activeBrands = BRANDS.slice(brandRowStarts[brandDot], brandRowStarts[brandDot] + 6);

  const handleScrollProgress = (
    el: HTMLDivElement | null,
    setter: (value: number) => void
  ) => {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setter(0);
      return;
    }
    setter(Math.min(1, Math.max(0, el.scrollLeft / max)));
  };

  const scrollCarousel = (el: HTMLDivElement | null, dir: -1 | 1) => {
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    if (selectedExplore === 'brands') {
      setModal({ type: 'brands' });
      return;
    }
    if (selectedExplore === 'profile') {
      setModal({ type: 'profile', section: 'profile' });
      return;
    }
    if (selectedExplore === 'careers') {
      setModal({ type: 'careers' });
      return;
    }
    if (selectedDivision !== 'all') {
      setModal({ type: 'divisions', id: selectedDivision });
      return;
    }
    if (selectedMarket !== 'all') {
      setModal({ type: 'offices', id: selectedMarket });
      return;
    }
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const signaturePartners = BRANDS.filter((b) =>
    ['roca', 'villeroy-boch', 'scic', 'burbidge', 'dornbracht', 'hansa', 'dupont'].includes(b.slug)
  );

  return (
    <div className="min-h-screen w-full bg-white text-[#1c2633]">
      {/* Top Announcement Bar + Exact Key.co single-row floating Header */}
      <Header variant="key" onOpenModal={setModal} />

      <main>
        {/* ================================================================
            SECTION 1: KEY.CO FULL-BLEED HERO WITH INLINE SEARCH BAR
        ================================================================ */}
        <section
          id="hero"
          className="relative flex min-h-[600px] w-full flex-col items-center justify-center overflow-hidden bg-[#061a33] px-5 pt-32 pb-12 text-center sm:h-[90svh] sm:min-h-[700px] sm:max-h-[880px] sm:px-6 sm:pt-28 sm:pb-16"
        >
          <img
            src={HERO_SLIDES[1].image}
            alt="Durrat al Bahrain crescent waterfront development aerial view"
            referrerPolicy="no-referrer"
            decoding="sync"
            fetchPriority="high"
            className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#041122]/80 via-[#061a33]/52 to-[#041122]/80" />

          {/* Centered Key.co headline, subtitle, and crisp 4-part inline filter bar */}
          <div className="relative z-10 mx-auto w-full max-w-[920px]">
            <h1 className="animate-fade-up font-key-serif mx-auto max-w-3xl text-balance text-[32px] font-normal leading-[1.14] tracking-[-0.01em] text-white sm:text-5xl md:text-[62px]">
              Specialized solutions,
              <br />
              built since 1978
            </h1>
            <p
              style={{ animationDelay: '110ms' }}
              className="animate-fade-up mt-4 text-[10px] font-medium tracking-[0.18em] text-white/90 uppercase sm:mt-5 sm:text-[11px] sm:tracking-[0.2em] md:text-[12px]"
            >
              General Trading &amp; Retail + Hospitality Solutions
            </p>

            {/* Exact Key.co white inline search/filter bar */}
            <form
              onSubmit={handleHeroSearch}
              style={{ animationDelay: '220ms' }}
              className="animate-fade-up mx-auto mt-7 grid w-full max-w-[780px] grid-cols-1 gap-2 bg-transparent sm:mt-9 sm:grid-cols-12"
            >
              <div className="relative sm:col-span-4">
                <select
                  aria-label="Select Division"
                  value={selectedDivision}
                  onChange={(e) => setSelectedDivision(e.target.value)}
                  className="h-12 w-full appearance-none bg-white px-4 pr-9 text-[12px] font-normal text-[#1c2633] outline-none transition-shadow focus:ring-2 focus:ring-[#002a5c]/40"
                >
                  <option value="all">All divisions</option>
                  {DIVISIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title
                        .toLowerCase()
                        .replace(/\b\w/g, (c) => c.toUpperCase())}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#002a5c]"
                  strokeWidth={1.6}
                />
              </div>

              <div className="relative sm:col-span-3">
                <select
                  aria-label="Select Market"
                  value={selectedMarket}
                  onChange={(e) => setSelectedMarket(e.target.value)}
                  className="h-12 w-full appearance-none bg-white px-4 pr-9 text-[12px] font-normal text-[#1c2633] outline-none transition-shadow focus:ring-2 focus:ring-[#002a5c]/40"
                >
                  <option value="all">GCC Markets</option>
                  {OFFICES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.country.charAt(0) + o.country.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#002a5c]"
                  strokeWidth={1.6}
                />
              </div>

              <div className="relative sm:col-span-3">
                <select
                  aria-label="Explore Section"
                  value={selectedExplore}
                  onChange={(e) => setSelectedExplore(e.target.value)}
                  className="h-12 w-full appearance-none bg-white px-4 pr-9 text-[12px] font-normal text-[#1c2633] outline-none transition-shadow focus:ring-2 focus:ring-[#002a5c]/40"
                >
                  <option value="projects">Projects</option>
                  <option value="brands">Brands We Serve</option>
                  <option value="profile">About Us</option>
                  <option value="careers">Careers</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#002a5c]"
                  strokeWidth={1.6}
                />
              </div>

              <button
                type="submit"
                className="h-12 cursor-pointer bg-[#002a5c] px-5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#143f73] sm:col-span-2"
              >
                Explore
              </button>
            </form>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: PROJECTS THAT INSPIRE (mirrors Key.co "Homes that inspire")
        ================================================================ */}
        <section id="projects" className="w-full bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] pl-5 pr-5 sm:pl-6 sm:pr-6 md:pl-16 md:pr-0">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
              {/* Left narrow editorial intro column */}
              <Reveal className="flex flex-col justify-between pr-0 lg:col-span-3 lg:pr-8">
                <div>
                  <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px]">
                    Projects that inspire
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-4 text-[13px] leading-[1.7] text-[#3f3f3f] sm:mt-5">
                    Explore our landmark references across Bahrain—each built on enduring
                    quality, precision supply, and trusted partnerships.
                  </p>
                </div>

                <div className="mt-6 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
                  >
                    View all
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </button>
                </div>
              </Reveal>

              {/* Right horizontal overflowing portrait cards */}
              <div className="relative lg:col-span-9">
                <div className="mb-3 flex items-center justify-end text-[10px] font-medium tracking-[0.14em] text-[#5c6878] uppercase md:hidden">
                  <span className="inline-flex items-center gap-1.5">
                    Swipe to explore <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
                  </span>
                </div>
                <div
                  ref={projectsRef}
                  onScroll={() => handleScrollProgress(projectsRef.current, setProjectsProgress)}
                  className="mobile-scroller no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:-mx-6 sm:gap-5 sm:px-6 sm:scroll-px-6 md:mx-0 md:pl-0 md:pr-6"
                >
                  {PROJECTS.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setModal({ type: 'project', id: project.id })}
                      className="group relative aspect-[3/4] w-[78vw] max-w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px]"
                    >
                      <img
                        src={project.image}
                        alt={project.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/90 via-[#041122]/20 to-transparent" />

                      {/* Signature corner flag matching Key.co "PREMIER" ribbon in Sayyar Navy */}
                      {idx < 2 && (
                        <span className="absolute left-0 top-4 bg-[#002a5c] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
                          Landmark
                        </span>
                      )}

                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <h3 className="font-key-serif text-[21px] font-normal leading-snug">
                          {project.shortTitle}
                        </h3>
                        <p className="mt-1 text-[11px] font-medium tracking-[0.04em] text-white/85">
                          {project.location}
                        </p>
                        <p className="mt-2 text-[11px] text-white/75">
                          {project.website ? project.website : 'Kingdom of Bahrain'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Floating white circular next arrow button (Key.co exact affordance) */}
                <button
                  type="button"
                  onClick={() => scrollCarousel(projectsRef.current, 1)}
                  aria-label="Scroll projects right"
                  className="absolute right-6 top-1/2 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#002a5c] shadow-md transition-transform hover:scale-105 md:flex"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            {/* Horizontal thin progress bar mirroring Key.co */}
            <div className="mt-8 flex items-center gap-0 pr-0 md:pr-16">
              <div className="relative h-[2px] w-full bg-[#e4e8ee]">
                <div
                  className="absolute top-0 h-[2px] bg-[#002a5c] transition-all duration-300"
                  style={{
                    width: '28%',
                    left: `${projectsProgress * 72}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: THREE ALTERNATING 50/50 EDITORIAL STORY ROWS
            (exact Key.co middle rhythm)
        ================================================================ */}
        <section id="about" className="w-full bg-white py-10 md:py-20">
          <div className="mx-auto max-w-[1160px] space-y-14 px-5 sm:px-6 md:space-y-28 md:px-12">
            {/* Row A: Image Left, Text Right */}
            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-16">
              <Reveal variant="scale" className="md:col-span-6 overflow-hidden bg-[#ebedf0]">
                <img
                  src={HERITAGE_IMAGE}
                  alt="Sayyar Trading Agencies flagship showroom interior"
                  referrerPolicy="no-referrer"
                  className="aspect-[5/4] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              </Reveal>
              <Reveal delay={100} direction="left" className="md:col-span-6">
                <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px] md:text-[34px]">
                  A legacy built since 1978
                </h2>
                <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                <p className="mt-5 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[0]}
                </p>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[1]}
                </p>
              </Reveal>
            </div>

            {/* Row B: Text Left, Image Right */}
            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-16">
              <Reveal delay={100} direction="right" className="order-2 md:order-1 md:col-span-6">
                <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px] md:text-[34px]">
                  Solutions to elevate every space
                </h2>
                <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                <p className="mt-5 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[2]}
                </p>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[3]}
                </p>
              </Reveal>
              <Reveal
                variant="scale"
                className="order-1 overflow-hidden bg-[#ebedf0] md:order-2 md:col-span-6"
              >
                <img
                  src={DIVISIONS[1].image}
                  alt="Natural marble and stone fabrication workshop"
                  referrerPolicy="no-referrer"
                  className="aspect-[5/4] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              </Reveal>
            </div>

            {/* Row C: Image Left, Text Right */}
            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-16">
              <Reveal variant="scale" className="md:col-span-6 overflow-hidden bg-[#ebedf0]">
                <img
                  src={DIVISIONS[2].image}
                  alt="Luxury hospitality interior environment"
                  referrerPolicy="no-referrer"
                  className="aspect-[5/4] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              </Reveal>
              <Reveal delay={100} direction="left" className="md:col-span-6">
                <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px] md:text-[34px]">
                  A team focused on every detail
                </h2>
                <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                <p className="mt-5 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[4]}
                </p>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#3f3f3f]">
                  {PROFILE_PARAGRAPHS[5]}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: OUR DIVISIONS SQUARE CAROUSEL
            (mirrors Key.co "Home collections" — Beach / Ski / Desert / Lake)
        ================================================================ */}
        <section id="divisions" className="w-full bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-16">
            <Reveal>
              <h2 className="font-key-serif text-[26px] font-normal text-[#111111] sm:text-[30px] md:text-[34px]">
                Our divisions
              </h2>
              <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
              <p className="mt-4 max-w-xl text-[13px] leading-[1.7] text-[#3f3f3f]">
                Four specialized divisions under Sayyar Trading Agencies, built to serve private
                and public sectors with dependability.
              </p>
            </Reveal>

            <div className="relative mt-8 sm:mt-10">
              <div className="mb-3 flex items-center justify-end text-[10px] font-medium tracking-[0.14em] text-[#5c6878] uppercase md:hidden">
                <span className="inline-flex items-center gap-1.5">
                  Swipe to explore <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
                </span>
              </div>
              <div
                ref={divisionsRef}
                onScroll={() => handleScrollProgress(divisionsRef.current, setDivisionsProgress)}
                className="mobile-scroller no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:-mx-6 sm:gap-6 sm:px-6 sm:scroll-px-6 md:mx-0 md:px-0"
              >
                {DIVISIONS.map((division) => (
                  <button
                    key={division.id}
                    type="button"
                    onClick={() => setModal({ type: 'divisions', id: division.id })}
                    className="group relative aspect-square w-[78vw] max-w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px] lg:w-[310px]"
                  >
                    <img
                      src={division.image}
                      alt={division.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/88 via-[#041122]/25 to-transparent transition-opacity duration-300 group-hover:from-[#041122]/92" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <h3 className="font-key-serif text-[22px] font-normal leading-tight text-white sm:text-[23px]">
                        {division.title
                          .toLowerCase()
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </h3>
                      <p className="mt-1.5 max-h-20 overflow-hidden text-[12px] leading-relaxed text-white/85 opacity-100 transition-all duration-300 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-20 sm:group-hover:opacity-100">
                        {division.hoverSubtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollCarousel(divisionsRef.current, 1)}
                aria-label="Scroll divisions right"
                className="absolute right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#002a5c] shadow-md transition-transform hover:scale-105 md:flex"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-8 relative h-[2px] w-full bg-[#e4e8ee]">
              <div
                className="absolute top-0 h-[2px] bg-[#002a5c] transition-all duration-300"
                style={{
                  width: '32%',
                  left: `${divisionsProgress * 68}%`,
                }}
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: BRANDS WE SERVE (mirrors Key.co "As seen in")
        ================================================================ */}
        <section className="w-full bg-[#f4f6f9] py-16 md:py-24">
          <div className="mx-auto max-w-[1220px] px-5 text-center sm:px-6 md:px-12">
            <Reveal>
              <h2 className="font-key-serif text-[26px] font-normal text-[#111111] sm:text-[30px] md:text-[34px]">
                Brands we serve
              </h2>
              <div className="mx-auto mt-4 h-[2px] w-10 bg-[#002a5c]" />
              <p className="mx-auto mt-4 max-w-2xl text-[13px] leading-[1.7] text-[#3f3f3f]">
                Bringing leading international houses across sanitary ware, kitchens, ceramics,
                and architectural fittings to the GCC market.
              </p>
            </Reveal>

            {/* Single horizontal row of 6 brand logos */}
            <div
              key={brandDot}
              className="animate-fade-up mt-10 grid grid-cols-2 items-center gap-6 sm:mt-12 sm:grid-cols-3 lg:grid-cols-6"
            >
              {activeBrands.map((brand) => (
                <button
                  key={brand.slug}
                  type="button"
                  onClick={() => setModal({ type: 'brands' })}
                  title={brand.name}
                  className="group mx-auto flex h-14 w-full max-w-[140px] cursor-pointer items-center justify-center"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    referrerPolicy="no-referrer"
                    className="max-h-10 w-auto max-w-[125px] object-contain opacity-60 grayscale mix-blend-multiply transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </button>
              ))}
            </div>

            {/* 6 interactive navigation dots */}
            <div
              className="mt-10 flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Brand logo pages"
            >
              {brandRowStarts.map((_, idx) => {
                const isActive = idx === brandDot;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show brand group ${idx + 1} of 6`}
                    onClick={() => setBrandDot(idx)}
                    className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-[transform,background-color] duration-200 ${
                      isActive
                        ? 'scale-125 bg-[#002a5c]'
                        : 'bg-[#c5cdd8] hover:bg-[#7d91ab]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Learn More button below the dots */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setModal({ type: 'brands' })}
                className="group inline-flex cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-7 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
              >
                Learn More
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.4}
                />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: SHOWCASE HIGHLIGHTS CAROUSEL
            (mirrors Key.co "Discover your winter escape")
        ================================================================ */}
        <section className="w-full bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] pl-5 pr-5 sm:pl-6 sm:pr-6 md:pl-16 md:pr-0">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
              <Reveal className="flex flex-col justify-between pr-0 lg:col-span-3 lg:pr-8">
                <div>
                  <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px]">
                    Curated gallery highlights
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-4 text-[13px] leading-[1.7] text-[#3f3f3f] sm:mt-5">
                    From luxury solid-surface collections to flagship Bahraini developments and
                    stone fabrication studios.
                  </p>
                </div>

                <div className="mt-6 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'brochure' })}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
                  >
                    View all
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </button>
                </div>
              </Reveal>

              <div className="relative lg:col-span-9">
                <div className="mb-3 flex items-center justify-end text-[10px] font-medium tracking-[0.14em] text-[#5c6878] uppercase md:hidden">
                  <span className="inline-flex items-center gap-1.5">
                    Swipe to explore <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
                  </span>
                </div>
                <div
                  ref={highlightsRef}
                  onScroll={() =>
                    handleScrollProgress(highlightsRef.current, setHighlightsProgress)
                  }
                  className="mobile-scroller no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:-mx-6 sm:gap-5 sm:px-6 sm:scroll-px-6 md:mx-0 md:pl-0 md:pr-6"
                >
                  {GALLERY_MOMENTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setModal({
                          type: 'project',
                          id: item.id.startsWith('gallery') ? PROJECTS[idx % 3].id : item.id,
                        })
                      }
                      className="group relative aspect-[3/4] w-[78vw] max-w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px]"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/88 via-[#041122]/18 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <h3 className="font-key-serif text-[21px] font-normal leading-snug">
                          {item.shortTitle}
                        </h3>
                        <p className="mt-1 text-[11px] font-medium text-white/85">
                          {item.location}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollCarousel(highlightsRef.current, 1)}
                  aria-label="Scroll highlights right"
                  className="absolute right-6 top-1/2 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#002a5c] shadow-md transition-transform hover:scale-105 md:flex"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className="mt-8 pr-0 md:pr-16">
              <div className="relative h-[2px] w-full bg-[#e4e8ee]">
                <div
                  className="absolute top-0 h-[2px] bg-[#002a5c] transition-all duration-300"
                  style={{
                    width: '28%',
                    left: `${highlightsProgress * 72}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: FULL-BLEED CTA BANNER
            (mirrors Key.co "Stop the endless scrolling / GET STARTED →")
        ================================================================ */}
        <section className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#061a33] px-5 py-16 text-center sm:min-h-[380px] sm:px-6 sm:py-24 md:min-h-[420px]">
          <img
            src={HERO_SLIDES[1].image}
            alt="Durrat al Bahrain waterfront development"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#041122]/62" />
          <Reveal className="relative z-10 max-w-xl">
            <h2 className="font-key-serif text-[28px] font-normal text-white sm:text-3xl md:text-[40px]">
              Build with enduring quality
            </h2>
            <p className="mt-4 text-[13px] font-medium leading-relaxed text-white/90">
              Download our corporate brochure for a complete overview of Sayyar divisions,
              projects, brands, and regional GCC offices.
            </p>
            <button
              type="button"
              onClick={() => setModal({ type: 'brochure' })}
              className="group mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-white px-7 py-3 text-[11px] font-semibold tracking-[0.14em] text-[#002a5c] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4f6f9] sm:mt-8"
            >
              Corporate brochure
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>
          </Reveal>
        </section>

        {/* ================================================================
            SECTION 8: SIGNATURE PARTNERS ROW
            (mirrors Key.co "Our trusted partners")
        ================================================================ */}
        <section className="w-full bg-[#f4f6f9] py-16 md:py-24">
          <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-6 md:px-12">
            <Reveal>
              <h2 className="font-key-serif text-[26px] font-normal text-[#111111] sm:text-[30px] md:text-[34px]">
                Our trusted partners
              </h2>
              <div className="mx-auto mt-4 h-[2px] w-10 bg-[#002a5c]" />
              <p className="mt-4 text-[13px] text-[#3f3f3f]">
                International brands that share our commitment to quality and excellence.
              </p>
            </Reveal>
            {/* Seamless automatic horizontal scrolling marquee */}
            <div className="relative mt-10 overflow-hidden sm:mt-12">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f4f6f9] to-transparent sm:w-16"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f4f6f9] to-transparent sm:w-16"
                aria-hidden="true"
              />
              <div className="animate-partner-marquee flex w-max items-center">
                {[...signaturePartners, ...signaturePartners].map((brand, idx) => (
                  <button
                    key={`${brand.slug}-${idx}`}
                    type="button"
                    onClick={() => setModal({ type: 'brands' })}
                    title={brand.name}
                    className="group mx-6 flex h-12 shrink-0 cursor-pointer items-center justify-center sm:mx-8 md:mx-12"
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      referrerPolicy="no-referrer"
                      className="max-h-9 w-auto max-w-[125px] object-contain opacity-60 grayscale mix-blend-multiply transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 9: EXPLORE LOCATIONS & SITEMAP INDEX
            (mirrors Key.co "Explore locations" multi-column directory)
        ================================================================ */}
        <section id="locations" className="w-full bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-6 md:px-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left narrow column */}
              <Reveal className="flex flex-col justify-between lg:col-span-3">
                <div>
                  <h2 className="font-key-serif text-[26px] font-normal leading-[1.2] text-[#111111] sm:text-[30px]">
                    Explore locations
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-4 text-[13px] leading-[1.7] text-[#3f3f3f] sm:mt-5">
                    Active offices serving private and public sector clients across Bahrain,
                    Qatar, and Saudi Arabia.
                  </p>
                </div>
                <div className="mt-6 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
                  >
                    Contact details
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </button>
                </div>
              </Reveal>

              {/* Right 4-column structured directory (collapsible Plus/Minus accordions on mobile) */}
              <div className="grid grid-cols-1 gap-0 border-t border-black/15 md:grid-cols-4 md:gap-8 md:border-t-0 lg:col-span-9">
                <FooterAccordion
                  title="Regional Offices"
                  theme="light-black"
                  hideDesktopHeading
                  headingClassName="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase"
                >
                  <div className="space-y-6">
                    {OFFICES.map((office) => (
                      <div key={office.id}>
                        <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase">
                          {office.country}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setModal({ type: 'offices', id: office.id })}
                          className="mt-2 block cursor-pointer text-left text-[12px] leading-[1.7] text-[#3f3f3f] transition-colors hover:text-[#002a5c] break-words"
                        >
                          <span className="block">{office.address}</span>
                          <span className="block tabular-nums">{office.tel}</span>
                          <span className="block">{office.email}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </FooterAccordion>

                <FooterAccordion
                  title="Divisions"
                  theme="light-black"
                  headingClassName="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase"
                >
                  <ul className="space-y-2.5 text-[12px] text-[#3f3f3f] md:mt-3">
                    {DIVISIONS.map((d) => (
                      <li key={d.id}>
                        <button
                          type="button"
                          onClick={() => setModal({ type: 'divisions', id: d.id })}
                          className="cursor-pointer py-0.5 text-left transition-colors hover:text-[#002a5c]"
                        >
                          {d.title
                            .toLowerCase()
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </button>
                      </li>
                    ))}
                  </ul>
                </FooterAccordion>

                <FooterAccordion
                  title="Projects"
                  theme="light-black"
                  headingClassName="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase"
                >
                  <ul className="space-y-2.5 text-[12px] text-[#3f3f3f] md:mt-3">
                    {PROJECTS.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => setModal({ type: 'project', id: p.id })}
                          className="cursor-pointer py-0.5 text-left transition-colors hover:text-[#002a5c]"
                        >
                          {p.shortTitle}
                        </button>
                      </li>
                    ))}
                  </ul>
                </FooterAccordion>

                <FooterAccordion
                  title="Company"
                  theme="light-black"
                  headingClassName="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase"
                >
                  <ul className="space-y-2.5 text-[12px] text-[#3f3f3f] md:mt-3">
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'profile' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Profile
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'vision' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Vision, Mission &amp; Values
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'chairman' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Chairman&apos;s Message
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'board' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Board of Directors
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'brands' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Brands We Serve
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'careers' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Careers
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'brochure' })}
                        className="cursor-pointer py-0.5 text-left hover:text-[#002a5c]"
                      >
                        Corporate Brochure
                      </button>
                    </li>
                  </ul>
                </FooterAccordion>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          SECTION 10: ELEVATED MIDNIGHT NAVY FOOTER & COPYRIGHT BAR
      ================================================================ */}
      <footer id="newsletter" className="relative w-full overflow-hidden bg-[#06162b] text-white">
        {/* Subtle architectural top accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#002a5c] via-[#4a74a8]/60 to-[#002a5c]" />

        <div className="mx-auto max-w-[1220px] px-5 sm:px-6 md:px-12">
          {/* Upper Band: Brand Heritage + Working Newsletter Form */}
          <div className="grid grid-cols-1 gap-10 border-b border-white/12 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left: Sayyar Wordmark, Summary & Social Buttons */}
            <div className="lg:col-span-5">
              <img
                src="/assets/sayyar/sayyar-logo-white.png"
                alt="Sayyar Trading Agencies"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain sm:h-14 md:h-16"
              />
              <p className="mt-5 max-w-sm text-[13px] leading-[1.75] text-white/70">
                A diversified family enterprise established in 1978 in the Kingdom of Bahrain,
                serving private and public sectors across Bahrain, Qatar, and Saudi Arabia.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                  aria-label="Sayyar Facebook"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-[#06162b]"
                >
                  <Facebook className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                  aria-label="Sayyar Instagram"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-[#06162b]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <a
                  href="mailto:info@sayyar.bh"
                  aria-label="Email Sayyar Trading Agencies"
                  className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-[#06162b]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Right: Newsletter Subscription Panel */}
            <div className="border border-white/12 bg-white/[0.03] p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-white/65 uppercase">
                Newsletter
              </p>
              <h2 className="font-key-serif mt-2 text-[24px] font-normal leading-snug text-white sm:text-[28px]">
                Stay informed with Sayyar
              </h2>
              <p className="mt-2 text-[13px] leading-[1.65] text-white/70">
                Receive curated updates on new collections, landmark projects, and corporate news.
              </p>

              <form
                onSubmit={handleFooterNewsletter}
                className="mt-6 flex flex-col gap-3 sm:flex-row"
                noValidate
              >
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => {
                    setFooterEmail(e.target.value);
                    if (footerNotice) setFooterNotice(null);
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="h-12 flex-1 border border-white/20 bg-[#041020]/60 px-4 text-[13px] text-white placeholder:text-white/45 outline-none transition-colors focus:border-white/60"
                />
                <button
                  type="submit"
                  className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 bg-white px-6 text-[11px] font-semibold tracking-[0.14em] text-[#06162b] uppercase transition-colors hover:bg-[#e8edf3]"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </button>
              </form>

              {footerNotice && (
                <p
                  className={`mt-3 text-[12px] ${
                    footerNotice.kind === 'error' ? 'text-red-300' : 'text-white/90'
                  }`}
                >
                  {footerNotice.text}
                </p>
              )}
            </div>
          </div>

          {/* Middle Band: Balanced 4-Column Footer Directory (Plus/Minus accordions on mobile) */}
          <div className="grid grid-cols-1 py-4 md:grid-cols-12 md:gap-10 md:py-14">
            <div className="md:col-span-3">
              <FooterAccordion
                title="Company"
                theme="dark"
                headingClassName="text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
              >
                <ul className="space-y-2.5 text-[12.5px] text-white/70 md:mt-5">
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'profile', section: 'profile' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Company Profile
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'profile', section: 'vision' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Vision, Mission &amp; Values
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'profile', section: 'chairman' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Chairman&apos;s Message
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'profile', section: 'board' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Board of Directors
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'careers' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Careers
                    </button>
                  </li>
                </ul>
              </FooterAccordion>
            </div>

            <div className="md:col-span-3">
              <FooterAccordion
                title="Divisions"
                theme="dark"
                headingClassName="text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
              >
                <ul className="space-y-2.5 text-[12.5px] text-white/70 md:mt-5">
                  {DIVISIONS.map((d) => (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'divisions', id: d.id })}
                        className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                      >
                        {d.title
                          .toLowerCase()
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </button>
                    </li>
                  ))}
                </ul>
              </FooterAccordion>
            </div>

            <div className="md:col-span-2">
              <FooterAccordion
                title="Portfolio"
                theme="dark"
                headingClassName="text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
              >
                <ul className="space-y-2.5 text-[12.5px] text-white/70 md:mt-5">
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'brands' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Brands We Serve
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Landmark Projects
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'brochure' })}
                      className="cursor-pointer py-0.5 text-left transition-colors hover:text-white"
                    >
                      Corporate Brochure
                    </button>
                  </li>
                </ul>
              </FooterAccordion>
            </div>

            <div className="md:col-span-4">
              <FooterAccordion
                title="Regional Offices"
                theme="dark"
                headingClassName="text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
              >
                <div className="space-y-4 text-[12.5px] text-white/70 md:mt-5">
                  {OFFICES.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setModal({ type: 'offices', id: office.id })}
                      className="group block w-full cursor-pointer border-l border-white/15 pl-4 text-left transition-colors hover:border-white/60"
                    >
                      <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-white uppercase">
                        {office.country}
                      </span>
                      <span className="mt-1 flex items-center gap-2 text-[12px] text-white/70 transition-colors group-hover:text-white tabular-nums">
                        <Phone className="h-3 w-3 shrink-0 opacity-70" strokeWidth={1.6} />
                        {office.tel}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-white/55 transition-colors group-hover:text-white/85 break-words">
                        {office.email}
                      </span>
                    </button>
                  ))}
                </div>
              </FooterAccordion>
            </div>
          </div>
        </div>

        {/* Bottom Deep Midnight Copyright Bar */}
        <div className="w-full border-t border-white/10 bg-[#041020] pt-5 pb-20 text-[11px] text-white/65 sm:py-5">
          <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-6 sm:text-left md:px-12">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:justify-start">
              <span>© Sayyar Trading Agencies W.L.L. All Rights Reserved.</span>
              <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                |
              </span>
              <span>Kingdom of Bahrain · Est. 1978</span>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                className="cursor-pointer tracking-[0.06em] text-white/70 transition-colors hover:text-white"
              >
                Contact Details
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-1.5 tracking-[0.06em] text-white/70 transition-colors hover:text-white"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <EditorialModal modal={modal} onClose={() => setModal({ type: 'none' })} onSwitch={setModal} />
    </div>
  );
}
