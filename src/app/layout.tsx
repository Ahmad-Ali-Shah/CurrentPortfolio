import type { Metadata } from 'next';
import './globals.css';
import { VisitorProvider } from '@/contexts/VisitorContext';
import CustomCursor from '@/components/CustomCursor';

const SITE_URL = 'https://current-portfolio-seven-sigma.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Ahmad Ali Shah — Systems, AI & Full-Stack Engineer | FAST-NUCES Islamabad',
  description:
    'Ahmad Ali Shah is a Computer Science undergraduate at FAST-NUCES Islamabad and Vice Head of Web Development at GDGoC. Builder of TODO-SE, NetShield, PaperTrail-VCS, and modern full-stack web applications.',
  keywords: [
    'Ahmad Ali Shah',
    'Ahmad Ali Shah FAST NUCES',
    'Ahmad Ali Shah GitHub',
    'Ahmad Ali Shah Islamabad',
    'FAST-NUCES Islamabad',
    'GDGoC FAST Islamabad',
    'Systems Engineer',
    'Multi-Agent AI',
    'Full-Stack Developer',
    'TODO-SE',
    'NetShield LAN Sentinel',
    'PaperTrail-VCS',
    'C++17',
    'Python',
    'TypeScript',
    'Next.js',
    'React',
  ],
  authors: [{ name: 'Ahmad Ali Shah', url: 'https://github.com/Ahmad-Ali-Shah' }],
  creator: 'Ahmad Ali Shah',
  publisher: 'Ahmad Ali Shah',
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Ahmad Ali Shah — Systems, AI & Full-Stack Engineer',
    description:
      'Computer Science at FAST-NUCES Islamabad · Vice Head of Web Dev at GDGoC · Builder of TODO-SE, NetShield, PaperTrail-VCS, and interactive 3D web experiences.',
    url: SITE_URL,
    siteName: 'Ahmad Ali Shah',
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Ali Shah — Systems, AI & Full-Stack Engineer',
    description:
      'CS @ FAST-NUCES Islamabad · GDGoC Vice Head of Web Dev · TODO-SE, NetShield, PaperTrail-VCS.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Ahmad Ali Shah',
      alternateName: ['Ahmad-Ali-Shah', 'Ahmad Ali'],
      url: SITE_URL,
      email: 'mailto:codesahmad46@gmail.com',
      jobTitle: 'Computer Science Student & Full-Stack Software Engineer',
      description:
        'Computer Science undergraduate at FAST-NUCES Islamabad, Vice Head of Web Development at Google Developer Groups on Campus (GDGoC) FAST Islamabad, and Full-Stack Engineer at Devllon Agency.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Islamabad',
        addressCountry: 'PK',
      },
      affiliation: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'FAST-NUCES (National University of Computer and Emerging Sciences)',
          address: 'Islamabad, Pakistan',
        },
        {
          '@type': 'Organization',
          name: 'Google Developer Groups on Campus (GDGoC) FAST Islamabad',
        },
        {
          '@type': 'Organization',
          name: 'Devllon Agency',
        },
      ],
      knowsAbout: [
        'Systems Engineering',
        'C++17',
        'Multi-Agent AI',
        'LLM Routing',
        'Machine Learning',
        'Full-Stack Web Development',
        'TypeScript',
        'React',
        'Next.js',
        'Python',
        'Java',
        'Linux',
        'PostgreSQL',
        'SQLite',
      ],
      sameAs: [
        'https://github.com/Ahmad-Ali-Shah',
        'https://linkedin.com/in/ahmad-ali-fastianstarhash',
        'https://www.instagram.com/nalaik_shaksiat',
        'https://github.com/Ahmad-Ali-Shah/TODO-SE',
        'https://github.com/Ahmad-Ali-Shah/SDA-Project-backlog',
        'https://github.com/Ahmad-Ali-Shah/PaperTrail-VCS',
        'https://github.com/Ahmad-Ali-Shah/Linear-Algebra-AI-Analytics',
        'https://coil-head-phones3d.vercel.app',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Ahmad Ali Shah',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <VisitorProvider>
          <CustomCursor />
          {children}
        </VisitorProvider>
      </body>
    </html>
  );
}
