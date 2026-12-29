import { FormEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Facebook,
  Instagram,
} from 'lucide-react';
import { Header, type ModalKind } from './Header';
import { EditorialModal } from './EditorialModal';
import { Reveal } from './Reveal';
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
          className="relative flex min-h-[700px] h-[90svh] max-h-[880px] w-full flex-col items-center justify-center overflow-hidden bg-[#061a33] px-6 pt-28 pb-16 text-center"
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
            <h1 className="animate-fade-up font-key-serif mx-auto max-w-3xl text-balance text-4xl font-normal leading-[1.12] tracking-[-0.01em] text-white sm:text-5xl md:text-[62px]">
              Specialized solutions,
              <br />
              built since 1978
            </h1>
            <p
              style={{ animationDelay: '110ms' }}
              className="animate-fade-up mt-5 text-[11px] font-medium tracking-[0.2em] text-white/90 uppercase md:text-[12px]"
            >
              General Trading &amp; Retail + Hospitality Solutions
            </p>

            {/* Exact Key.co white inline search/filter bar */}
            <form
              onSubmit={handleHeroSearch}
              style={{ animationDelay: '220ms' }}
              className="animate-fade-up mx-auto mt-9 grid w-full max-w-[780px] grid-cols-1 gap-2 bg-transparent sm:grid-cols-12"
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
        <section id="projects" className="w-full bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1440px] pl-6 pr-6 md:pl-16 md:pr-0">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left narrow editorial intro column */}
              <Reveal className="flex flex-col justify-between pr-0 lg:col-span-3 lg:pr-8">
                <div>
                  <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111]">
                    Projects that inspire
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-5 text-[13px] leading-[1.7] text-[#3f3f3f]">
                    Explore our landmark references across Bahrain—each built on enduring
                    quality, precision supply, and trusted partnerships.
                  </p>
                </div>

                <div className="mt-8 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'project', id: PROJECTS[0].id })}
                    className="group inline-flex cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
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
                <div
                  ref={projectsRef}
                  onScroll={() => handleScrollProgress(projectsRef.current, setProjectsProgress)}
                  className="no-scrollbar flex gap-5 overflow-x-auto pb-2 pr-6"
                >
                  {PROJECTS.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setModal({ type: 'project', id: project.id })}
                      className="group relative aspect-[3/4] w-[280px] shrink-0 cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px]"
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
        <section id="about" className="w-full bg-white py-12 md:py-20">
          <div className="mx-auto max-w-[1160px] space-y-20 px-6 md:space-y-28 md:px-12">
            {/* Row A: Image Left, Text Right */}
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
              <Reveal variant="scale" className="md:col-span-6 overflow-hidden bg-[#ebedf0]">
                <img
                  src={HERITAGE_IMAGE}
                  alt="Sayyar Trading Agencies flagship showroom interior"
                  referrerPolicy="no-referrer"
                  className="aspect-[5/4] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              </Reveal>
              <Reveal delay={100} direction="left" className="md:col-span-6">
                <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111] md:text-[34px]">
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
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
              <Reveal delay={100} direction="right" className="order-2 md:order-1 md:col-span-6">
                <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111] md:text-[34px]">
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
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
              <Reveal variant="scale" className="md:col-span-6 overflow-hidden bg-[#ebedf0]">
                <img
                  src={DIVISIONS[2].image}
                  alt="Luxury hospitality interior environment"
                  referrerPolicy="no-referrer"
                  className="aspect-[5/4] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              </Reveal>
              <Reveal delay={100} direction="left" className="md:col-span-6">
                <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111] md:text-[34px]">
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
        <section id="divisions" className="w-full bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-16">
            <Reveal>
              <h2 className="font-key-serif text-[30px] font-normal text-[#111111] md:text-[34px]">
                Our divisions
              </h2>
              <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
              <p className="mt-4 max-w-xl text-[13px] leading-[1.7] text-[#3f3f3f]">
                Four specialized divisions under Sayyar Trading Agencies, built to serve private
                and public sectors with dependability.
              </p>
            </Reveal>

            <div className="relative mt-10">
              <div
                ref={divisionsRef}
                onScroll={() => handleScrollProgress(divisionsRef.current, setDivisionsProgress)}
                className="no-scrollbar flex gap-6 overflow-x-auto pb-2"
              >
                {DIVISIONS.map((division) => (
                  <button
                    key={division.id}
                    type="button"
                    onClick={() => setModal({ type: 'divisions', id: division.id })}
                    className="group relative aspect-square w-[280px] shrink-0 cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px] lg:w-[310px]"
                  >
                    <img
                      src={division.image}
                      alt={division.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/85 via-[#041122]/20 to-transparent transition-opacity duration-300 group-hover:from-[#041122]/92" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="font-key-serif text-[23px] font-normal leading-tight text-white">
                        {division.title
                          .toLowerCase()
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </h3>
                      <p className="mt-1.5 max-h-0 overflow-hidden text-[12px] leading-relaxed text-white/85 opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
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
        <section className="w-full bg-[#f4f6f9] py-20 md:py-24">
          <div className="mx-auto max-w-[1220px] px-6 text-center md:px-12">
            <Reveal>
              <h2 className="font-key-serif text-[30px] font-normal text-[#111111] md:text-[34px]">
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
              className="animate-fade-up mt-12 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6"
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
        <section className="w-full bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1440px] pl-6 pr-6 md:pl-16 md:pr-0">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <Reveal className="flex flex-col justify-between pr-0 lg:col-span-3 lg:pr-8">
                <div>
                  <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111]">
                    Curated gallery highlights
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-5 text-[13px] leading-[1.7] text-[#3f3f3f]">
                    From luxury solid-surface collections to flagship Bahraini developments and
                    stone fabrication studios.
                  </p>
                </div>

                <div className="mt-8 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'brochure' })}
                    className="group inline-flex cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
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
                <div
                  ref={highlightsRef}
                  onScroll={() =>
                    handleScrollProgress(highlightsRef.current, setHighlightsProgress)
                  }
                  className="no-scrollbar flex gap-5 overflow-x-auto pb-2 pr-6"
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
                      className="group relative aspect-[3/4] w-[280px] shrink-0 cursor-pointer overflow-hidden bg-[#061a33] text-left sm:w-[300px]"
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
        <section className="relative flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-[#061a33] px-6 py-24 text-center md:min-h-[420px]">
          <img
            src={HERO_SLIDES[1].image}
            alt="Durrat al Bahrain waterfront development"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#041122]/62" />
          <Reveal className="relative z-10 max-w-xl">
            <h2 className="font-key-serif text-3xl font-normal text-white md:text-[40px]">
              Build with enduring quality
            </h2>
            <p className="mt-4 text-[13px] font-medium leading-relaxed text-white/90">
              Download our corporate brochure for a complete overview of Sayyar divisions,
              projects, brands, and regional GCC offices.
            </p>
            <button
              type="button"
              onClick={() => setModal({ type: 'brochure' })}
              className="group mt-8 inline-flex cursor-pointer items-center gap-2 bg-white px-7 py-3 text-[11px] font-semibold tracking-[0.14em] text-[#002a5c] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4f6f9]"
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
        <section className="w-full bg-[#f4f6f9] py-20 md:py-24">
          <div className="mx-auto max-w-[1160px] px-6 text-center md:px-12">
            <Reveal>
              <h2 className="font-key-serif text-[30px] font-normal text-[#111111] md:text-[34px]">
                Our trusted partners
              </h2>
              <div className="mx-auto mt-4 h-[2px] w-10 bg-[#002a5c]" />
              <p className="mt-4 text-[13px] text-[#3f3f3f]">
                International brands that share our commitment to quality and excellence.
              </p>
            </Reveal>
            {/* Seamless automatic horizontal scrolling marquee */}
            <div className="relative mt-12 overflow-hidden">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f4f6f9] to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f4f6f9] to-transparent"
                aria-hidden="true"
              />
              <div className="animate-partner-marquee flex w-max items-center">
                {[...signaturePartners, ...signaturePartners].map((brand, idx) => (
                  <button
                    key={`${brand.slug}-${idx}`}
                    type="button"
                    onClick={() => setModal({ type: 'brands' })}
                    title={brand.name}
                    className="group mx-8 flex h-12 shrink-0 cursor-pointer items-center justify-center md:mx-12"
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
        <section id="locations" className="w-full bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1220px] px-6 md:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left narrow column */}
              <Reveal className="flex flex-col justify-between lg:col-span-3">
                <div>
                  <h2 className="font-key-serif text-[30px] font-normal leading-[1.2] text-[#111111]">
                    Explore locations
                  </h2>
                  <div className="mt-4 h-[2px] w-10 bg-[#002a5c]" />
                  <p className="mt-5 text-[13px] leading-[1.7] text-[#3f3f3f]">
                    Active offices serving private and public sector clients across Bahrain,
                    Qatar, and Saudi Arabia.
                  </p>
                </div>
                <div className="mt-8 lg:mt-0">
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                    className="group inline-flex cursor-pointer items-center gap-2 border border-[#1c2633]/35 px-6 py-2.5 text-[11px] font-medium tracking-[0.12em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c] hover:bg-[#002a5c] hover:text-white"
                  >
                    Contact details
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.4}
                    />
                  </button>
                </div>
              </Reveal>

              {/* Right 4-column structured directory */}
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-9">
                <div className="space-y-6">
                  {OFFICES.map((office) => (
                    <div key={office.id}>
                      <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase">
                        {office.country}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'offices', id: office.id })}
                        className="mt-2 block cursor-pointer text-left text-[12px] leading-[1.7] text-[#3f3f3f] transition-colors hover:text-[#002a5c]"
                      >
                        <span className="block">{office.address}</span>
                        <span className="block tabular-nums">{office.tel}</span>
                        <span className="block">{office.email}</span>
                      </button>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase">
                    Divisions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[12px] text-[#3f3f3f]">
                    {DIVISIONS.map((d) => (
                      <li key={d.id}>
                        <button
                          type="button"
                          onClick={() => setModal({ type: 'divisions', id: d.id })}
                          className="cursor-pointer text-left transition-colors hover:text-[#002a5c]"
                        >
                          {d.title
                            .toLowerCase()
                            .replace(/\b\w/g, (c) => c.toUpperCase())}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase">
                    Projects
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[12px] text-[#3f3f3f]">
                    {PROJECTS.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => setModal({ type: 'project', id: p.id })}
                          className="cursor-pointer text-left transition-colors hover:text-[#002a5c]"
                        >
                          {p.shortTitle}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#333333] uppercase">
                    Company
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[12px] text-[#3f3f3f]">
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'profile' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Profile
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'vision' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Vision, Mission &amp; Values
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'chairman' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Chairman&apos;s Message
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'profile', section: 'board' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Board of Directors
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'brands' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Brands We Serve
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'careers' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Careers
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setModal({ type: 'brochure' })}
                        className="cursor-pointer hover:text-[#002a5c]"
                      >
                        Corporate Brochure
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          SECTION 10: DEEP MIDNIGHT NAVY FOOTER + WHITE BOTTOM BAR
          (mirrors Key.co dark footer & crisp bottom strip)
      ================================================================ */}
      <footer id="newsletter" className="w-full bg-[#06162b] py-16 text-white">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:px-12">
          <div className="md:col-span-6">
            <img
              src="/assets/sayyar/sayyar-logo-white.png"
              alt="Sayyar Trading Agencies"
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-6">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                About Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-white/65">
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'profile', section: 'profile' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Company Profile
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'divisions' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Divisions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'brands' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Brands We Serve
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'careers' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Careers
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-white/65">
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'offices', id: 'bahrain' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Bahrain HQ · +973 17290111
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'offices', id: 'qatar' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Qatar · +974 44696923
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'offices', id: 'saudi-arabia' })}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Saudi Arabia · Dammam
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:info@sayyar.bh"
                    className="transition-colors hover:text-white"
                  >
                    info@sayyar.bh
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <div className="w-full border-t border-[#e4e8ee] bg-white py-5 text-[11px] text-[#4a4a4a]">
        <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-6 sm:flex-row md:px-12">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span>© Sayyar Trading Agencies. All Rights Reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Kingdom of Bahrain</span>
            <span aria-hidden="true">·</span>
            <span>Est. 1978</span>
          </div>
          <div className="flex items-center gap-4 text-[#002a5c]">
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
        </div>
      </div>

      <EditorialModal modal={modal} onClose={() => setModal({ type: 'none' })} onSwitch={setModal} />
    </div>
  );
}
