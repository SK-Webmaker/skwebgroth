export type CaseStudy = {
  id: string;
  client: string;
  location: string;
  headline: string;
  narrative: string;
  stats: string[];
  imageLabel: string;
  imageGradient: string;
  liveUrl?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "hair-by-sha",
    client: "Hair by Sha",
    location: "Camberwell, VIC",
    headline: "A hair salon's first real website — and the systems behind it",
    narrative:
      "Built from the ground up for Hair by Sha, a Camberwell hair salon. This went well beyond a static site: a promotional SMS/phone capture popup wired to Supabase for storage and Resend for instant email notifications, with consent handling compliant with Australia's Spam Act. Then the wider digital cleanup — fixing an incorrect Fresha location tag, processing and upscaling gallery photos, and resolving a full SEMrush SEO audit: broken pages, page titles, sitemap, robots.txt, unminified assets.",
    stats: [
      "Lead capture system",
      "Spam Act–compliant",
      "Full SEO audit resolved",
      "Fresha + booking integration",
    ],
    imageLabel: "[Hair by Sha homepage screenshot]",
    imageGradient: "from-accent-dim via-panel to-ink",
    liveUrl: "https://hairbyshacamberwell.com",
  },
  {
    id: "mobile-service-build",
    client: "Mobile service business",
    location: "Melbourne's south-east",
    headline: "Premium positioning for a business that shows up in person",
    narrative:
      "For trades and mobile service businesses, the site has to sell trust before the first phone call. This build style leads with a dark premium hero, before/after galleries that do the talking, a clear service area, and a quote form fast enough to fill out from a ute. It's the layout I build for on-location businesses — swap the trade, keep the conversion path.",
    stats: [
      "Same-day quote turnaround",
      "Mobile-first build",
      "Service-area targeted SEO",
    ],
    imageLabel: "[Case study 2 hero image]",
    imageGradient: "from-emerald-950 via-panel to-ink",
  },
];
