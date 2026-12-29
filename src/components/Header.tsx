import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { OFFICES } from '../data/sayyarData';

export type ModalKind =
  | { type: 'none' }
  | { type: 'profile'; section?: 'profile' | 'vision' | 'chairman' | 'board' }
  | { type: 'divisions'; id?: string }
  | { type: 'brands' }
  | { type: 'project'; id: string }
  | { type: 'offices'; id?: string }
  | { type: 'careers' }
  | { type: 'brochure' };

interface HeaderProps {
  onOpenModal: (modal: ModalKind) => void;
  variant?: 'wellington' | 'classic' | 'key';
}

interface NavDropdownItem {
  label: string;
  onSelect: () => void;
}

interface NavMenuItem {
  id: string;
  label: string;
  onClick?: () => void;
  submenu?: NavDropdownItem[];
}

export function Header({ onOpenModal, variant = 'classic' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [regionOpen, setRegionOpen] = useState(false);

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
    setOpenDropdown(null);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openAndClose = (modal: ModalKind) => {
    setDrawerOpen(false);
    setOpenDropdown(null);
    onOpenModal(modal);
  };

  // Exact 7-item navigation structure from the original sayyar.bh website
  const navItems: NavMenuItem[] = [
    {
      id: 'about-us',
      label: 'ABOUT US',
      onClick: () => openAndClose({ type: 'profile', section: 'profile' }),
      submenu: [
        { label: 'Profile', onSelect: () => openAndClose({ type: 'profile', section: 'profile' }) },
        {
          label: 'Vision, Mission & Values',
          onSelect: () => openAndClose({ type: 'profile', section: 'vision' }),
        },
        {
          label: "Chairman's Message",
          onSelect: () => openAndClose({ type: 'profile', section: 'chairman' }),
        },
        {
          label: 'Board of Directors',
          onSelect: () => openAndClose({ type: 'profile', section: 'board' }),
        },
        { label: 'Corporate Brochure', onSelect: () => openAndClose({ type: 'brochure' }) },
      ],
    },
    {
      id: 'locations',
      label: 'LOCATIONS',
      onClick: () => scrollTo('locations'),
    },
    {
      id: 'divisions',
      label: 'DIVISIONS',
      onClick: () => scrollTo('divisions'),
      submenu: [
        {
          label: 'General Trading & Retail',
          onSelect: () => openAndClose({ type: 'divisions', id: 'general-trading-retail' }),
        },
        {
          label: 'Manufacturing & Installing',
          onSelect: () => openAndClose({ type: 'divisions', id: 'manufacturing-installing' }),
        },
        {
          label: 'Hospitality Solutions',
          onSelect: () => openAndClose({ type: 'divisions', id: 'hospitality-solutions' }),
        },
        {
          label: 'Infrastructure Services',
          onSelect: () => openAndClose({ type: 'divisions', id: 'infrastructure-services' }),
        },
      ],
    },
    {
      id: 'brands',
      label: 'BRANDS WE SERVE',
      onClick: () => openAndClose({ type: 'brands' }),
    },
    {
      id: 'projects',
      label: 'PROJECTS',
      onClick: () => scrollTo('projects'),
    },
    {
      id: 'careers',
      label: 'CAREERS',
      onClick: () => openAndClose({ type: 'careers' }),
    },
    {
      id: 'contact-us',
      label: 'CONTACT US',
      onClick: () => openAndClose({ type: 'offices', id: 'bahrain' }),
      submenu: [
        {
          label: 'Contact Details',
          onSelect: () => openAndClose({ type: 'offices', id: 'bahrain' }),
        },
        {
          label: 'Online Contact Form',
          onSelect: () => openAndClose({ type: 'offices', id: 'bahrain' }),
        },
        {
          label: 'Newsletter Signup',
          onSelect: () => scrollTo('newsletter'),
        },
        {
          label: 'Location Map',
          onSelect: () => scrollTo('locations'),
        },
      ],
    },
  ];

  return (
    <>
      {variant === 'key' ? (
        <div className="fixed top-0 left-0 right-0 z-40">
          {/* Exact Key.co slim full-width announcement bar */}
          <div className="w-full bg-[#001d40] px-3 py-1.5 text-center text-[10px] font-medium leading-snug tracking-[0.04em] text-white/95 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.06em]">
            Established 1978 in the Kingdom of Bahrain · Serving Bahrain, Qatar &amp; Saudi Arabia
          </div>

          {/* Exact Key.co single-row floating header */}
          <header
            className={`w-full transition-colors duration-200 ${
              scrolled
                ? 'border-b border-white/12 bg-[#06162b]/95 backdrop-blur-md py-2.5 sm:py-3 shadow-md'
                : 'bg-gradient-to-b from-[#041122]/65 to-transparent py-3 sm:py-4 md:py-5'
            }`}
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 md:px-12">
              {/* Left: Original Sayyar white wordmark */}
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="block shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/80"
                aria-label="Sayyar Trading Agencies Home"
              >
                <img
                  src="/assets/sayyar/sayyar-logo-white.png"
                  alt="Sayyar Trading Agencies logo"
                  referrerPolicy="no-referrer"
                  className={`w-auto object-contain transition-all duration-200 ${
                    scrolled ? 'h-8 sm:h-9' : 'h-8 sm:h-10 md:h-11'
                  }`}
                />
              </a>

              {/* Right: Exact Key.co cluster (DIVISIONS ⌄  |  CONTACT US) */}
              <div className="flex items-center gap-4 md:gap-5">
                <div
                  className="relative hidden sm:block"
                  onMouseEnter={() => setOpenDropdown('key-divisions')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === 'key-divisions' ? null : 'key-divisions')
                    }
                    aria-expanded={openDropdown === 'key-divisions'}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[11px] font-medium tracking-[0.14em] text-white/95 uppercase transition-opacity hover:opacity-75"
                  >
                    <span>Our Divisions</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 opacity-80 transition-transform duration-200 ${
                        openDropdown === 'key-divisions' ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>

                  {openDropdown === 'key-divisions' && (
                    <div className="animate-fade-up absolute right-0 top-full z-50 mt-2 min-w-[235px] border border-white/15 bg-[#06162b] py-2 shadow-2xl">
                      {[
                        {
                          label: 'General Trading & Retail',
                          onSelect: () =>
                            openAndClose({ type: 'divisions', id: 'general-trading-retail' }),
                        },
                        {
                          label: 'Manufacturing & Installing',
                          onSelect: () =>
                            openAndClose({ type: 'divisions', id: 'manufacturing-installing' }),
                        },
                        {
                          label: 'Hospitality Solutions',
                          onSelect: () =>
                            openAndClose({ type: 'divisions', id: 'hospitality-solutions' }),
                        },
                        {
                          label: 'Infrastructure Services',
                          onSelect: () =>
                            openAndClose({ type: 'divisions', id: 'infrastructure-services' }),
                        },
                        {
                          label: 'Brands We Serve',
                          onSelect: () => openAndClose({ type: 'brands' }),
                        },
                        {
                          label: 'Landmark Projects',
                          onSelect: () => scrollTo('projects'),
                        },
                        {
                          label: 'Company Profile',
                          onSelect: () => openAndClose({ type: 'profile', section: 'profile' }),
                        },
                        {
                          label: 'Careers',
                          onSelect: () => openAndClose({ type: 'careers' }),
                        },
                      ].map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={sub.onSelect}
                          className="block w-full cursor-pointer px-5 py-2.5 text-left text-[11px] font-normal tracking-[0.06em] text-white/85 transition-colors hover:bg-[#002a5c] hover:text-white"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <span className="hidden h-4 w-px bg-white/30 sm:block" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => openAndClose({ type: 'offices', id: 'bahrain' })}
                  className="hidden cursor-pointer whitespace-nowrap border border-white/65 bg-transparent px-5 py-2 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-[#002a5c] sm:inline-block"
                >
                  Contact Us
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10 sm:hidden"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.3} />
                </button>
              </div>
            </div>
          </header>
        </div>
      ) : variant === 'wellington' ? (
        <header
          className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
            scrolled
              ? 'bg-[#061a33]/95 backdrop-blur-sm border-b border-white/10 py-3'
              : 'bg-gradient-to-b from-[#041122]/70 via-[#041122]/25 to-transparent py-5 md:py-6'
          }`}
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 md:items-start md:px-12">
            {/* Left: Original Sayyar bilingual white wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="block shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/80"
              aria-label="Sayyar Trading Agencies Home"
            >
              <img
                src="/assets/sayyar/sayyar-logo-white.png"
                alt="Sayyar Trading Agencies logo"
                referrerPolicy="no-referrer"
                className={`w-auto object-contain transition-all duration-200 ${
                  scrolled ? 'h-9 sm:h-10 md:h-11' : 'h-10 sm:h-14 md:h-[74px]'
                }`}
              />
            </a>

            {/* Right utility strip — exact original Option 1 design */}
            <div className="flex items-center gap-2.5 text-[11px] font-normal tracking-[0.14em] text-white/95 sm:gap-4 md:gap-5 md:pt-1">
              <a
                href="tel:+97317290111"
                className="hidden whitespace-nowrap shrink-0 tabular-nums transition-opacity hover:opacity-75 lg:inline-block"
              >
                +973 17290111
              </a>

              <button
                type="button"
                onClick={() => openAndClose({ type: 'offices', id: 'bahrain' })}
                className="hidden whitespace-nowrap shrink-0 cursor-pointer uppercase transition-opacity hover:opacity-75 md:inline-block"
              >
                Contact Us
              </button>

              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setRegionOpen((v) => !v)}
                  aria-expanded={regionOpen}
                  className="flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer uppercase transition-opacity hover:opacity-75"
                >
                  EN
                  <ChevronDown className="h-3 w-3 opacity-80" strokeWidth={1.5} />
                </button>
                {regionOpen && (
                  <div
                    className="absolute right-0 top-7 w-48 border border-white/15 bg-[#061a33] py-2 text-left shadow-xl"
                    onMouseLeave={() => setRegionOpen(false)}
                  >
                    <p className="px-4 pb-1.5 text-[10px] tracking-[0.16em] text-white/55 uppercase">
                      GCC Offices
                    </p>
                    {OFFICES.map((office) => (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => {
                          setRegionOpen(false);
                          openAndClose({ type: 'offices', id: office.id });
                        }}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-[11px] tracking-[0.12em] text-white/90 transition-colors hover:bg-white/10"
                      >
                        <span>{office.country}</span>
                        <span className="text-[10px] text-white/55 tabular-nums">
                          {office.tel.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => openAndClose({ type: 'brochure' })}
                className="whitespace-nowrap shrink-0 cursor-pointer border border-white/70 bg-[#002a5c] px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#143f73] sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]"
              >
                Brochure
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-white transition-opacity hover:opacity-75 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <Menu className="h-6 w-6" strokeWidth={1.2} />
              </button>
            </div>
          </div>
        </header>
      ) : (
        <header
          className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            scrolled
              ? 'bg-[#061a33]/96 backdrop-blur-md border-b border-white/12 shadow-lg'
              : 'bg-gradient-to-b from-[#041122]/85 via-[#041122]/45 to-transparent'
          }`}
        >
          {/* Top Row: Original Sayyar Logo + exact old utility bar (Home | Contact Us | Locate Us) */}
          <div
            className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 transition-all duration-300 md:px-12 ${
              scrolled ? 'py-2.5' : 'py-4 md:py-5'
            }`}
          >
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="block shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/80"
              aria-label="Sayyar Trading Agencies Home"
            >
              <img
                src="/assets/sayyar/sayyar-logo-white.png"
                alt="Sayyar Trading Agencies logo"
                referrerPolicy="no-referrer"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-9 md:h-10' : 'h-12 md:h-16'
                }`}
              />
            </a>

            {/* Old site top utility links */}
            <div className="flex items-center gap-3 text-[11px] font-normal tracking-[0.12em] text-white/90 md:gap-4">
              <div className="hidden items-center gap-3 sm:flex md:gap-4">
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="cursor-pointer whitespace-nowrap transition-opacity hover:opacity-70"
                >
                  Home
                </button>
                <span className="h-3 w-px bg-white/30" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => openAndClose({ type: 'offices', id: 'bahrain' })}
                  className="cursor-pointer whitespace-nowrap transition-opacity hover:opacity-70"
                >
                  Contact Us
                </button>
                <span className="h-3 w-px bg-white/30" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => scrollTo('locations')}
                  className="cursor-pointer whitespace-nowrap transition-opacity hover:opacity-70"
                >
                  Locate Us
                </button>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.3} />
              </button>
            </div>
          </div>

        {/* Exact Old Site Main Navigation Bar (7 items with vertical hairline separators) */}
        <nav
          aria-label="Primary navigation"
          className={`hidden border-t border-white/15 lg:block transition-colors duration-300 ${
            scrolled ? 'bg-[#002a5c]' : 'bg-[#002a5c]/80 backdrop-blur-[2px]'
          }`}
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center px-6 md:px-12">
            {navItems.map((item, idx) => {
              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => item.submenu && setOpenDropdown(item.id)}
                  onMouseLeave={() => item.submenu && setOpenDropdown(null)}
                >
                  {idx > 0 && (
                    <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    onClick={item.onClick}
                    aria-expanded={item.submenu ? isOpen : undefined}
                    className="group inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-5 py-3 text-[11px] font-medium tracking-[0.16em] text-white/95 uppercase transition-colors hover:bg-white/10 hover:text-white xl:px-7"
                  >
                    <span>{item.label}</span>
                    {item.submenu && (
                      <ChevronDown
                        className={`h-3 w-3 opacity-75 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                      />
                    )}
                  </button>

                  {item.submenu && isOpen && (
                    <div className="animate-fade-up absolute left-0 top-full z-50 min-w-[235px] border border-white/15 bg-[#061a33] py-2 shadow-2xl">
                      {item.submenu.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={sub.onSelect}
                          className="block w-full cursor-pointer px-5 py-2.5 text-left text-[11px] font-normal tracking-[0.08em] text-white/85 transition-colors hover:bg-[#002a5c] hover:text-white"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          </nav>
        </header>
      )}

      {/* Mobile Drawer containing the exact same 7 menu items & submenus */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#061a33] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
            <img
              src="/assets/sayyar/sayyar-logo-white.png"
              alt="Sayyar Trading Agencies"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8">
            <nav className="flex flex-col divide-y divide-white/12">
              {navItems.map((item) => {
                const hasSub = Boolean(item.submenu);
                const expanded = mobileExpanded === item.id;
                return (
                  <div key={item.id} className="py-2">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          if (hasSub) {
                            setMobileExpanded(expanded ? null : item.id);
                          } else if (item.onClick) {
                            item.onClick();
                          }
                        }}
                        className="font-editorial w-full cursor-pointer py-2 text-left text-2xl font-light tracking-[0.08em] text-white/95 uppercase"
                      >
                        {item.label}
                      </button>
                      {hasSub && (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : item.id)}
                          aria-label={`Toggle ${item.label} submenu`}
                          className="cursor-pointer p-2 text-white/75"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasSub && expanded && (
                      <div className="space-y-1 pb-3 pl-4">
                        {item.submenu!.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={sub.onSelect}
                            className="block w-full cursor-pointer py-2 text-left text-[12px] tracking-[0.1em] text-white/75 uppercase hover:text-white"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-white/15 pt-6 text-[11px] tracking-[0.12em] text-white/75">
              <div className="flex flex-wrap gap-4 uppercase">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="cursor-pointer hover:text-white"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => openAndClose({ type: 'offices', id: 'bahrain' })}
                  className="cursor-pointer hover:text-white"
                >
                  Contact Us
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('locations')}
                  className="cursor-pointer hover:text-white"
                >
                  Locate Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
