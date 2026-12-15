import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n";
import { fontVariables } from "@/lib/fonts";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    ...(await pageMetadata({ locale, path: "/", title: t.meta.title, description: t.meta.description, imageTitle: t.meta.title })),
    // After the spread: pages that set a plain title (e.g. login) get "| AppAmora" added.
    title: { default: t.meta.title, template: "%s | AppAmora" },
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const business = await businessSchema(locale, t.meta.description);

  return (
    <html lang={locale} className={fontVariables}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(business)} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
