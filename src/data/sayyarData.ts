export interface HeroSlide {
  id: string;
  titleLine1: string;
  titleLine2: string;
  caption: string;
  image: string;
  alt: string;
}

export interface DivisionItem {
  id: string;
  title: string;
  hoverSubtitle: string;
  shortDescription: string;
  image: string;
  alt: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  website?: string;
  description: string;
  image: string;
  alt: string;
  location: string;
}

export interface OfficeItem {
  id: string;
  country: string;
  companyName: string;
  address: string;
  tel: string;
  fax: string;
  email: string;
  image: string;
  alt: string;
}

export interface BrandItem {
  name: string;
  slug: string;
  logo: string;
}

const IMG_HERO_VANITY = '/src/assets/images/hero_solid_surface_1798548967118.jpg';
const IMG_DURRAT = '/src/assets/images/project_durrat_bahrain_1798548967739.jpg';
const IMG_BWTC = '/src/assets/images/project_bwtc_manama_1798548968301.jpg';
const IMG_MANUFACTURING = '/src/assets/images/manufacturing_stone_craft_1798548968651.jpg';
const IMG_DIPLOMAT = '/src/assets/images/project_diplomat_luxury_1798548969265.jpg';
const IMG_SHOWROOM = '/src/assets/images/sayyar_showroom_heritage_1798548970861.jpg';

export const HERITAGE_IMAGE = IMG_SHOWROOM;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'solid-surface',
    titleLine1: 'SPECIALIZED SOLUTIONS AND',
    titleLine2: 'EXCELLENCE IN THE HEART OF BAHRAIN',
    caption: 'Solid Surface',
    image: IMG_HERO_VANITY,
    alt: 'Minimalist white solid-surface washbasin vanity with brushed chrome faucet',
  },
  {
    id: 'durrat',
    titleLine1: 'PARTNERING WITH BAHRAIN’S',
    titleLine2: 'MOST ICONIC LANDMARK DEVELOPMENTS',
    caption: 'Durrat al Bahrain',
    image: IMG_DURRAT,
    alt: 'Aerial view of Durrat al Bahrain crescent island development',
  },
  {
    id: 'bwtc',
    titleLine1: 'SERVING PRIVATE AND PUBLIC',
    titleLine2: 'SECTORS ACROSS THE GCC SINCE 1978',
    caption: 'Bahrain World Trade Center',
    image: IMG_BWTC,
    alt: 'Bahrain World Trade Center twin glass towers in Manama',
  },
];

