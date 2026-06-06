import { SITE_URL, type PageSeo } from '@/lib/seo';

type PageMetaProps = {
  seo: PageSeo;
  noIndex?: boolean;
};

export default function PageMeta({ seo, noIndex }: PageMetaProps) {
  const canonical = `${SITE_URL}${seo.path === '/' ? '' : seo.path}`;
  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
    </>
  );
}
