import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { EditorialModal } from './EditorialModal';
import { FooterAccordion } from './FooterAccordion';
import { Reveal } from './Reveal';
import type { ModalKind } from './Header';
import {
  DIVISIONS,
  HERITAGE_IMAGE,
  HERO_SLIDES,
  OFFICES,
  PROFILE_PARAGRAPHS,
  PROJECTS,
} from '../data/sayyarData';

function TopoBackdrop({ stroke = 'rgba(255,255,255,0.06)' }: { stroke?: string }) {
  return (
    <svg
      aria-hidden="true"
      className="animate-topo-drift pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] object-cover"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <path
        d="M-120 140C140 60 320 260 560 190C800 120 980 -40 1260 80C1420 148 1520 90 1600 40"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M-140 240C180 120 350 360 640 270C930 180 1090 40 1340 170C1480 242 1560 210 1620 180"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M-100 380C220 240 430 480 740 370C1050 260 1210 150 1520 290"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M-120 520C190 400 390 610 710 500C1030 390 1190 320 1540 460"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M-90 680C210 560 440 760 770 650C1100 540 1240 490 1560 610"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M1100 -80C1020 90 1180 210 1110 340C1040 470 1260 530 1210 710C1180 820 1340 880 1480 820"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M90 790C240 720 340 840 520 790C700 740 820 650 1020 730C1220 810 1340 720 1540 760"
        stroke={stroke}
        strokeWidth="1"
      />
      <ellipse
        cx="260"
        cy="260"
        rx="180"
        ry="95"
        transform="rotate(-12 260 260)"
        stroke={stroke}
        strokeWidth="1"
      />
      <ellipse
        cx="260"
        cy="260"
        rx="120"
        ry="62"
        transform="rotate(-12 260 260)"
        stroke={stroke}
        strokeWidth="1"
      />
      <ellipse
        cx="1190"
        cy="620"
        rx="210"
        ry="110"
        transform="rotate(14 1190 620)"
        stroke={stroke}
        strokeWidth="1"
      />
    </svg>
  );
}

