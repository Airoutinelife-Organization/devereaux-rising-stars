import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { KassandraChat } from "../components/KassandraChat";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-4">An illusion misdirected</p>
        <h1 className="text-7xl font-display text-gold-gradient">404</h1>
        <p className="mt-4 text-muted-foreground">The page vanished. Even the magician is impressed.</p>
        <Link to="/" className="mt-6 inline-block border-hairline px-6 py-3 eyebrow hover:bg-gold hover:text-ink transition-colors">Return to the stage</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">Something slipped behind the curtain.</h1>
        <p className="mt-2 text-muted-foreground text-sm">Try again, or return home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="bg-gold-foil px-5 py-2.5 eyebrow">Try again</button>
          <a href="/" className="border-hairline px-5 py-2.5 eyebrow">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Devereaux Enigma — Las Vegas Mentalist & Private Magician" },
      { name: "description", content: "Devereaux — internationally booked Las Vegas mentalist and close-up magician for private estates, galas, corporate events and luxury hospitality worldwide." },
      { name: "author", content: "The Devereaux Enigma" },
      { name: "keywords", content: "Las Vegas magician, private magician Las Vegas, mentalist, close-up magic, corporate magician, luxury entertainment, Devereaux, magician for hire, international magician, magico Las Vegas, magicien Las Vegas, Zauberer Las Vegas" },
      { property: "og:site_name", content: "The Devereaux Enigma" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "The Devereaux Enigma — Las Vegas Mentalist & Private Magician" },
      { property: "og:description", content: "Devereaux — internationally booked Las Vegas mentalist and close-up magician for private estates, galas, corporate events and luxury hospitality worldwide." },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "es_ES" },
      { property: "og:locale:alternate", content: "fr_FR" },
      { property: "og:locale:alternate", content: "de_DE" },
      { property: "og:locale:alternate", content: "pt_BR" },
      { property: "og:locale:alternate", content: "zh_CN" },
      { property: "og:locale:alternate", content: "ja_JP" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "US-NV" },
      { name: "geo.placename", content: "Las Vegas" },
      { name: "twitter:title", content: "The Devereaux Enigma — Las Vegas Mentalist & Private Magician" },
      { name: "twitter:description", content: "Devereaux — internationally booked Las Vegas mentalist and close-up magician for private estates, galas, corporate events and luxury hospitality worldwide." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/ehrE1qVAbtYRuNaGC6oGDKWV51m2/social-images/social-1780856387938-DEVEREAUX_(1).webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/ehrE1qVAbtYRuNaGC6oGDKWV51m2/social-images/social-1780856387938-DEVEREAUX_(1).webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Devereaux",
        alternateName: "The Devereaux Enigma",
        jobTitle: "Mentalist & Magician",
        description: "Internationally booked Las Vegas mentalist and close-up magician for private and corporate events.",
        address: { "@type": "PostalAddress", addressLocality: "Las Vegas", addressRegion: "NV", addressCountry: "US" },
        areaServed: { "@type": "Place", name: "Worldwide" },
        knowsLanguage: ["English", "Spanish", "French"],
      }),
    }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1"><Outlet /></main>
        <SiteFooter />
        <KassandraChat />
        <Toaster theme="dark" position="bottom-center" />
      </div>
    </QueryClientProvider>
  );
}
