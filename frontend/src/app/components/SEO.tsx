import Head from 'next/head';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = "نیما شاپ - فروشگاه آنلاین لوازم التحریر",
  description = "فروشگاه آنلاین نیما شاپ با بهترین قیمت و کیفیت لوازم التحریر، خودکار، دفتر، کیف مدرسه و لوازم هنری",
  keywords = "لوازم التحریر, خودکار, دفتر, کیف مدرسه, لوازم هنری, نیما شاپ",
  image = "/images/seo-image.jpg",
  url = "https://nimashop.ir"
}: SEOProps) {
  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="Persian" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="نیما شاپ" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Additional SEO Tags */}
      <link rel="canonical" href={url} />
      <meta name="theme-color" content="#6366f1" />
    </Head>
  );
}