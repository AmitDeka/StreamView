import Link from "next/link";
import { ArrowRight, LayoutGrid, Heart } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative pt-10 pb-8 sm:pt-20 sm:pb-16 text-center px-3 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-orange/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/40 text-[11px] sm:text-xs font-bold text-brand-gold mb-6 sm:mb-8 shadow-glow-sm">
          <Heart className="w-3.5 h-3.5 fill-brand-gold text-brand-gold animate-pulse" />
          <span>Free Kick &amp; YouTube Multiview</span>
          <span className="text-brand-gold/40 hidden xs:inline">•</span>
          <span className="text-text-secondary font-normal hidden xs:inline">Yatra RP Friendly</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight text-text-primary mb-4 sm:mb-6 leading-[1.15]">
          Kick Multiview &amp; <br className="hidden sm:inline" />
          <span className="text-gradient">Multi Stream Player</span>
        </h1>

        <p className="text-sm sm:text-lg text-text-secondary max-w-2xl mb-8 sm:mb-10 leading-relaxed px-2">
          Watch up to <strong className="text-text-primary font-semibold">6 Kick live streams and YouTube broadcasts</strong> together in one tab with zero login. Switch audio in 1 click, swap into Stage View, and discover live creators across gaming, esports, and the <Link href="/yatra-rp" className="text-brand-gold font-semibold hover:underline">Yatra RP community</Link>.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <Link
            href="/multi-view"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-bold bg-brand-gradient text-white shadow-glow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Start Multi View</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/kick-multiview"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-semibold bg-surface-elevated text-text-primary border border-border/80 hover:border-brand-gold/50 hover:bg-surface-hover transition-colors"
          >
            <span>Kick Multiview Guide</span>
          </Link>

          <Link
            href="/yatra-rp"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-semibold bg-surface-card text-brand-gold border border-brand-gold/30 hover:border-brand-gold/70 hover:bg-surface-hover transition-colors"
          >
            <span>Yatra RP Streams</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