export const PROFILE_PARAGRAPHS = [
  'Sayyar Trading Agencies (STA), established in the Kingdom of Bahrain, is a diversified business group supplying specialized products and services to both private and public sector clients.',
  'Founded in 1978 by its current Chairman, Mr. Ali Abdulla Sayyar, STA has built decades of regional experience supported by a qualified and dedicated team committed to understanding individuals, businesses, and suppliers alike.',
  'Operating under the STA umbrella are four core divisions: General Trading & Retail, Manufacturing & Installing, Hospitality Solutions, and Infrastructure Services.',
  'Over the years, Sayyar has introduced respected international brands to the GCC market, including Roca, Villeroy & Boch, SCIC, Dornbracht, Hansa, and many others.',
  'Today, the Sayyar Group operates active offices across the Kingdom of Bahrain, the State of Qatar, and the Kingdom of Saudi Arabia.',
  'An ethic-driven culture rooted in empowering employees and encouraging thought leadership guides our ongoing commitment to dependable products and attentive customer service.',
];

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'general-trading-retail',
    title: 'GENERAL TRADING & RETAIL',
    hoverSubtitle: 'Value-Added Retail & Showrooms',
    shortDescription:
      'Delivering international sanitary ware, kitchens, faucets, ceramic tiles, solid surfaces, and interior finishing collections to private homeowners and landmark developments.',
    image: IMG_HERO_VANITY,
    alt: 'General Trading and Retail solid surface basin showcase',
    highlights: [
      'Retail showroom serving Manama and the wider GCC',
      'Leading European and global building-finishing brands',
      'Sanitary ware, mixers, kitchens, marble, tiles, and accessories',
    ],
  },
  {
    id: 'manufacturing-installing',
    title: 'MANUFACTURING & INSTALLING',
    hoverSubtitle: 'Precision Fabrication & Delivery',
    shortDescription:
      'Custom fabrication, finishing, and on-site installation supported by dedicated facilities and experienced technical teams across the Kingdom of Bahrain.',
    image: IMG_MANUFACTURING,
    alt: 'Book-matched natural marble and granite slabs in fabrication workshop',
    highlights: [
      'Decades of hands-on fabrication and installation expertise',
      'End-to-end site coordination and quality execution',
      'Built to serve residential, commercial, and public-sector builds',
    ],
  },
  {
    id: 'hospitality-solutions',
    title: 'HOSPITALITY SOLUTIONS',
    hoverSubtitle: 'Tailored Commercial Environments',
    shortDescription:
      'Specialized commercial solutions designed for luxury hotels, serviced residences, VIP hospitality suites, dining concepts, and institutional facilities.',
    image: IMG_DIPLOMAT,
    alt: 'Luxury five-star hotel residence lobby and dining lounge interior',
    highlights: [
      'Turnkey supply for five-star hotels and serviced residences',
      'Support for VIP suites, dining venues, and leisure destinations',
      'Backed by attentive regional after-sales service',
    ],
  },
  {
    id: 'infrastructure-services',
    title: 'INFRASTRUCTURE SERVICES',
    hoverSubtitle: 'National Landmark Execution',
    shortDescription:
      'Supporting major master developments, commercial towers, and public-sector projects across Bahrain and the wider GCC with reliable engineering supply.',
    image: IMG_BWTC,
    alt: 'Bahrain World Trade Center commercial landmark towers',
    highlights: [
      'Multi-sector delivery across public and private infrastructure',
      'Long-standing track record on national landmark developments',
      'Regional coordination through Bahrain, Qatar, and Saudi Arabia',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'durrat-al-bahrain',
    title: 'DURRAT AL BAHRAIN',
    shortTitle: 'Durrat al Bahrain',
    website: 'www.durratbahrain.com',
    location: 'South Coast, Kingdom of Bahrain',
    description:
      'A $6 billion, 21 km² master development along Bahrain’s southern coast spanning 15 man-made islands, planned for over 2,000 beachfront villas, 3,600 executive apartments and offices, hotels, resorts, mosques, schools, retail malls, and dining precincts.',
    image: IMG_DURRAT,
    alt: 'Durrat al Bahrain artificial islands master development',
  },
  {
    id: 'bwtc',
    title: 'BAHRAIN WORLD TRADE CENTER',
    shortTitle: 'Bahrain World Trade Center',
    website: 'www.bahrainwtc.com',
    location: 'CBD, Manama, Bahrain',
    description:
      'One of Bahrain’s signature architectural landmarks in the heart of Manama’s central business district, featuring two 50-storey twin towers housing offices alongside an exclusive retail shopping complex.',
    image: IMG_BWTC,
    alt: 'Bahrain World Trade Center twin towers with wind turbines',
  },
  {
    id: 'diplomat-residence',
    title: 'THE DIPLOMAT RESIDENCE',
    shortTitle: 'Diplomat Residence',
    website: 'www.radissonblu.com',
    location: 'Manama, Kingdom of Bahrain',
    description:
      'A five-star luxury serviced apartment residence linked directly to the Diplomat Radisson Blu Hotel & Spa in Manama.',
    image: IMG_DIPLOMAT,
    alt: 'The Diplomat Radisson Blu Hotel Residence luxury interior',
  },
  {
    id: 'reef-island',
    title: 'REEF ISLAND DEVELOPMENT',
    shortTitle: 'Reef Island Development',
    website: 'www.reef-island.com',
    location: 'Northern Shore, Manama, Bahrain',
    description:
      'A 579,000 m² waterfront master development minutes from Bahrain Financial Harbour, comprising 39 residential buildings with 1,217 apartments, a residential Icon Tower, 49 chalets, 65 private villas, and a five-star hotel.',
    image: IMG_DURRAT,
    alt: 'Waterfront island residential master development in Bahrain',
  },
  {
    id: 'f1-bic',
    title: 'BAHRAIN INTERNATIONAL CIRCUIT',
    shortTitle: 'Formula One – BIC',
    location: 'Sakhir, Kingdom of Bahrain',
    description:
      'Home to the annual Formula One Bahrain Grand Prix, with 45,000 seating capacity, a 10,500-seat main grandstand, the eight-storey Sakhir Tower, 47 VIP hospitality suites, a pit-and-paddock complex for 11 teams, and 18 team buildings.',
    image: IMG_BWTC,
    alt: 'Modern Bahrain architectural landmark skyline',
  },
  {
    id: 'sabeeka-mosque',
    title: 'SABEEKA AL ANSARI MOSQUE',
    shortTitle: 'Sabeeka Al Ansari Mosque',
    location: 'Isa Town, Kingdom of Bahrain',
    description:
      'Situated in Isa Town, Sabeeka Al Ansari Mosque stands as the second-largest mosque in the Kingdom of Bahrain.',
    image: IMG_MANUFACTURING,
    alt: 'Natural white stone and architectural craftsmanship',
  },
];

