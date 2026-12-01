import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  path?: string;
}

const SITE_ORIGIN = 'https://www.fabriciomagioli.com.br';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export default function SEO({ title, description, image, url, path }: SEOProps) {
  const siteTitle = title.includes('Fabrício Magioli')
    ? title
    : `${title} | Fabrício Magioli`;

  const resolvedPath =
    path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const normalizedPath = resolvedPath === '/' ? '/' : resolvedPath.replace(/\/+$/, '');
  const canonicalUrl = url || `${SITE_ORIGIN}${normalizedPath}`;
  const ogImage = image || DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content="Fabrício Magioli Imóveis" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      {ogImage === DEFAULT_OG_IMAGE && (
        <>
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="Fabrício Magioli — Assessoria Imobiliária no Rio de Janeiro"
          />
        </>
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
