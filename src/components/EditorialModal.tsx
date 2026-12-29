import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  BRANDS,
  DIVISIONS,
  HERITAGE_IMAGE,
  OFFICES,
  PROFILE_PARAGRAPHS,
  PROJECTS,
} from '../data/sayyarData';
import type { ModalKind } from './Header';

interface EditorialModalProps {
  modal: ModalKind;
  onClose: () => void;
  onSwitch: (modal: ModalKind) => void;
}

function downloadBrochureSummary() {
  const lines = [
    'SAYYAR TRADING AGENCIES W.L.L. (STA)',
    'Established 1978 | Kingdom of Bahrain',
    '========================================',
    '',
    'PROFILE',
    ...PROFILE_PARAGRAPHS.map((p) => `- ${p}`),
    '',
    'DIVISIONS',
    ...DIVISIONS.map((d) => `- ${d.title}: ${d.shortDescription}`),
    '',
    'LANDMARK PROJECTS',
    ...PROJECTS.map((p) => `- ${p.title} (${p.location})${p.website ? ` — ${p.website}` : ''}`),
    '',
    'REGIONAL OFFICES',
    ...OFFICES.map(
      (o) =>
        `- ${o.companyName} (${o.country})\n  ${o.address}\n  Tel: ${o.tel} | Fax: ${o.fax} | Email: ${o.email}`
    ),
    '',
    'BRANDS WE SERVE',
    BRANDS.map((b) => b.name).join(', '),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Sayyar-Trading-Agencies-Corporate-Profile.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function EditorialModal({ modal, onClose, onSwitch }: EditorialModalProps) {
  const [careerSubmitted, setCareerSubmitted] = useState(false);
  const [careerError, setCareerError] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [careerForm, setCareerForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    address: '',
    qualification: '',
    contactNo: '',
    city: '',
    state: '',
    country: 'Kingdom of Bahrain',
    nationality: '',
    appliedFor: '',
  });

  useEffect(() => {
    if (modal.type === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [modal, onClose]);

  useEffect(() => {
    if (modal.type === 'careers') {
      setCareerSubmitted(false);
      setCareerError('');
    }
  }, [modal]);

  if (modal.type === 'none') return null;

  const handleCareerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !careerForm.firstName.trim() ||
      !careerForm.lastName.trim() ||
      !careerForm.email.trim() ||
      !careerForm.email.includes('@') ||
      !careerForm.appliedFor.trim()
    ) {
      setCareerError('Please complete your name, a valid email address, and the position applied for.');
      return;
    }
    setCareerError('');
    setCareerSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061a33]/80 p-3 backdrop-blur-[3px] transition-opacity sm:p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in relative max-h-[92svh] w-full max-w-4xl overflow-y-auto bg-[#f4f5f7] text-[#1c2633] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#002a5c]/25 bg-white text-[#002a5c] transition-colors hover:bg-[#002a5c] hover:text-white sm:right-5 sm:top-5 sm:h-10 sm:w-10"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {modal.type === 'profile' && (
          <div>
            <div className="h-48 w-full overflow-hidden bg-[#061a33] sm:h-60 md:h-72">
              <img
                src={HERITAGE_IMAGE}
                alt="Sayyar Trading Agencies flagship showroom gallery"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="p-5 sm:p-8 md:p-12">
              <p className="font-calligraphy text-3xl text-[#002a5c]">About Us</p>
              <h2 className="font-editorial mt-1 pr-8 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:pr-0 sm:text-3xl md:text-4xl">
                {modal.section === 'vision'
                  ? 'Vision, Mission & Values'
                  : modal.section === 'chairman'
                    ? "Chairman's Message"
                    : modal.section === 'board'
                      ? 'Board of Directors'
                      : 'Company Profile'}
              </h2>
              <div className="mt-5 flex flex-wrap gap-4 border-b border-[#d7dce3] pb-4 text-[11px] font-medium tracking-[0.12em] uppercase">
                {[
                  { id: 'profile' as const, label: 'Profile' },
                  { id: 'vision' as const, label: 'Vision, Mission & Values' },
                  { id: 'chairman' as const, label: "Chairman's Message" },
                  { id: 'board' as const, label: 'Board of Directors' },
                ].map((tab) => {
                  const active = (modal.section ?? 'profile') === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSwitch({ type: 'profile', section: tab.id })}
                      className={`cursor-pointer pb-1 transition-colors ${
                        active
                          ? 'border-b border-[#002a5c] text-[#002a5c]'
                          : 'text-[#5c6878] hover:text-[#002a5c]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {modal.section === 'vision' ? (
                <div className="mt-6 space-y-6 text-[14px] leading-relaxed text-[#2c3846]">
                  <div>
                    <h3 className="font-editorial text-xl tracking-[0.06em] text-[#002a5c] uppercase">
                      Our Vision
                    </h3>
                    <p className="mt-2">
                      To sustain our leadership position in building finishing, trading, and
                      specialized engineering solutions across the GCC while continually pursuing
                      improvement, growth, and dependable quality.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl tracking-[0.06em] text-[#002a5c] uppercase">
                      Our Mission
                    </h3>
                    <p className="mt-2">
                      To create lasting value for customers, partners, and employees through
                      attentive service, innovation, product integrity, and steadfast commitment.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl tracking-[0.06em] text-[#002a5c] uppercase">
                      Our Values
                    </h3>
                    <p className="mt-2">
                      Empowering employees, encouraging thought leadership, and operating within
                      an ethic-driven corporate culture dedicated to customer satisfaction.
                    </p>
                  </div>
                </div>
              ) : modal.section === 'chairman' ? (
                <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-[#2c3846]">
                  <p className="drop-cap-navy">
                    Since establishing Sayyar Trading Agencies in the Kingdom of Bahrain in 1978,
                    our guiding priority has been building lasting trust with every homeowner,
                    architect, contractor, and international partner we serve.
                  </p>
                  <p>
                    Through disciplined growth across Bahrain, Qatar, and Saudi Arabia, our family
                    enterprise continues to champion quality craftsmanship and thoughtful service
                    for generations to come.
                  </p>
                  <p className="pt-2 font-editorial text-xl text-[#002a5c]">
                    Mr. Ali Abdulla Sayyar — Founder &amp; Chairman
                  </p>
                </div>
              ) : modal.section === 'board' ? (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { role: 'Chairman & Founder', name: 'Mr. Ali Abdulla Sayyar' },
                    { role: 'Managing Director', name: 'Mr. Wael A. Sayyar' },
                    { role: 'Director', name: 'Mr. Salah A. Sayyar' },
                    { role: 'Director', name: 'Mrs. Ranyah A. Sayyar' },
                    { role: 'Director', name: 'Mrs. Arwa A. Sayyar' },
                  ].map((member) => (
                    <div key={member.name} className="border border-[#d7dce3] bg-white p-5">
                      <p className="text-[10px] tracking-[0.18em] text-[#566374] uppercase">
                        {member.role}
                      </p>
                      <p className="font-editorial mt-1 text-xl text-[#002a5c]">{member.name}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-[#2c3846]">
                  {PROFILE_PARAGRAPHS.map((paragraph, idx) => (
                    <p key={idx} className={idx === 0 ? 'drop-cap-navy' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#d7dce3] pt-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5 overflow-hidden bg-[#e3e6ea]">
                  <img
                    src={DIVISIONS[1].image}
                    alt="Sayyar natural stone fabrication studio"
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover"
                  />
                </div>
                <div className="md:col-span-7">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#002a5c] uppercase">
                    Heritage · Founded 1978
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#4f5c6b]">
                    Founded by Chairman Mr. Ali Abdulla Sayyar, STA continues to pair
                    long-standing family stewardship with global brand partnerships across
                    Bahrain, Qatar, and Saudi Arabia.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSwitch({ type: 'brochure' })}
                    className="mt-5 inline-flex cursor-pointer items-center gap-2 border border-[#002a5c]/40 px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#002a5c] uppercase transition-colors hover:bg-[#002a5c] hover:text-white"
                  >
                    Corporate Brochure <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'divisions' && (
          <div className="p-5 sm:p-8 md:p-12">
            <p className="font-calligraphy pr-10 text-3xl text-[#002a5c]">Sayyar Trading Agencies</p>
            <h2 className="font-editorial mt-1 pr-8 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:pr-0 sm:text-3xl md:text-4xl">
              Core Divisions
            </h2>
            <div className="mt-8 space-y-8">
              {DIVISIONS.filter((d) => !modal.id || d.id === modal.id).map((division) => (
                <div
                  key={division.id}
                  className="grid grid-cols-1 gap-6 border-b border-[#d7dce3] pb-8 last:border-b-0 last:pb-0 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-5 overflow-hidden bg-[#061a33]">
                    <img
                      src={division.image}
                      alt={division.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-editorial text-2xl font-normal tracking-[0.06em] text-[#002a5c] uppercase">
                      {division.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#2c3846]">
                      {division.shortDescription}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-[12px] tracking-[0.04em] text-[#4f5c6b]">
                      {division.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#002a5c]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            {modal.id && (
              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#d7dce3] pt-6">
                <button
                  type="button"
                  onClick={() => onSwitch({ type: 'divisions' })}
                  className="cursor-pointer border border-[#002a5c]/40 px-5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#002a5c] uppercase transition-colors hover:bg-[#002a5c] hover:text-white"
                >
                  View All Four Divisions
                </button>
              </div>
            )}
          </div>
        )}

        {modal.type === 'brands' && (
          <div className="p-5 sm:p-8 md:p-12">
            <p className="font-calligraphy pr-10 text-3xl text-[#002a5c]">International Partners</p>
            <h2 className="font-editorial mt-1 pr-8 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:pr-0 sm:text-3xl md:text-4xl">
              Brands We Serve
            </h2>
            <p className="mt-3 text-[13px] text-[#4f5c6b]">
              A curated portfolio of {BRANDS.length} global brands represented by Sayyar Trading Agencies across the GCC.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {BRANDS.map((brand) => (
                <div
                  key={brand.slug}
                  className="flex h-24 items-center justify-center border border-[#d7dce3] bg-white p-4"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    referrerPolicy="no-referrer"
                    className="max-h-14 w-auto max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === 'project' && (() => {
          const project = PROJECTS.find((p) => p.id === modal.id) ?? PROJECTS[0];
          return (
            <div>
              <div className="h-52 w-full overflow-hidden bg-[#061a33] sm:h-72 md:h-96">
                <img
                  src={project.image}
                  alt={project.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-8 md:p-12">
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#3c5472] uppercase">
                  {project.location}
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:text-3xl md:text-4xl">
                  {project.title}
                </h2>
                <p className="drop-cap-navy mt-5 text-[14px] leading-relaxed text-[#2c3846]">
                  {project.description}
                </p>
                {project.website && (
                  <p className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.12em] text-[#002a5c] uppercase">
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {project.website}
                  </p>
                )}
              </div>
            </div>
          );
        })()}

        {modal.type === 'offices' && (
          <div className="p-5 sm:p-8 md:p-12">
            <p className="font-calligraphy pr-10 text-3xl text-[#002a5c]">Regional Presence</p>
            <h2 className="font-editorial mt-1 pr-8 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:pr-0 sm:text-3xl md:text-4xl">
              Contact Details
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {OFFICES.map((office) => {
                const active = modal.id === office.id;
                return (
                  <div
                    key={office.id}
                    className={`border p-6 transition-colors ${
                      active
                        ? 'border-[#002a5c] bg-white'
                        : 'border-[#d7dce3] bg-white/80'
                    }`}
                  >
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#3c5472] uppercase">
                      {office.country}
                    </p>
                    <h3 className="font-editorial mt-2 text-xl font-normal text-[#002a5c]">
                      {office.companyName}
                    </h3>
                    <div className="mt-4 space-y-2.5 text-[12px] leading-relaxed text-[#3a4757]">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#002a5c]" strokeWidth={1.5} />
                        <span>{office.address}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#002a5c]" strokeWidth={1.5} />
                        <a href={`tel:${office.tel.replace(/\s+/g, '')}`} className="hover:underline">
                          {office.tel}
                        </a>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Printer className="h-3.5 w-3.5 shrink-0 text-[#002a5c]" strokeWidth={1.5} />
                        <span>Fax: {office.fax}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#002a5c]" strokeWidth={1.5} />
                        <a href={`mailto:${office.email}`} className="hover:underline">
                          {office.email}
                        </a>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {modal.type === 'brochure' && (
          <div className="p-5 sm:p-8 md:p-12">
            <p className="font-calligraphy pr-10 text-3xl text-[#002a5c]">Corporate Brochure</p>
            <h2 className="font-editorial mt-1 pr-8 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:pr-0 sm:text-3xl md:text-4xl">
              Sayyar Group Overview
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-[#2c3846]">
              Download an instant summary of Sayyar Trading Agencies W.L.L., including our
              1978 heritage, four core divisions, landmark Bahrain projects, GCC office
              directory, and complete roster of 19 international partner brands.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#d7dce3] py-6 sm:grid-cols-3">
              <div>
                <p className="font-editorial text-3xl text-[#002a5c] tabular-nums">1978</p>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#566374] uppercase">
                  Year Established
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#002a5c] tabular-nums">3</p>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#566374] uppercase">
                  GCC Countries
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#002a5c] tabular-nums">19</p>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#566374] uppercase">
                  Partner Brands
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={downloadBrochureSummary}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#002a5c] px-7 py-3 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#143f73]"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                Download Overview
              </button>
              <button
                type="button"
                onClick={() => onSwitch({ type: 'profile' })}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#002a5c]/40 px-6 py-3 text-[11px] font-medium tracking-[0.16em] text-[#002a5c] uppercase transition-colors hover:bg-[#002a5c] hover:text-white"
              >
                Read Full Profile
              </button>
            </div>
          </div>
        )}

        {modal.type === 'careers' && (
          <div>
            <div className="h-44 w-full overflow-hidden bg-[#061a33] sm:h-52 md:h-60">
              <img
                src={HERITAGE_IMAGE}
                alt="Sayyar Trading Agencies flagship showroom"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="p-5 sm:p-8 md:p-12">
              <p className="font-calligraphy text-3xl text-[#002a5c]">Careers</p>
              <h2 className="font-editorial mt-1 text-2xl font-light tracking-[0.06em] text-[#002a5c] uppercase sm:text-3xl md:text-4xl">
                Join the Sayyar Team
              </h2>

              {careerSubmitted ? (
                <div className="mt-8 border border-[#002a5c]/25 bg-white p-8">
                  <p className="font-editorial text-2xl text-[#002a5c]">Application Received</p>
                  <p className="mt-2 text-[14px] text-[#3a4757]">
                    Thank you, {careerForm.firstName}. Your inquiry for{' '}
                    <strong>{careerForm.appliedFor}</strong> has been prepared for review. You
                    may also send your C.V. directly to{' '}
                    <a href="mailto:info@sayyar.bh" className="text-[#002a5c] underline">
                      info@sayyar.bh
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 cursor-pointer bg-[#002a5c] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCareerSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="First Name *"
                      value={careerForm.firstName}
                      onChange={(e) => setCareerForm({ ...careerForm, firstName: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="text"
                      placeholder="Middle Name"
                      value={careerForm.middleName}
                      onChange={(e) => setCareerForm({ ...careerForm, middleName: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="text"
                      placeholder="Last Name *"
                      value={careerForm.lastName}
                      onChange={(e) => setCareerForm({ ...careerForm, lastName: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      placeholder="Email *"
                      value={careerForm.email}
                      onChange={(e) => setCareerForm({ ...careerForm, email: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="tel"
                      placeholder="Contact No"
                      value={careerForm.contactNo}
                      onChange={(e) => setCareerForm({ ...careerForm, contactNo: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Address"
                    value={careerForm.address}
                    onChange={(e) => setCareerForm({ ...careerForm, address: e.target.value })}
                    className="w-full border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Qualification"
                      value={careerForm.qualification}
                      onChange={(e) =>
                        setCareerForm({ ...careerForm, qualification: e.target.value })
                      }
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={careerForm.city}
                      onChange={(e) => setCareerForm({ ...careerForm, city: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="text"
                      placeholder="State / Governorate"
                      value={careerForm.state}
                      onChange={(e) => setCareerForm({ ...careerForm, state: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <select
                      value={careerForm.country}
                      onChange={(e) => setCareerForm({ ...careerForm, country: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    >
                      <option>Kingdom of Bahrain</option>
                      <option>State of Qatar</option>
                      <option>Kingdom of Saudi Arabia</option>
                      <option>United Arab Emirates</option>
                      <option>Kuwait</option>
                      <option>Oman</option>
                      <option>Other</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Nationality"
                      value={careerForm.nationality}
                      onChange={(e) => setCareerForm({ ...careerForm, nationality: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                    <input
                      type="text"
                      placeholder="Applied For *"
                      value={careerForm.appliedFor}
                      onChange={(e) => setCareerForm({ ...careerForm, appliedFor: e.target.value })}
                      className="border-b border-[#bfc7d1] bg-transparent py-2.5 text-[13px] outline-none focus:border-[#002a5c]"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="inline-flex cursor-pointer items-center gap-3 border border-[#bfc7d1] bg-white px-4 py-2 text-[12px] text-[#3a4757] hover:border-[#002a5c]">
                      <span>{cvFileName ? `Selected: ${cvFileName}` : 'Upload C.V. (PDF or DOC)'}</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => setCvFileName(e.target.files?.[0]?.name || '')}
                      />
                    </label>
                  </div>

                  {careerError && (
                    <p className="text-[12px] font-medium text-red-700">{careerError}</p>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="submit"
                      className="cursor-pointer bg-[#002a5c] px-8 py-2.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#143f73]"
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCvFileName('');
                        setCareerError('');
                        setCareerForm({
                          firstName: '',
                          middleName: '',
                          lastName: '',
                          email: '',
                          address: '',
                          qualification: '',
                          contactNo: '',
                          city: '',
                          state: '',
                          country: 'Kingdom of Bahrain',
                          nationality: '',
                          appliedFor: '',
                        });
                      }}
                      className="cursor-pointer border border-[#002a5c]/30 px-7 py-2.5 text-[11px] tracking-[0.16em] text-[#002a5c] uppercase transition-colors hover:border-[#002a5c]"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