export const GALLERY_MOMENTS: ProjectItem[] = [
  PROJECTS[0],
  PROJECTS[1],
  {
    id: 'gallery-showroom',
    title: 'MANAMA FLAGSHIP SHOWROOM',
    shortTitle: 'Flagship Showroom',
    location: 'Exhibition Road, Manama',
    description:
      'Sayyar’s flagship showroom displays international sanitary ware, kitchens, natural stone slabs, and interior finishing solutions from leading European partners.',
    image: IMG_SHOWROOM,
    alt: 'Sayyar flagship interior showroom gallery in Manama Bahrain',
  },
  PROJECTS[2],
  {
    id: 'gallery-stone',
    title: 'STONE FABRICATION STUDIO',
    shortTitle: 'Marble & Stone',
    location: 'Kingdom of Bahrain',
    description:
      'Precision natural stone fabrication featuring book-matched marble, granite, and architectural surfaces tailored for residential and commercial landmarks.',
    image: IMG_MANUFACTURING,
    alt: 'Book-matched Calacatta marble architectural slabs',
  },
  {
    id: 'gallery-vanity',
    title: 'SOLID SURFACE COLLECTIONS',
    shortTitle: 'Solid Surface',
    location: 'General Trading & Retail',
    description:
      'Sculptural washbasins, brushed mixers, and minimalist bathroom architecture curated for modern residences and hospitality projects across the GCC.',
    image: IMG_HERO_VANITY,
    alt: 'Minimalist white solid-surface washbasin vanity',
  },
];

export const OFFICES: OfficeItem[] = [
  {
    id: 'bahrain',
    country: 'BAHRAIN',
    companyName: 'Sayyar Trading Agencies W.L.L.',
    address: 'P.O. Box 549, Manama, Kingdom of Bahrain.',
    tel: '+973 17290111',
    fax: '+973 17290507',
    email: 'info@sayyar.bh',
    image: IMG_BWTC,
    alt: 'Manama skyline landmark in the Kingdom of Bahrain',
  },
  {
    id: 'qatar',
    country: 'QATAR',
    companyName: 'Sayyar Trading Company W.L.L.',
    address: 'P.O. Box 22334, Doha, Qatar.',
    tel: '+974 44696923',
    fax: '+974 44696925',
    email: 'info@sayyarqatar.com',
    image: IMG_SHOWROOM,
    alt: 'Sayyar Trading luxury showroom interior',
  },
  {
    id: 'saudi-arabia',
    country: 'SAUDI ARABIA',
    companyName: 'Sayyar Saudi Company Ltd.',
    address: 'Dammam, Kingdom of Saudi Arabia.',
    tel: '+973 17290111',
    fax: '+973 17290507',
    email: 'saudi@sayyar.bh',
    image: IMG_DURRAT,
    alt: 'Coastal luxury development representing GCC operations',
  },
];

export const BRANDS: BrandItem[] = [
  { name: 'Roca', slug: 'roca', logo: '/assets/sayyar/brands/roca.png' },
  { name: 'Villeroy & Boch', slug: 'villeroy-boch', logo: '/assets/sayyar/brands/villeroy-boch.png' },
  { name: 'SCIC', slug: 'scic', logo: '/assets/sayyar/brands/scic.png' },
  { name: 'Burbidge', slug: 'burbidge', logo: '/assets/sayyar/brands/burbidge.png' },
  { name: 'Dornbracht', slug: 'dornbracht', logo: '/assets/sayyar/brands/dornbracht.png' },
  { name: 'Hansa', slug: 'hansa', logo: '/assets/sayyar/brands/hansa.png' },
  { name: 'Ceramiche Caesar', slug: 'ceramiche-caesar', logo: '/assets/sayyar/brands/ceramiche-caesar.png' },
  { name: 'Dom Ceramiche', slug: 'dom-ceramiche', logo: '/assets/sayyar/brands/dom-ceramiche.png' },
  { name: 'Monica', slug: 'monica', logo: '/assets/sayyar/brands/monica.png' },
  { name: 'ter Hürne', slug: 'ter-hurne', logo: '/assets/sayyar/brands/ter-hurne.png' },
  { name: 'Aliseo Germany', slug: 'aliseo', logo: '/assets/sayyar/brands/aliseo.png' },
  { name: 'Dietsche', slug: 'dietsche', logo: '/assets/sayyar/brands/dietsche.png' },
  { name: 'Bradley', slug: 'bradley', logo: '/assets/sayyar/brands/bradley.png' },
  { name: 'DuPont', slug: 'dupont', logo: '/assets/sayyar/brands/dupont.png' },
  { name: 'Linea Città', slug: 'linea-citta', logo: '/assets/sayyar/brands/linea-citta.png' },
  { name: 'BK', slug: 'bk', logo: '/assets/sayyar/brands/bk.png' },
  { name: 'senda', slug: 'senda', logo: '/assets/sayyar/brands/senda.png' },
  { name: 'Japar', slug: 'japar', logo: '/assets/sayyar/brands/japar.png' },
  { name: 'Sterling', slug: 'sterling', logo: '/assets/sayyar/brands/sterling.png' },
];
