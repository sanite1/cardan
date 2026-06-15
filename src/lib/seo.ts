// Central SEO config. Update SITE_URL if the production domain changes.
export const SITE_URL = 'https://cardanengineeringltd.com';
export const SITE_NAME = 'Cardan Engineering Limited';

export type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export const pageSeo = {
  home: {
    title:
      'Cardan Engineering Limited | Electrical & Mechanical Engineering in Nigeria',
    description:
      'Cardan Engineering Limited (CEL) delivers electrical and mechanical engineering solutions across Nigeria: generator synchronization, UPS and control panel installation, power distribution and equipment supply.',
    path: '/',
  },
  about: {
    title: 'About Us | Cardan Engineering Limited',
    description:
      'Cardan Engineering Limited is an indigenous Nigerian engineering company (RC 320954) providing professional electrical and mechanical services built on safety, integrity and technical leadership.',
    path: '/about',
  },
  services: {
    title: 'Electrical & Mechanical Services | Cardan Engineering Limited',
    description:
      'Design, installation and maintenance of electrical and mechanical systems: control panels, power protection, generator synchronization, transformers, cable trays and full site installation across Nigeria.',
    path: '/services',
  },
  projects: {
    title: 'Projects & Installations | Cardan Engineering Limited',
    description:
      'Electrical and mechanical projects delivered for leading Nigerian manufacturers including Nigerian Bottling Company (Coca-Cola), Unilever and Cadbury: UPS, generator synchronization, control panels and cooling units.',
    path: '/projects',
  },
  products: {
    title: 'Products & Equipment | Cardan Engineering Limited',
    description:
      'Supply of quality electrical and mechanical equipment from trusted brands including Alfanar and Transdelta: switchgear, distribution boards, transformers, cable ladders, drives and more.',
    path: '/products',
  },
  contact: {
    title: 'Contact Us | Cardan Engineering Limited',
    description:
      'Get in touch with Cardan Engineering Limited in Akowonjo, Lagos. Call +234 909 118 0002 or email info@cardanengineeringltd.com for electrical and mechanical engineering enquiries.',
    path: '/contact',
  },
  news: {
    title: 'News & Updates | Cardan Engineering Limited',
    description:
      'Latest news, projects and announcements from Cardan Engineering Limited. Electrical and mechanical engineering across Nigeria.',
    path: '/news',
  },
} satisfies Record<string, PageSeo>;
