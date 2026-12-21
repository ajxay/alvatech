/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // The DPA is reachable by direct link only -- it is stamped confidential and
  // nothing on the site links to it. A robots.txt Disallow would publish the
  // path in a file anyone can read; this keeps it out of results instead.
  async headers() {
    return [
      {
        source: "/assets/pdfs/alvatech-data-processing-agreement.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
  async redirects() {
    return [
      // The blog moved from /blog to /blogg and most posts were given a new
      // Swedish slug. Each old post URL is named here so it lands on its own
      // new URL rather than on the index.
      { source: "/blog", destination: "/blogg", permanent: true },
      {
        source: "/blog/how-zoho-zia-ai-transforms-business-operations",
        destination: "/blogg/zoho-zia-ai-effektivisera",
        permanent: true,
      },
      {
        source: "/blog/ai-drivet-erp",
        destination: "/blogg/ai-erp-lagerhantering-leveranskedjor",
        permanent: true,
      },
      {
        source: "/blog/ai-sokmotoroptimering",
        destination: "/blogg/citeras-i-chatgpt-google-ai-overviews",
        permanent: true,
      },
      {
        source: "/blog/langsam-shopify-butik-7-tecken",
        destination: "/blogg/shopify-butik-hemsokt-ladda-snabbare",
        permanent: true,
      },
      {
        source: "/blog/shopify-butik-laddar-langsamt",
        destination: "/blogg/varfor-laddar-shopify-butiken-langsamt",
        permanent: true,
      },
      {
        source: "/blog/byta-e-handelsplattform-10-tecken",
        destination: "/blogg/byta-e-handelsplattform-tecken",
        permanent: true,
      },
      {
        source: "/blog/integrate-vipps-swish-shopify-checkout",
        destination: "/blogg/vipps-swish-shopify-kassa",
        permanent: true,
      },
      {
        source: "/blog/klarna-vs-qliro-vs-swish-shopify-conversion",
        destination: "/blogg/klarna-vs-qliro-vs-swish-shopify",
        permanent: true,
      },
      {
        source: "/blog/fran-vendre-till-shopify-plus-migrering",
        destination: "/blogg/vendre-till-shopify-plus-migrering",
        permanent: true,
      },
      {
        source: "/blog/varfor-svenska-foretag-byter-till-shopify",
        destination: "/blogg/svenska-foretag-byter-till-shopify",
        permanent: true,
      },
      {
        source: "/blog/basta-ai-verktygen-for-shopify-butiksagare",
        destination: "/blogg/basta-ai-verktyg-shopify",
        permanent: true,
      },
      {
        source: "/blog/toppfunktioner-salesforce-commerce-cloud-webbutiker",
        destination: "/blogg/salesforce-commerce-cloud-funktioner",
        permanent: true,
      },
      {
        source: "/blog/allt-om-andromeda-meta-annonser",
        destination: "/blogg/andromeda-meta-annonser",
        permanent: true,
      },
      {
        source: "/blog/darfor-behover-ditt-foretag-e-handelswebbplats-2026",
        destination: "/blogg/e-handelswebbplats-2026",
        permanent: true,
      },
      {
        source: "/blog/optimera-webbplats-for-ai-sokmotorer",
        destination: "/blogg/optimera-webbplats-ai-sokmotorer",
        permanent: true,
      },
      {
        source: "/blog/ar-instagram-hashtags-doda-2026",
        destination: "/blogg/instagram-hashtags-2026",
        permanent: true,
      },
      {
        source: "/blog/vad-ar-generative-engine-optimization-geo",
        destination: "/blogg/generative-engine-optimization-geo",
        permanent: true,
      },
      {
        source: "/blog/sa-forandrar-zoho-zia-ai-foretagsverksamheten",
        destination: "/blogg/zoho-zia-ai-effektivisera",
        permanent: true,
      },
      // Posts whose slug did not change, and the legacy /blog/<id> form.
      { source: "/blog/:slug", destination: "/blogg/:slug", permanent: true },
      {
        source: "/blog-details/:slug",
        destination: "/blogg/:slug",
        permanent: true,
      },
      { source: "/page-integrations", destination: "/services", permanent: true },
      {
        source: "/page-development",
        destination: "/services/custom-development-services",
        permanent: true,
      },
      {
        source: "/services/custom-ecommerce-development-services",
        destination: "/services/custom-development-services",
        permanent: true,
      },
      {
        source: "/page-shopify",
        destination: "/services/custom-ecommerce-shopify-development-services",
        permanent: true,
      },
      {
        source: "/services/custom-shopify-development-services",
        destination: "/services/custom-ecommerce-shopify-development-services",
        permanent: true,
      },
      {
        source: "/page-salesforce",
        destination: "/services/Salesforce-consulting-and-implementation",
        permanent: true,
      },
      {
        source: "/page-zoho",
        destination: "/services/zoho-consulting-and-implementation",
        permanent: true,
      },
      {
        source: "/page-erp",
        destination: "/services/crm-and-erp-solutions",
        permanent: true,
      },
      {
        source: "/page-marketing",
        destination: "/services/digital-marketing-services",
        permanent: true,
      },
      { source: "/page-about", destination: "/about-us", permanent: true },
      { source: "/page-contact", destination: "/contact-us", permanent: true },
    ];
  },
};

export default nextConfig;
