import { FAQS, IMAGES, SERVICES, SITE } from '@/lib/siteData';

export const SITE_ORIGIN = 'https://revmedixsolutions.com';
export const LOGO_URL = IMAGES.logo.startsWith('http') ? IMAGES.logo : `${SITE_ORIGIN}${IMAGES.logo}`;

export const PAGE_SEO = {
  careers: {
    title: 'Careers | RevMedix Solutions',
    description:
      'Join RevMedix Solutions. See open roles in healthcare billing, revenue cycle management, and business development.',
    path: '/careers',
  },
  home: {
    title: 'Behavioral Health Medical Billing & RCM | RevMedix Solutions',
    description:
      'Specialty medical billing and revenue cycle management for behavioral health. Eligibility, claims, denials & A/R—request your free audit today.',
    path: '/',
  },
  services: {
    title: 'Behavioral Health Billing Services | RevMedix Solutions LLC',
    description:
      'End-to-end behavioral health RCM: eligibility, authorizations, claims, denials, credentialing & analytics. Explore services and apply today.',
    path: '/services',
  },
  resources: {
    title: 'Behavioral Health Billing Blog | RevMedix Solutions',
    description:
      'Practical behavioral health billing guidance on denials, eligibility, authorizations, TMS and SPRAVATO from specialty billers.',
    path: '/blog',
  },
  about: {
    title: 'About RevMedix | Behavioral Health Billing Experts',
    description:
      'Meet RevMedix Solutions LLC—specialty behavioral health medical billing partners with HIPAA-aligned ops. Learn our expertise and apply.',
    path: '/about',
  },
  process: {
    title: 'How Behavioral Health RCM Works | RevMedix Process',
    description:
      'See how RevMedix onboards practices: free revenue audit, implementation, daily RCM ownership, and clear reporting. Start your assessment.',
    path: '/process',
  },
  contact: {
    title: 'Contact & Free Revenue Audit | RevMedix Solutions LLC',
    description:
      'Apply for behavioral health billing services or request a free revenue cycle assessment. Call (786) 869-6569 or send your inquiry today.',
    path: '/contact',
  },
};

export function absoluteUrl(path = '/') {
  if (!path) return SITE_ORIGIN;
  if (path.startsWith('http')) return path;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE_ORIGIN,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: LOGO_URL,
    email: SITE.email,
    telephone: '+1-786-869-6569',
    sameAs: [SITE.linkedIn],
    description:
      'RevMedix Solutions LLC provides specialty behavioral health medical billing and revenue cycle management for providers nationwide.',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+1-786-869-6569',
        contactType: 'customer service',
        email: SITE.email,
        areaServed: 'US',
        availableLanguage: ['English'],
      },
    ],
  };
}

export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_ORIGIN}/#localbusiness`,
    name: SITE.name,
    image: LOGO_URL,
    url: SITE_ORIGIN,
    telephone: '+1-786-869-6569',
    email: SITE.email,
    priceRange: '$$',
    description:
      'Specialty medical billing and revenue cycle management for behavioral health providers, including therapy, psychiatry, TMS, Spravato, and SUD programs.',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    sameAs: [SITE.linkedIn],
    parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: SITE_ORIGIN,
    name: SITE.name,
    description: PAGE_SEO.home.description,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.description || service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    image: service.image,
    provider: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE_ORIGIN,
      logo: LOGO_URL,
      telephone: '+1-786-869-6569',
      email: SITE.email,
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    audience: {
      '@type': 'Audience',
      audienceType: 'Behavioral health providers',
    },
  };
}

export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    url: absoluteUrl('/contact'),
    mainEntity: {
      '@type': 'Organization',
      name: SITE.name,
      telephone: '+1-786-869-6569',
      email: SITE.email,
      url: SITE_ORIGIN,
    },
  };
}

export function faqSchema(faqs = FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function webPageSchema({ title, description, path, type = 'WebPage' }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
    inLanguage: 'en-US',
  };
}

export function allServicePaths() {
  return SERVICES.map((s) => `/services/${s.slug}`);
}
