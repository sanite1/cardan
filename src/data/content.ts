// All content sourced from the legacy cardaneng.com site.

export const company = {
  name: 'Cardan Engineering Limited',
  shortName: 'Cardan Engineering',
  abbr: 'CEL',
  rcNumber: 'RC No. 320954',
  tagline: 'Electrical & Mechanical Engineering Solutions',
  intro:
    'An engineering company that delivers general solutions to electrical and mechanical problems, alongside the supply of electrical and mechanical equipment across Nigeria.',
  mission:
    "Anticipating and responding to our client's requirements, exceeding their expectations, to be one of the leading providers of professional electrical and mechanical engineering works.",
  vision:
    'To be a world-class engineering service provider through technical leadership, consistency, integrity and capacity building.',
  qualityPolicy:
    'We are committed to meeting customer needs through the use of certified and qualified personnel, improved processes and periodic review, while meeting all statutory requirements.',
  about:
    'Cardan Engineering Limited is an indigenous engineering company incorporated under the laws of the Federal Republic of Nigeria, providing electrical and mechanical services across a wide range of industries.',
} as const;

export const contact = {
  phone: '+234 909 118 0002',
  phoneHref: '+2349091180002',
  email: 'info@cardaneng.com',
  altEmail: 'cardaneng@yahoo.com',
  address:
    '15, Shasha Road, Tax Office Building, Opp. Zenith Bank Plc, Akowonjo Roundabout, Akowonjo, Lagos.',
} as const;

export const coreValues = [
  'Customer Satisfaction',
  'Honesty',
  'Respect',
  'Integrity',
  'Safety',
  'Technical Leadership',
] as const;

export const stats = [
  { value: '15+', label: 'Years of Engineering Experience' },
  { value: '3', label: 'Multinational Clients Served' },
  { value: '100%', label: 'Commitment to Safety & Standards' },
  { value: '24/7', label: 'Technical Support' },
] as const;

export type Service = {
  slug: string;
  title: string;
  image: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: 'electrical-services',
    title: 'Electrical Services',
    image: '/images/resource/maintain.png',
    summary:
      'A comprehensive range of design, installation and maintenance services on all kinds of electrical systems for industrial and commercial clients nationwide.',
    points: [
      'Design of power protection and conditioning equipment',
      'Design and installation of control panels',
      'Precision air-conditioning systems for simultaneous temperature and humidity control',
      'Design, installation and powering of bottled-water plants',
      'Design and production of automatic motor starters',
      'Electrical system upgrading and building services',
      'High-tension panels and power distribution construction',
      'Power network synchronization of generators and motorized breakers',
      'Power transformation installation (33/11kV, 11/415V) for rural electrification',
    ],
  },
  {
    slug: 'mechanical-services',
    title: 'Mechanical Services',
    image: '/images/resource/repair.png',
    summary:
      'A complete mechanical installation package covering fabrication and on-site installation.',
    points: [
      'Fabrication of cable trays and cable ladders',
      'Complete site installation services',
      'Packaging machine relocation and installation',
      'Cooling unit supply and installation',
    ],
  },
  {
    slug: 'generator-synchronization',
    title: 'Generator Synchronization',
    image: '/images/resource/project/sych.png',
    summary:
      'Power network synchronization of generators and motorized breakers for continuous, reliable supply.',
    points: [
      'Multi-generator synchronization',
      'Automatic load sharing',
      'Motorized breaker integration',
      'Commissioning and testing',
    ],
  },
];

export type Product = {
  name: string;
  image: string;
  brand: 'Alfanar' | 'Transdelta' | 'Others';
};

export const products: Product[] = [
  {
    name: 'MB Distribution Board',
    brand: 'Alfanar',
    image: '/images/resource/product/product1.png',
  },
  {
    name: 'MF Switchgear',
    brand: 'Alfanar',
    image: '/images/resource/product/product3.png',
  },
  {
    name: 'Package & Unit Substation',
    brand: 'Alfanar',
    image: '/images/resource/product/product2.png',
  },
  {
    name: 'Distribution Transformers',
    brand: 'Alfanar',
    image: '/images/resource/product/product1.png',
  },
  {
    name: 'Lighting & Bell Switches',
    brand: 'Alfanar',
    image: '/images/resource/product/product2/switch.png',
  },
  {
    name: 'Power Socket Outlets',
    brand: 'Alfanar',
    image: '/images/resource/product/product2/socket.png',
  },
  {
    name: 'Electric Lighting Lamps',
    brand: 'Alfanar',
    image: '/images/resource/product/product2/bulb.png',
  },
  {
    name: 'Cables & Wires',
    brand: 'Alfanar',
    image: '/images/resource/product/product2/wires.png',
  },
  {
    name: 'Delta Strut Systems',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/1.png',
  },
  {
    name: 'Cable Trucking & Fittings',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/2.png',
  },
  {
    name: 'Cable Ladder',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/3.png',
  },
  {
    name: 'Delta Cleat',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/cleat.png',
  },
  {
    name: 'Delta Pull Box',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/pullbox.png',
  },
  {
    name: 'Delta Wire Basket',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/basket-tray.png',
  },
  {
    name: 'G.I. Conduits & Accessories',
    brand: 'Transdelta',
    image: '/images/resource/product/product2/conduit.png',
  },
  {
    name: 'Single Phase Variable Speed Drive (ATV12)',
    brand: 'Others',
    image: '/images/resource/product/product2/phase.png',
  },
  {
    name: 'Insect-O-Cutor',
    brand: 'Others',
    image: '/images/resource/product/product2/insocutor.png',
  },
  {
    name: 'Heating Jacket',
    brand: 'Others',
    image: '/images/resource/product/product2/heat.png',
  },
];

export type Project = {
  title: string;
  client: string;
  images: string[];
};

export const projects: Project[] = [
  {
    title: 'UPS System Installation',
    client: 'Nigerian Bottling Company (NBC), Abuja',
    images: [
      '/images/resource/project/ups.png',
      '/images/resource/project/ups1.png',
    ],
  },
  {
    title: 'Cable Arrangement & Management',
    client: 'Unilever Factory',
    images: [
      '/images/resource/project/ups2.png',
      '/images/resource/project/ups3.png',
    ],
  },
  {
    title: 'Generator Synchronization',
    client: 'Unilever Factory & Unilever Ibadan',
    images: [
      '/images/resource/project/gen.png',
      '/images/resource/project/gen1.png',
      '/images/resource/project/gen2.png',
    ],
  },
  {
    title: 'Control Panel Installation',
    client: 'NBC Coca-Cola Plant',
    images: ['/images/resource/project/panel.png'],
  },
  {
    title: 'Hansa Cooling Unit Installation',
    client: 'Unilever Ibadan',
    images: [
      '/images/resource/project/cool1.png',
      '/images/resource/project/cool2.png',
      '/images/resource/project/cool3.png',
      '/images/resource/project/cool4.png',
      '/images/resource/project/cool5.png',
    ],
  },
];

export const clients = [
  { name: 'Coca-Cola', logo: '/images/resource/coke.png' },
  { name: 'Unilever', logo: '/images/resource/unilever.png' },
  { name: 'Cadbury', logo: '/images/resource/cadbury.png' },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Products', to: '/products' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
] as const;

export const heroSlides = [
  '/images/main-slider/sslide.png',
  '/images/main-slider/sslide1.png',
  '/images/main-slider/sslide3.png',
];

export const assets = {
  logo: '/images/logo-1.png',
  footerLogo: '/images/footer-logo.png',
  aboutImage: '/images/resource/about-us-image.png',
};
