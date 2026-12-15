import Link from "next/link";
import {
  Heart,
  LayoutGrid,
  ArrowRight,
  Radio,
  ShieldCheck,
  Users,
} from "lucide-react";
import { APP_NAME, APP_URL } from "@/lib/config";
import yatraStreamers from "@/data/yatra-streamers.json";

export const metadata = {
  title: "Yatra RP Live Streams — Multi-POV Kick & YouTube Viewer",
  description:
    "Watch live Yatra RP (Yatra Roleplay) GTA V streamers on Kick and YouTube side-by-side. Follow police chases, heists & multi-POV storylines in one view.",
  keywords: [
    "yatrarp",
    "yatra rp live",
    "yatra roleplay",
    "yatra gta rp",
    "yatra rp multi view",
    "yatraroleplay kick",
    "hathoda kick",
    "exion kick",
    "gta v rp india",
  ],
  alternates: {
    canonical: `${APP_URL}/yatra-rp`,
  },
  openGraph: {
    title: "Yatra RP Live Streams — Multi-POV Kick & YouTube Viewer | StreamView",
    description:
      "Discover live Yatra Roleplay creators down to single-digit viewers and watch multiple GTA V RP perspectives simultaneously.",
    url: `${APP_URL}/yatra-rp`,
    siteName: APP_NAME,
    type: "website",
  },
};

const FAQS = [
  {
    q: "How do I watch multiple Yatra RP streams at the same time?",
    a: "Click Launch Yatra RP Multi View to see currently live Yatra Roleplay creators, add up to 6 POVs into one grid, and switch audio in 1 click.",
  },
  {
    q: "How does StreamView find small and emerging Yatra RP streamers?",
    a: "StreamView pairs Kick Developer API category and language queries with a curated Yatra RP roster and automated daily discovery, surfacing creators even with 1–5 live viewers.",
  },
  {
    q: "Why don't unrelated GTA RP servers show up in the #yatraroleplay feed?",
    a: "Our filtering engine detects titles and tags from rival RP servers and excludes them unless the creator explicitly tags Yatra Roleplay, keeping the feed authentic.",
  },
  {
    q: "Can I mix YouTube Yatra RP streams with Kick streams?",
    a: "Yes. Paste any YouTube live video URL or @handle into the Multi View search bar to watch YouTube RP streamers alongside Kick creators.",
  },
];

export default function YatraRpPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-16 text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/40 text-[11px] sm:text-xs font-bold text-brand-gold mb-5 shadow-glow-sm">
          <Heart className="w-3.5 h-3.5 fill-brand-gold text-brand-gold animate-pulse" />
          <span>Dedicated to the Yatra Roleplay Community</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-text-primary mb-4 sm:mb-6 leading-tight">
          Yatra RP Live{" "}
          <span className="text-gradient">Multi-POV Streams</span>
        </h1>

        <p className="text-sm sm:text-lg text-text-secondary leading-relaxed mb-8">
          Follow bank heists, police pursuits, gang wars, and courtroom roleplay across{" "}
          <strong className="text-text-primary font-semibold">Yatra Roleplay</strong> from multiple creator perspectives simultaneously. Built for Kick &amp; YouTube GTA V RP viewers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/multi-view?q=%23yatraroleplay"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-brand-gradient text-white shadow-glow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Watch Live Yatra RP Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-surface-elevated text-text-primary border border-border/80 hover:border-brand-gold/50 hover:bg-surface-hover transition-colors"
          >
            <span>How Discovery Works</span>
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-14">
        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-gold mb-4">
            <Radio className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            Multi-POV Storylines
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Watch the criminal crew, pursuing HSPU/PD officers, and civilian bystanders together in Stage View or Equal Grid without opening 6 tabs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-orange mb-4">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            Every Creator Discovered
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Top Yatra RP creators and rising streamers down to 1 viewer are queried directly from the curated community roster on Kick.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-pink mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            Zero Rival Server Clutter
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Smart title and hashtag filtering keeps the #yatraroleplay feed focused strictly on Yatra RP rather than unrelated GTA servers.
          </p>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border/80 mb-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-text-primary">
              Tracked Yatra RP Creators ({yatraStreamers.length})
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary">
              Click any creator below to check their live stream in Multi View and add connected POVs.
            </p>
          </div>
          <Link
            href="/multi-view?q=%23yatraroleplay"
            className="text-xs font-bold text-brand-gold hover:underline shrink-0"
          >
            View All Live Creators →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {yatraStreamers.map((slug) => (
            <Link
              key={slug}
              href={`/multi-view?q=${encodeURIComponent(slug)}`}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surface-elevated text-text-secondary hover:text-brand-gold border border-border/70 hover:border-brand-gold/50 transition-colors"
            >
              {slug}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg sm:text-2xl font-bold text-text-primary">
          Yatra RP Multi View FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="p-5 rounded-2xl bg-surface-card border border-border/80"
            >
              <h3 className="text-sm sm:text-base font-bold text-text-primary mb-2">
                {item.q}
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
