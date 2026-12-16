/**
 * Central company configuration. Everything editable from one place.
 * VITE_* env vars (see .env.example) override the literals at build time.
 */

const env = (key: string): string | undefined => {
  const v = import.meta.env[key] as string | undefined
  return v && v.trim() !== '' ? v : undefined
}

export const companyConfig = {
  company: {
    name: env('VITE_APP_NAME') ?? 'Utkarsh Soft Solutions',
    shortName: 'UTKARSH',
    tagline: 'ERP, web and mobile software',
    description:
      'ERP systems, custom software, web and mobile applications for manufacturers, retailers and service businesses.',
    url: env('VITE_APP_URL') ?? 'https://utkarshsoftsolutions.vercel.app', // change when a custom domain is bought
    email: 'utkarshsoftsolutions@gmail.com',
    founderEmail: 'subhashyadav98146@gmail.com',
    phone: '+91 62838 44258',
    location: 'Remote · Serving Clients Across India & Worldwide',
  },

  businessHours: {
    weekdays: 'Mon–Fri 09:00–17:00 IST',
    saturday: 'Sat 10:00–16:00 IST',
    responseTime: 'Within 24 business hours',
  },

  seo: {
    defaultTitle: 'Utkarsh Soft Solutions | ERP, Web and Mobile Software',
    defaultDescription:
      'ERP systems, custom software, and web and mobile applications for manufacturers, retailers and service businesses in India.',
  },

  social: {
    /* Public company page. The admin URL (…/company/142877725/admin/dashboard/)
       only resolves for page administrators, so it must not be linked here. */
    linkedin: env('VITE_LINKEDIN') ?? 'https://www.linkedin.com/company/142877725/',
    founderLinkedin:
      env('VITE_FOUNDER_LINKEDIN') ?? 'https://www.linkedin.com/in/subhash-yadav-backdev',
    instagram: env('VITE_INSTAGRAM') ?? 'https://www.instagram.com/utkarshsoftsolutions',
    facebook:
      env('VITE_FACEBOOK') ?? 'https://www.facebook.com/profile.php?id=61591703135505',
    github: env('VITE_GITHUB') ?? 'https://github.com/Acrto3Hil3/website-utkarshsoftsolutions',
    whatsapp: env('VITE_WHATSAPP') ?? 'https://wa.me/916283844258',
    email: 'mailto:utkarshsoftsolutions@gmail.com',
    phone: 'tel:+916283844258',
  },

  /* `count` is shown as a superscript beside the link. It tells you how much
     is behind each item before you click, which reads as engineered rather
     than marketed. Keep these in step with src/config/content.ts. */
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services', count: 8 },
    { label: 'Work', href: '#projects', count: 6 },
    { label: 'Pricing', href: '#engagements', count: 3 },
    { label: 'Process', href: '#process', count: 6 },
    { label: 'FAQ', href: '#faq', count: 7 },
    { label: 'Contact', href: '#contact' },
  ],
} as const

export type CompanyConfig = typeof companyConfig
