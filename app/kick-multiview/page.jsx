import Link from "next/link";
import {
  LayoutGrid,
  Volume2,
  ArrowRight,
  MonitorPlay,
  Layers,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { APP_NAME, APP_URL } from "@/lib/config";

export const metadata = {
  title: "Kick Multiview — Watch Multiple Kick Streams at Once",
  description:
    "Free Kick multiview player to watch up to 6 live Kick streams in one tab. Switch audio in 1 click, use Stage View or Equal Grid, and mix YouTube broadcasts.",
  keywords: [
    "kick multiview",
    "multi kick stream",
    "multiview kick",
    "kick multi view",
    "multi view kick",
    "watch multiple kick streams",
    "multistream kick",
    "kick multistream viewer",
    "watch kick and youtube together",
  ],
  alternates: {
    canonical: `${APP_URL}/kick-multiview`,
  },
  openGraph: {
    title: "Kick Multiview — Watch Multiple Kick Streams at Once | StreamView",
    description:
      "Watch up to 6 Kick live streams simultaneously in one browser window with zero login, 1-click Solo Audio, and Stage View.",
    url: `${APP_URL}/kick-multiview`,
    siteName: APP_NAME,
    type: "website",
  },
};

const QUICK_CATEGORIES = [
  { label: "GTA V RP Streams", query: "GTA V" },
  { label: "Just Chatting", query: "Just Chatting" },
  { label: "Valorant", query: "Valorant" },
  { label: "Counter-Strike 2", query: "Counter-Strike 2" },
  { label: "Call of Duty", query: "Call of Duty" },
  { label: "Yatra Roleplay (#yatraroleplay)", query: "#yatraroleplay" },
];

const FAQS = [
  {
    q: "How many Kick streams can I watch at the same time?",
    a: "StreamView lets you watch up to 6 live streams simultaneously in a single browser tab—supporting pure Kick lineups or mixed Kick + YouTube streams.",
  },
  {
    q: "Is Kick Multiview on StreamView free without creating an account?",
    a: "Yes. StreamView is completely free and requires zero sign-up or login. Your active grid and layout are saved locally in your browser.",
  },
  {
    q: "How do I avoid hearing overlapping audio from multiple Kick streams?",
    a: "Click the Solo Audio speaker button on any stream tile to unmute that single stream while automatically muting every other stream in your grid.",
  },
  {
    q: "Does StreamView use official Kick embed players?",
    a: "Yes. Every tile embeds the official Kick player iframe (player.kick.com) directly with no restreaming or video tampering, preserving creator viewership.",
  },
];

export default function KickMultiviewPage() {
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
          <MonitorPlay className="w-3.5 h-3.5 text-brand-gold" />
          <span>Multi Kick Stream Viewer · Up to 6 Official Embeds</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-text-primary mb-4 sm:mb-6 leading-tight">
          Kick Multiview — Watch{" "}
          <span className="text-gradient">Multiple Kick Streams</span> Together
        </h1>

        <p className="text-sm sm:text-lg text-text-secondary leading-relaxed mb-8">
          Open up to 6 Kick live streams in one distraction-free Multi View workspace. Swap between{" "}
          <strong className="text-text-primary font-semibold">Stage View</strong> and{" "}
          <strong className="text-text-primary font-semibold">Equal Grid</strong>, isolate audio in 1 click, and combine YouTube live streams alongside Kick with zero account required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/multi-view"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-brand-gradient text-white shadow-glow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Launch Kick Multiview</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/yatra-rp"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-surface-elevated text-text-primary border border-border/80 hover:border-brand-gold/50 hover:bg-surface-hover transition-colors"
          >
            <span>Browse Yatra RP Multi-POV</span>
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-14">
        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-gold mb-4">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            Stage View &amp; Equal Grid
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Keep one main Kick broadcast large on Stage while monitoring up to 5 POVs on the side, or tile streams evenly in 1x2, 2x2, or 3x2 grids.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-orange mb-4">
            <Volume2 className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            1-Click Solo Audio Control
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Never juggle browser tabs to mute overlapping voices. Click Solo Audio on any Kick or YouTube tile to instantly focus sound on that creator.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-border/80 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-brand-pink mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary mb-2">
            Shareable Multi-Stream Links
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Copy a single URL containing your exact Kick channels and YouTube broadcasts so friends or Discord communities can load the exact same view.
          </p>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border/80 mb-14">
        <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
          Jump Directly Into Popular Kick Categories
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary mb-5">
          Pick a category or community tag below to open Multi View pre-filtered with live streams.
        </p>
        <div className="flex flex-wrap gap-2.5">
          {QUICK_CATEGORIES.map((item) => (
            <Link
              key={item.query}
              href={`/multi-view?q=${encodeURIComponent(item.query)}`}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-surface-elevated text-text-primary border border-border hover:border-brand-gold/60 hover:text-brand-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border/80 mb-14">
        <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-4">
          How to Watch Multiple Kick Streams in 3 Steps
        </h2>
        <ol className="space-y-3 text-xs sm:text-sm text-text-secondary">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>
              Open the <Link href="/multi-view" className="text-brand-gold hover:underline font-semibold">Multi View Workspace</Link> and search any Kick streamer username, category, or paste a YouTube live URL.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>
              Click <strong className="text-text-primary">+ Add</strong> on up to 6 live streams to assemble your grid, or use the discovery drawer to find related streamers automatically.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>
              Use <strong className="text-text-primary">Stage View</strong>, <strong className="text-text-primary">Promote to Stage</strong>, and <strong className="text-text-primary">Solo Audio</strong> to follow every angle cleanly.
            </span>
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg sm:text-2xl font-bold text-text-primary">
          Kick Multiview Frequently Asked Questions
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
