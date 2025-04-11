
import React from 'react';
import { Helmet } from 'react-helmet';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonical?: string;
}

const SEO: React.FC<SEOProps> = ({
  title = 'DNR Polytechnic | Leading Technical Education Institute',
  description = 'DNR Polytechnic offers high-quality technical education with state-of-the-art facilities, industry connections, and experienced faculty. Join us for a successful career in engineering and technology.',
  keywords = [
    'polytechnic college',
    'engineering education',
    'technical institute',
    'diploma courses',
    'computer science',
    'electrical engineering',
    'mechanical engineering',
    'campus tour',
    'college admissions',
    'technical education',
    'career in engineering',
    'DNR Polytechnic',
    'best polytechnic college',
    'placement opportunities',
    'industry training',
    'engineering diploma',
    'student facilities',
    'hostel accommodation',
    'engineering labs',
    'technical workshops'
  ],
  ogImage = '/og-image.png',
  ogType = 'website',
  canonical,
}) => {
  const siteUrl = window.location.origin;
  const fullCanonicalUrl = canonical ? `${siteUrl}${canonical}` : window.location.href;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${ogImage}`} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Mobile Specific */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="DNR Polytechnic" />
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
};

export default SEO;
