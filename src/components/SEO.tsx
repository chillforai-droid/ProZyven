import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
}

export default function SEO({
  title = "Zyven – Smart AI Tools for Everyday Tasks",
  description = "Create, write, reply, and generate anything instantly with Zyven's AI-powered tools.",
  canonical = "https://zyven.ai",
  ogType = "website",
  ogImage = "https://picsum.photos/seed/zyven/1200/630",
}: SEOProps) {
  const fullTitle = title.includes("Zyven") ? title : `${title} | Zyven`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
