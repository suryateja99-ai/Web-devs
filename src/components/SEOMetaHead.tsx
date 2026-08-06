import React, { useEffect } from 'react';
import { AGENCY_INFO, GENERATED_SCHEMAS } from '../data/agencyData';

interface SEOMetaHeadProps {
  activeTab: string;
}

export const SEOMetaHead: React.FC<SEOMetaHeadProps> = ({ activeTab }) => {
  useEffect(() => {
    // Determine dynamic title and description per active page/tab
    let title = 'WEB-DEVS | Best Web Developer, Website Designing & Mobile App Development Company in Warangal';
    let description = 'WEB-DEVS is a top-rated Web Development & Mobile App Development agency in Warangal, Telangana. Specializing in custom website design, React/Next.js web apps, iOS & Android app development, e-commerce, and AI voice automation with fast 5-7 day delivery.';
    let keywords = 'Web Developer, Website Developer, Web Developer in Warangal, Web Designing Services, Website Design Company, Mobile App Development, App Developer, Android App Development, iOS App Development, Custom Web Applications, Website Redesign, Web Development Company Telangana, E-Commerce Website Design, Hyderabad Web Developers, Fast Website Delivery';
    let pageUrl = 'https://web-devs.in';

    switch (activeTab) {
      case 'ai-voice':
        title = 'AI Voice Operator & Call Automation | WEB-DEVS AI Voice Services';
        description = 'Automate business calls with autonomous AI Voice Operators in Indian English ("Haa", "Achaa"). Handle inbound inquiries, pitch services, and route hot leads directly to WhatsApp.';
        pageUrl = 'https://web-devs.in/#ai-voice';
        break;
      case 'case-studies':
        title = 'Web & Mobile App Development Case Studies & Portfolio | WEB-DEVS';
        description = 'Explore real case studies and interactive design prototypes for Hospitals, Private Schools, Real Estate, NGOs, and Printing Enterprises developed by WEB-DEVS Warangal.';
        pageUrl = 'https://web-devs.in/#case-studies';
        break;
      case 'enhancement':
        title = 'Web App Enhancement & Legacy Website Modernization | WEB-DEVS';
        description = 'Transform slow, outdated 2010s static websites into sub-second, 100% mobile-optimized React & Next.js Progressive Web Apps (PWA) with 95+ Google Lighthouse scores.';
        pageUrl = 'https://web-devs.in/#enhancement';
        break;
      case 'services':
        title = 'Web Development, Website Designing & Mobile App Services | WEB-DEVS';
        description = 'Explore our full suite of web design, custom web applications, Android/iOS mobile app development, Google Local SEO, and speed performance optimization services.';
        pageUrl = 'https://web-devs.in/#services';
        break;
      case 'process':
        title = 'Our 6-Step Web & App Engineering Workflow | WEB-DEVS';
        description = 'How we take your business from initial consultation to a live, high-converting Google-ranked website and mobile app in 5 to 7 days.';
        pageUrl = 'https://web-devs.in/#process';
        break;
      case 'contact':
        title = 'Contact Web Developers & Mobile App Engineers | WEB-DEVS Warangal';
        description = 'Get in touch with senior web developers and mobile app architects in Warangal, Telangana. Free instant consultation via WhatsApp (81068 73903) or Phone (83672 53903).';
        pageUrl = 'https://web-devs.in/#contact';
        break;
      default:
        break;
    }

    // 1. Update Document Title
    document.title = title;

    // Helper to set meta tags
    const setMetaTag = (selector: string, attrName: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentVal);
    };

    // 2. Standard Meta Tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag('meta[name="author"]', 'name', 'author', 'WEB-DEVS Digital Agency');
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 3. OpenGraph Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', pageUrl);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'WEB-DEVS Agency');
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');

    // 4. Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', pageUrl);

    // 6. Inject JSON-LD Schema Scripts
    const schemaId = 'web-devs-jsonld-schema';
    let scriptTag = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = schemaId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const schemas = [
      GENERATED_SCHEMAS.localBusinessSchema,
      GENERATED_SCHEMAS.organizationSchema,
      GENERATED_SCHEMAS.websiteSchema,
      GENERATED_SCHEMAS.breadcrumbSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Web Development & Mobile App Development',
        serviceType: 'Software Development & Web Design',
        provider: {
          '@type': 'LocalBusiness',
          name: AGENCY_INFO.name,
          telephone: AGENCY_INFO.phoneClean,
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Warangal' },
          { '@type': 'AdministrativeArea', name: 'Telangana' },
          { '@type': 'AdministrativeArea', name: 'Hyderabad' },
          { '@type': 'Country', name: 'India' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Web & Mobile Engineering Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Custom Website Design & Business Web Development',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Mobile App Development (Android & iOS)',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Web Application Modernization & Speed Optimization',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AI Voice Operator & Business Automation',
              },
            },
          ],
        },
      },
    ];

    scriptTag.text = JSON.stringify(schemas, null, 2);

  }, [activeTab]);

  return null;
};
