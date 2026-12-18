export const siteConfig = {
  name: "AppAmora",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://appamora.com",
  // Contact details, social links, prices and company details are edited at
  // /admin/settings (getSiteInfo in src/lib/settings).
  // The website builder (sign-up, dashboard) ships in phase 2. Until then the
  // "Start free trial" buttons lead to the contact form's builder waitlist.
  builderLive: false,
  /** Author of the blog posts and founder, used in structured data. */
  founder: "Krenar Lipo",
  /** Postal address for structured data. Keep in step with the company address at /admin/settings. */
  address: {
    streetAddress: "Rruga Ali Visha, Nd. 69, Hyrja 23, Ap. 23",
    postalCode: "1010",
    addressLocality: "Tirana",
    addressCountry: "AL",
  },
} as const;

/** Where "Start free trial" buttons point while the builder is not live. */
export const trialPath = "/contact?interest=WEBSITE_BUILDER";