export function Option3Lar42() {
  const [modal, setModal] = useState<ModalKind>({ type: 'none' });
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<{ kind: 'ok' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const scrollTo = (id: string) => {
    setDrawerOpen(false);
    setDivisionsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openModal = (next: ModalKind) => {
    setDrawerOpen(false);
    setDivisionsOpen(false);
    setModal(next);
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setNewsletterMsg({ kind: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setNewsletterMsg({
      kind: 'ok',
      text: 'Thank you for subscribing to Sayyar Trading Agencies updates.',
    });
    setEmail('');
  };

  const featuredProjects = [
    {
      project: PROJECTS[0], // Durrat al Bahrain
      largeImage: HERO_SLIDES[1].image,
      thumbImage: HERO_SLIDES[0].image,
      meta: 'SOUTH COAST · BAHRAIN',
      coords: '25°50\'N — 50°36\'E',
      tagline: 'A landmark coastal master development built across 15 islands.',
      ctaLabel: 'Discover the project',
      reverse: false,
    },
    {
      project: PROJECTS[1], // BWTC
      largeImage: HERO_SLIDES[2].image,
      thumbImage: DIVISIONS[1].image,
      meta: 'MANAMA CBD · BAHRAIN',
      coords: '26°14\'N — 50°34\'E',
      tagline: 'Iconic twin commercial towers and retail precinct in Manama.',
      ctaLabel: 'Discover BWTC',
      reverse: true,
    },
    {
      project: PROJECTS[2], // Diplomat Residence
      largeImage: PROJECTS[2].image,
      thumbImage: HERITAGE_IMAGE,
      meta: 'DIPLOMATIC AREA · BAHRAIN',
      coords: '26°14\'N — 50°35\'E',
      tagline: 'Five-star serviced residences linked to Diplomat Radisson Blu.',
      ctaLabel: 'Discover the residence',
      reverse: false,
    },
  ];

  const regionalCards = [
    {
      num: '01',
      office: OFFICES[0],
      city: 'BAHRAIN · MANAMA',
      coords: '26°13\'N — 50°35\'E',
    },
    {
      num: '02',
      office: OFFICES[1],
      city: 'QATAR · DOHA',
      coords: '25°17\'N — 51°32\'E',
    },
    {
      num: '03',
      office: OFFICES[2],
      city: 'SAUDI ARABIA · DAMMAM',
      coords: '26°25\'N — 50°06\'E',
    },
  ];

  return (
    <div className="font-lar42-sans min-h-screen w-full bg-[#081e38] text-[#1c2633]">
      {/* ================================================================
          HEADER: EXACT LAR42 3-ZONE FLOATING TRANSPARENT BAR
          (Left 4 links | Center Logo | Right 2 links + bordered CTA)
      ================================================================ */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/12 bg-[#041122]/94 py-3 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#041122]/75 via-[#041122]/25 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-3 items-center px-4 sm:px-6 md:px-10 lg:px-12">
          {/* Left Navigation Cluster */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setDivisionsOpen(true)}
              onMouseLeave={() => setDivisionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDivisionsOpen((v) => !v)}
                aria-expanded={divisionsOpen}
                className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70"
              >
                <span>Divisions</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    divisionsOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              {divisionsOpen && (
                <div className="animate-fade-up absolute left-0 top-full z-50 mt-2 min-w-[235px] border border-white/15 bg-[#041122] py-2 shadow-2xl">
                  {DIVISIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => openModal({ type: 'divisions', id: d.id })}
                      className="block w-full cursor-pointer px-5 py-2.5 text-left text-[12px] font-normal tracking-[-0.005em] text-white/85 transition-colors hover:bg-[#002a5c] hover:text-white"
                    >
                      {d.title
                        .toLowerCase()
                        .replace(/\b\w/g, (c) => c.toUpperCase())}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => openModal({ type: 'brands' })}
              className="cursor-pointer whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70"
            >
              Brands
            </button>
            <button
              type="button"
              onClick={() => scrollTo('opt3-projects')}
              className="cursor-pointer whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollTo('opt3-about')}
              className="cursor-pointer whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70"
            >
              About
            </button>
          </nav>

          {/* Mobile Hamburger (Left slot on < lg) */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-white transition-opacity hover:opacity-75"
            >
              <Menu className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          {/* Center Sayyar Wordmark */}
          <div className="flex justify-center">
            <a
              href="#opt3-hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Sayyar Trading Agencies Home"
              className="block shrink-0"
            >
              <img
                src="/assets/sayyar/sayyar-logo-white.png"
                alt="Sayyar Trading Agencies"
                referrerPolicy="no-referrer"
                className={`w-auto object-contain transition-all duration-200 ${
                  scrolled ? 'h-8 md:h-9' : 'h-8 sm:h-9 md:h-11'
                }`}
              />
            </a>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => openModal({ type: 'careers' })}
              className="hidden cursor-pointer whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70 lg:inline-block"
            >
              Careers
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'offices', id: 'bahrain' })}
              className="hidden cursor-pointer whitespace-nowrap text-[12px] font-normal tracking-[-0.01em] text-white/95 transition-opacity hover:opacity-70 md:inline-block"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => openModal({ type: 'brochure' })}
              className="group inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap border border-white/50 bg-[#041122]/35 px-3 py-1.5 text-[11px] font-normal tracking-[-0.01em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#041122] sm:gap-3 sm:px-4 sm:py-2 sm:text-[12px]"
            >
              <span>Brochure</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.3}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#041122] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
            <img
              src="/assets/sayyar/sayyar-logo-white.png"
              alt="Sayyar Trading Agencies"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-10">
            <div className="flex flex-col divide-y divide-white/12">
              {[
                { label: 'Divisions', action: () => openModal({ type: 'divisions' }) },
                { label: 'Brands We Serve', action: () => openModal({ type: 'brands' }) },
                { label: 'Projects', action: () => scrollTo('opt3-projects') },
                { label: 'About Us', action: () => scrollTo('opt3-about') },
                { label: 'Regional Offices', action: () => scrollTo('opt3-regions') },
                { label: 'Careers', action: () => openModal({ type: 'careers' }) },
                { label: 'Contact', action: () => openModal({ type: 'offices', id: 'bahrain' }) },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="font-lar42-display cursor-pointer py-4 text-left text-3xl font-normal text-white/95 transition-opacity hover:opacity-75"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main>
        {/* ================================================================
            SECTION 1: FULL-BLEED HERO (EXACT LAR42 COMPOSITION)
        ================================================================ */}
        <section
          id="opt3-hero"
          className="relative flex min-h-[580px] h-[90svh] sm:h-[94svh] max-h-[960px] w-full flex-col justify-center overflow-hidden bg-[#1d436e] px-5 pt-28 pb-14 sm:px-8 md:px-12 lg:px-16"
        >
          <img
            src={HERITAGE_IMAGE}
            alt="Sayyar Trading Agencies flagship showroom interior"
            referrerPolicy="no-referrer"
            decoding="sync"
            fetchPriority="high"
            className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d2744]/48 via-[#16365c]/34 to-[#1d436e]/88" />

          <div className="relative z-10 mx-auto w-full max-w-[1360px]">
            <h1 className="font-lar42-display text-white text-[clamp(2.45rem,8.1vw,7.6rem)] font-normal leading-[0.94] tracking-[-0.02em] sm:leading-[0.9]">
              <span className="animate-fade-up block">Specialized solutions</span>
              <span
                style={{ animationDelay: '110ms' }}
                className="animate-fade-up mt-1 block md:pl-[18%] lg:pl-[24%]"
              >
                and excellence in Bahrain.
              </span>
            </h1>

            <p
              style={{ animationDelay: '220ms' }}
              className="animate-fade-up mt-10 max-w-[270px] text-[14px] font-normal leading-[1.48] tracking-[-0.01em] text-white/90 md:mt-12"
            >
              Discover our four divisions, landmark developments, and 19 global partner brands
              across the GCC since 1978.
            </p>

            <div style={{ animationDelay: '320ms' }} className="animate-fade-up mt-6">
              <button
                type="button"
                onClick={() => openModal({ type: 'divisions' })}
                className="group inline-flex cursor-pointer items-center gap-4 bg-[#f3f5f8] px-5 py-3 text-[12px] font-medium tracking-[-0.01em] text-[#061a33] transition-colors hover:bg-white"
              >
                <span>Discover our Divisions</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.4}
                />
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: DEEP NAVY STAGGERED PROJECTS
            (mirrors LAR42 "Nuestros Hoteles y alojamientos en Galicia")
        ================================================================ */}
        <section
          id="opt3-projects"
          className="relative w-full overflow-hidden bg-[#1d436e] py-16 text-white md:py-28"
        >
          <TopoBackdrop stroke="rgba(255,255,255,0.075)" />

          <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 lg:px-16">
            {/* Heading Row */}
            <Reveal className="flex flex-col justify-between gap-5 pb-10 sm:flex-row sm:items-end md:pb-16">
              <h2 className="font-lar42-display text-[clamp(2.35rem,5.2vw,4.75rem)] font-normal leading-[0.95] tracking-[-0.02em] text-white sm:leading-[0.93]">
                Our Landmark Projects
                <br />
                in Bahrain
              </h2>
              <button
                type="button"
                onClick={() => openModal({ type: 'project', id: PROJECTS[0].id })}
                className="group inline-flex w-fit cursor-pointer items-center gap-3 border-b border-white/55 pb-1 text-[12px] font-medium tracking-[-0.01em] text-white/95 transition-colors hover:border-white hover:text-white"
              >
                <span>View all projects</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.3}
                />
              </button>
            </Reveal>

            {/* Alternating Asymmetric Rows */}
            <div className="space-y-12 md:space-y-28">
              {featuredProjects.map((item) => (
                <div
                  key={item.project.id}
                  className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
                >
                  {/* Large Feature Image */}
                  <Reveal
                    variant="scale"
                    className={`overflow-hidden bg-[#153356] ${
                      item.reverse ? 'lg:col-span-7 lg:col-start-6 lg:order-2' : 'lg:col-span-7'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openModal({ type: 'project', id: item.project.id })}
                      className="group block w-full cursor-pointer text-left"
                    >
                      <img
                        src={item.largeImage}
                        alt={item.project.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </button>
                  </Reveal>

                  {/* Secondary Thumbnail + Editorial Details */}
                  <Reveal
                    delay={100}
                    direction={item.reverse ? 'right' : 'left'}
                    className={`${
                      item.reverse
                        ? 'lg:col-span-4 lg:col-start-1 lg:order-1'
                        : 'lg:col-span-4 lg:col-start-9'
                    }`}
                  >
                    <div className="overflow-hidden bg-[#153356]">
                      <img
                        src={item.thumbImage}
                        alt={`${item.project.shortTitle} interior detail`}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover object-center"
                      />
                    </div>

                    <p className="mt-5 text-[10px] font-normal tracking-[0.08em] text-white/60 uppercase">
                      {item.meta}
                    </p>
                    <h3 className="font-lar42-display mt-2 text-[clamp(2.15rem,3.3vw,3.05rem)] font-normal leading-[1.02] tracking-[-0.015em] text-white">
                      {item.project.shortTitle}
                    </h3>
                    <p className="mt-1.5 text-[10px] font-normal tracking-[0.04em] text-white/60 tabular-nums">
                      {item.coords}
                    </p>
                    <p className="mt-3 text-[12.5px] font-normal leading-[1.52] tracking-[-0.005em] text-white/85">
                      {item.tagline}
                    </p>

                    <button
                      type="button"
                      onClick={() => openModal({ type: 'project', id: item.project.id })}
                      className="group mt-5 inline-flex cursor-pointer items-center gap-4 bg-[#f3f5f8] px-4 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-[#061a33] transition-colors hover:bg-white"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.4}
                      />
                    </button>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: ALABASTER STORY ("Discover who we are")
            + SECTION 4: TWO EQUAL FULL-OVERLAY CARDS
        ================================================================ */}
        <section
          id="opt3-about"
          className="relative w-full overflow-hidden bg-[#f3f5f8] py-16 text-[#0c1d33] md:py-28"
        >
          <TopoBackdrop stroke="rgba(0,42,92,0.06)" />

          <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 lg:px-16">
            <Reveal>
              <h2 className="font-lar42-display text-[clamp(2.55rem,5.9vw,5.4rem)] font-normal leading-[0.93] tracking-[-0.02em] text-[#061a33] sm:leading-[0.91]">
                Discover
                <br />
                who we are
              </h2>
            </Reveal>

            {/* Asymmetric 3-piece editorial composition */}
            <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Tall Portrait */}
              <Reveal variant="scale" className="lg:col-span-4">
                <div className="overflow-hidden bg-[#e3e8ee]">
                  <img
                    src={DIVISIONS[1].image}
                    alt="Sayyar natural marble and stone craftsmanship"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 lg:aspect-[3/4]"
                  />
                </div>
              </Reveal>

              {/* Center Editorial Prose */}
              <Reveal delay={100} className="lg:col-span-4 lg:px-6 lg:pt-8">
                <p className="text-[13.5px] font-normal leading-[1.6] tracking-[-0.005em] text-[#3c4550] sm:text-[13px]">
                  {PROFILE_PARAGRAPHS[0]} {PROFILE_PARAGRAPHS[1]}
                </p>
                <p className="mt-4 text-[13.5px] font-normal leading-[1.6] tracking-[-0.005em] text-[#3c4550] sm:mt-5 sm:text-[13px]">
                  {PROFILE_PARAGRAPHS[2]} {PROFILE_PARAGRAPHS[4]}
                </p>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'profile', section: 'profile' })}
                  className="group mt-6 inline-flex min-h-[40px] cursor-pointer items-center gap-3 border-b border-[#061a33]/55 pb-1 text-[12px] font-medium tracking-[-0.01em] text-[#061a33] transition-colors hover:border-[#002a5c] hover:text-[#002a5c] sm:mt-7"
                >
                  <span>Meet Sayyar</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.3}
                  />
                </button>
              </Reveal>

              {/* Right Offset Smaller Portrait */}
              <Reveal delay={160} variant="scale" className="lg:col-span-3 lg:col-start-10 lg:mt-48">
                <div className="overflow-hidden bg-[#e3e8ee]">
                  <img
                    src={PROJECTS[2].image}
                    alt="Luxury hospitality interior environment"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 lg:aspect-[4/5]"
                  />
                </div>
              </Reveal>
            </div>

            {/* Section 4: Two Equal Side-by-Side Overlay Cards */}
            <div className="mt-14 grid grid-cols-1 gap-5 md:mt-28 md:grid-cols-2 md:gap-6">
              <Reveal>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'divisions', id: 'general-trading-retail' })}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#061a33] text-left sm:aspect-[10/9]"
                >
                  <img
                    src={HERO_SLIDES[0].image}
                    alt="Sayyar solid surface and sanitary ware collections"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/88 via-[#041122]/22 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 md:p-9">
                    <p className="text-[10px] font-medium tracking-[0.1em] text-white/80 uppercase">
                      Trading · Retail
                    </p>
                    <h3 className="font-lar42-display mt-1.5 text-[clamp(1.85rem,3.4vw,3.1rem)] font-normal leading-[1.03] tracking-[-0.015em] sm:mt-2">
                      Find your finish.
                    </h3>
                    <p className="mt-1.5 max-w-sm text-[12px] font-normal tracking-[-0.005em] text-white/85 sm:mt-2 sm:text-[12.5px]">
                      Explore international sanitary ware, kitchens, tiles, and stone collections.
                    </p>
                  </div>
                </button>
              </Reveal>

              <Reveal delay={100}>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brands' })}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#061a33] text-left sm:aspect-[10/9]"
                >
                  <img
                    src={DIVISIONS[2].image}
                    alt="Sayyar international partner brands and hospitality"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/88 via-[#041122]/22 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 md:p-9">
                    <p className="text-[10px] font-medium tracking-[0.1em] text-white/80 uppercase">
                      Brands · Hospitality
                    </p>
                    <h3 className="font-lar42-display mt-1.5 text-[clamp(1.85rem,3.4vw,3.1rem)] font-normal leading-[1.03] tracking-[-0.015em] sm:mt-2">
                      Global houses, local trust.
                    </h3>
                    <p className="mt-1.5 max-w-sm text-[12px] font-normal tracking-[-0.005em] text-white/85 sm:mt-2 sm:text-[12.5px]">
                      Discover 19 renowned international brands represented across the GCC.
                    </p>
                  </div>
                </button>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: MUTED SLATE-NAVY STATEMENT & GCC OFFICES STRIP
            (mirrors LAR42 "Galicia es nuestro punto de partida.")
        ================================================================ */}
        <section
          id="opt3-regions"
          className="relative w-full overflow-hidden bg-[#3a5270] py-16 text-white md:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 lg:px-16">
            <Reveal>
              <h2 className="font-lar42-display text-[clamp(2.65rem,7.6vw,7.1rem)] font-normal leading-[0.92] tracking-[-0.025em] text-white sm:leading-[0.89]">
                Bahrain is our
                <br />
                starting point.
              </h2>

              <div className="mt-8 grid grid-cols-1 items-end gap-6 md:mt-14 md:grid-cols-12 md:gap-8">
                <div className="hidden h-px w-full bg-white/30 md:col-span-5 md:block" />
                <p className="font-lar42-display text-[clamp(1.45rem,2.5vw,2.3rem)] font-normal leading-[1.16] tracking-[-0.01em] text-white/95 md:col-span-6 md:col-start-7">
                  Craft, architecture, light. Private residences, five-star hospitality, and
                  national landmarks across the Gulf.
                </p>
              </div>
            </Reveal>

            {/* 3 Numbered Regional Office Cards (smooth edge-to-edge snap scroller on mobile) */}
            <div className="mt-8 flex items-center justify-between text-[10px] font-medium tracking-[0.14em] text-white/65 uppercase lg:hidden">
              <span>01 — 03</span>
              <span className="inline-flex items-center gap-1.5">
                Swipe <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
              </span>
            </div>
            <div className="mobile-scroller no-scrollbar -mx-5 mt-3 flex gap-4 overflow-x-auto px-5 pb-3 scroll-px-5 sm:mx-0 sm:gap-6 sm:px-0 sm:scroll-px-0 md:mt-16 lg:mt-16">
              {regionalCards.map((item) => (
                <button
                  key={item.office.id}
                  type="button"
                  onClick={() => openModal({ type: 'offices', id: item.office.id })}
                  className="group w-[80vw] max-w-[320px] shrink-0 snap-start cursor-pointer text-left sm:w-[340px] sm:max-w-none lg:w-[calc(33.333%-16px)]"
                >
                  <div className="overflow-hidden bg-[#061a33]">
                    <img
                      src={item.office.image}
                      alt={item.office.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-[10.5px] font-normal text-white/65 tabular-nums">
                      {item.num}
                    </span>
                    <div>
                      <p className="text-[10.5px] font-medium tracking-[0.06em] text-white uppercase">
                        {item.city}
                      </p>
                      <p className="mt-1 text-[10px] font-normal tracking-[0.04em] text-white/65 tabular-nums">
                        {item.coords} · {item.office.tel}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-start md:mt-10 md:justify-end">
              <p className="max-w-xs text-[12px] font-normal leading-[1.55] tracking-[-0.005em] text-white/85">
                Our offices are part of that journey — serving private and public sector clients
                across Bahrain, Qatar, and Saudi Arabia.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: ALABASTER TWO-CARD SHOWCASE
            (mirrors LAR42 "Nuestros próximos hoteles.")
        ================================================================ */}
        <section className="relative w-full overflow-hidden bg-[#f3f5f8] py-16 text-[#061a33] md:py-28">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 lg:px-16">
            <Reveal>
              <h2 className="font-lar42-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.02em] text-[#061a33]">
                Our specialized divisions.
              </h2>
              <p className="mt-3 max-w-xs text-[12.5px] font-normal leading-[1.52] tracking-[-0.005em] text-[#455364] sm:mt-4">
                Fabrication, hospitality, retail, and engineering supply rooted in Bahrain.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 md:gap-6">
              {[
                {
                  division: DIVISIONS[1],
                  kicker: 'BAHRAIN',
                  label: 'Manufacturing & Installing',
                  desc: 'Custom stone fabrication and on-site installation.',
                },
                {
                  division: DIVISIONS[3],
                  kicker: 'GCC REGION',
                  label: 'Infrastructure Services',
                  desc: 'Reliable supply for master developments and towers.',
                },
              ].map((card, idx) => (
                <Reveal key={card.division.id} delay={idx * 80}>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'divisions', id: card.division.id })}
                    className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#061a33] text-left sm:aspect-[16/11]"
                  >
                    <img
                      src={card.division.image}
                      alt={card.division.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041122]/88 via-[#041122]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 md:p-8">
                      <h3 className="font-lar42-display text-[clamp(1.75rem,2.75vw,2.5rem)] font-normal leading-[1.03] tracking-[-0.015em]">
                        {card.label}
                      </h3>
                      <p className="mt-1 text-[10px] font-medium tracking-[0.08em] text-white/75 uppercase">
                        {card.kicker}
                      </p>
                      <p className="mt-1.5 text-[12px] font-normal tracking-[-0.005em] text-white/85 sm:mt-2">
                        {card.desc}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: ZERO-GAP 50/50 DARK NAVY PARTNERSHIP CALLOUT
            (mirrors LAR42 "¿Eres propietario de algún alojamiento?")
        ================================================================ */}
        <section className="grid w-full grid-cols-1 bg-[#081e38] text-white lg:grid-cols-12">
          {/* Left Navy Content Block */}
          <div className="flex flex-col justify-between px-5 py-14 sm:px-8 md:px-12 lg:col-span-5 lg:px-16 lg:py-24">
            <Reveal>
              <h2 className="font-lar42-display text-[clamp(2.45rem,4.6vw,4.35rem)] font-normal leading-[0.95] tracking-[-0.02em] text-white">
                Planning a
                <br />
                landmark project?
              </h2>
              <p className="mt-5 max-w-sm text-[13px] font-normal leading-[1.56] tracking-[-0.005em] text-white/85 sm:mt-6">
                We partner with developers, architects, and hospitality teams across the GCC to
                specify, fabricate, and deliver enduring interior finishing solutions.
              </p>

              <div className="mt-8 divide-y divide-white/15 border-y border-white/15 sm:mt-10">
                {[
                  { n: '01', text: 'Brand & specification advisory' },
                  { n: '02', text: 'Custom fabrication & installation' },
                  { n: '03', text: 'Regional delivery & after-sales care' },
                ].map((row) => (
                  <div key={row.n} className="flex items-center gap-6 py-4 text-[12px] sm:gap-8">
                    <span className="text-[11px] font-normal text-white/60 tabular-nums">
                      {row.n}
                    </span>
                    <span className="font-normal tracking-[-0.005em] text-white/95">
                      {row.text}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-8 sm:mt-10">
              <button
                type="button"
                onClick={() => openModal({ type: 'offices', id: 'bahrain' })}
                className="group inline-flex min-h-[44px] cursor-pointer items-center gap-4 bg-[#f3f5f8] px-5 py-3 text-[11.5px] font-medium tracking-[-0.01em] text-[#061a33] transition-colors hover:bg-white"
              >
                <span>Let&apos;s talk about your project</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.4}
                />
              </button>
            </div>
          </div>

          {/* Right Edge-to-Edge Architectural Photo */}
          <div className="relative min-h-[280px] overflow-hidden bg-[#041122] sm:min-h-[400px] lg:col-span-7 lg:min-h-[580px]">
            <img
              src={HERO_SLIDES[2].image}
              alt="Bahrain World Trade Center commercial landmark towers"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </section>
      </main>

      {/* ================================================================
          SECTION 8: EDITORIAL FOOTER (White background, black text)
      ================================================================ */}
      <footer className="w-full bg-white text-black">
        <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-20 sm:px-8 md:px-12 md:py-20 lg:px-16">
          {/* Top Newsletter Row */}
          <div className="grid grid-cols-1 items-end gap-8 border-b border-black/15 pb-12 md:gap-10 md:pb-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-lar42-display text-[clamp(2.55rem,4.9vw,4.55rem)] font-normal leading-[0.92] tracking-[-0.02em] text-black">
                Stay
                <br />
                informed
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[10px] font-medium tracking-[0.1em] text-black uppercase">
                Newsletter
              </p>
              <p className="mt-2 text-[12.5px] font-normal tracking-[-0.005em] text-black">
                New collections, landmark projects, and updates from Sayyar.
              </p>
              <form
                onSubmit={handleNewsletter}
                className="mt-5 flex items-center justify-between gap-4 border-b border-black/35 pb-2.5"
                noValidate
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="min-h-[36px] w-full bg-transparent text-[13px] font-normal text-black placeholder:text-black/50 outline-none sm:text-[12.5px]"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[11.5px] font-medium tracking-[-0.01em] text-black transition-opacity hover:opacity-60"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                </button>
              </form>
              {newsletterMsg && (
                <p
                  className={`mt-2.5 text-[11.5px] font-normal ${
                    newsletterMsg.kind === 'error' ? 'text-red-700' : 'text-black'
                  }`}
                >
                  {newsletterMsg.text}
                </p>
              )}
            </div>
          </div>

          {/* 4-Column Sitemap Directory — Collapsible + / − accordions on mobile */}
          <div className="grid grid-cols-1 pb-6 pt-0 md:grid-cols-4 md:gap-10 md:py-14">
            <FooterAccordion
              title="Explore"
              theme="light-black"
              headingClassName="text-[10px] font-medium tracking-[0.08em] text-black uppercase"
            >
              <ul className="space-y-2.5 text-[12px] font-normal leading-[1.6] text-black md:mt-4 md:space-y-2 md:text-[11.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'profile', section: 'profile' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Company Profile
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'profile', section: 'vision' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Vision &amp; Values
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'profile', section: 'chairman' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Chairman&apos;s Message
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'profile', section: 'board' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Board of Directors
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'brands' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Brands We Serve
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'careers' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'brochure' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Corporate Brochure
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <div>
              <FooterAccordion
                title="Divisions"
                theme="light-black"
                headingClassName="text-[10px] font-medium tracking-[0.08em] text-black uppercase"
              >
                <ul className="space-y-2.5 text-[12px] font-normal leading-[1.6] text-black md:mt-4 md:space-y-2 md:text-[11.5px]">
                  {DIVISIONS.map((d) => (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'divisions', id: d.id })}
                        className="cursor-pointer text-left transition-opacity hover:opacity-60"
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
                className="md:mt-8"
                headingClassName="text-[10px] font-medium tracking-[0.08em] text-black uppercase"
              >
                <ul className="space-y-2.5 text-[12px] font-normal leading-[1.6] text-black md:mt-4 md:space-y-2 md:text-[11.5px]">
                  {PROJECTS.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'project', id: p.id })}
                        className="cursor-pointer text-left transition-opacity hover:opacity-60"
                      >
                        {p.shortTitle}
                      </button>
                    </li>
                  ))}
                </ul>
              </FooterAccordion>
            </div>

            <FooterAccordion
              title="Contact"
              theme="light-black"
              headingClassName="text-[10px] font-medium tracking-[0.08em] text-black uppercase"
            >
              <ul className="space-y-2.5 text-[12px] font-normal leading-[1.6] text-black md:mt-4 md:space-y-2 md:text-[11.5px]">
                <li>
                  <a href="mailto:info@sayyar.bh" className="transition-opacity hover:opacity-60">
                    info@sayyar.bh
                  </a>
                </li>
                <li>P.O. Box 549, Manama, Kingdom of Bahrain</li>
                <li className="tabular-nums">
                  <a href="tel:+97317290111" className="transition-opacity hover:opacity-60">
                    +973 17290111
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'offices', id: 'qatar' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Qatar Office
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'offices', id: 'saudi-arabia' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Saudi Arabia Office
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Company"
              theme="light-black"
              headingClassName="text-[10px] font-medium tracking-[0.08em] text-black uppercase"
            >
              <ul className="space-y-2.5 text-[12px] font-normal leading-[1.6] text-black md:mt-4 md:space-y-2 md:text-[11.5px]">
                <li>Sayyar Trading Agencies W.L.L.</li>
                <li>Established 1978</li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'offices', id: 'bahrain' })}
                    className="cursor-pointer transition-opacity hover:opacity-60"
                  >
                    Regional Directory
                  </button>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Slim Bottom Copyright Strip */}
          <div className="flex flex-col items-start justify-between gap-2 pt-2 text-[10px] font-normal tracking-[0.06em] text-black uppercase md:border-t md:border-black/15 md:pt-6 sm:flex-row sm:items-center sm:gap-3">
            <span>© 2026 Sayyar Trading Agencies. All rights reserved.</span>
            <span>Kingdom of Bahrain · Est. 1978</span>
          </div>
        </div>
      </footer>

      <EditorialModal modal={modal} onClose={() => setModal({ type: 'none' })} onSwitch={setModal} />
    </div>
  );
}
