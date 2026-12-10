import React from 'react';
import { Helmet } from 'react-helmet';
import { absoluteUrl, LOGO_URL, SITE_ORIGIN } from '@/lib/seo';
import { SITE } from '@/lib/siteData';

// Social + canonical tags. Each page still needs its own <Helmet> with a
// literal <title> and <meta name="description"> for llms.txt generation.
const Seo = ({
  title,
  description,
  image,
  url,
  siteName = SITE.name,
  type = 'website',
  noindex = false,
}) => {
  const canonical = url
    ? url.startsWith('http')
      ? url
      : absoluteUrl(url)
    : typeof window !== 'undefined'
      ? `${SITE_ORIGIN}${window.location.pathname}`
      : SITE_ORIGIN;
  const ogImage = image || LOGO_URL;

  return (
    <Helmet>
      <link rel="canonical" href={canonical} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <meta name="robots" content="index, follow" />}
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      {siteName && <meta property="og:site_name" content={siteName} />}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta property="og:locale" content="en_US" />
      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      <meta name="twitter:image:alt" content={title || siteName} />
    </Helmet>
  );
};

export default Seo;
export { Seo };
