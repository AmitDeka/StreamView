"use client";

import { useState, useEffect, useRef } from "react";
import { useMultiView } from "./multiview-context";
import { StreamCard } from "./stream-card";
import { TRENDING_TAGS } from "@/lib/config";
import { Search, Sparkles, Flame, Loader2, Heart, Plus } from "lucide-react";
import { SearchTipBanner } from "@/components/common/search-tip-banner";
import {
  getKnownYatraParam,
  saveYatraChannel,
  getCachedStreamList,
  setCachedStreamList,
} from "@/lib/discovery/client-storage";
import { extractYouTubeVideoId } from "@/lib/youtube/resolve";

function isYouTubeInput(str) {
  if (!str) return false;
  const s = String(str).trim();
  return (
    s.includes("youtube.com") ||
    s.includes("youtu.be") ||
    Boolean(extractYouTubeVideoId(s))
  );
}

export function EmptyState() {
  const { addStream } = useMultiView();
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const [streams, setStreams] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [limit, setLimit] = useState(20);
  const [ytStream, setYtStream] = useState(null);
  const [isYtResolving, setIsYtResolving] = useState(false);
  const [ytError, setYtError] = useState("");

  const term = (query || activeTag || "").trim();
  const prevTermRef = useRef(term);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const initialQ = (params.get("q") || "").trim();
    if (!initialQ) return;
    const matchedTag = TRENDING_TAGS.find(
      (tag) => tag.toLowerCase() === initialQ.toLowerCase()
    );
    if (matchedTag) {
      setActiveTag(matchedTag);
      setQuery("");
    } else {
      setQuery(initialQ);
      setActiveTag("");
    }
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!isYouTubeInput(trimmed)) {
      setYtStream(null);
      setIsYtResolving(false);
      setYtError("");
      return;
    }

    let isMounted = true;
    setIsYtResolving(true);
    setYtError("");

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/youtube/resolve?url=${encodeURIComponent(trimmed)}`);
        const json = await res.json();
        if (isMounted) {
          if (json.success && json.data) {
            setYtStream(json.data);
            setYtError("");
          } else {
            setYtStream(null);
            setYtError(json.error || "Could not resolve YouTube stream from this link");
          }
        }
      } catch (err) {
        if (isMounted) {
          setYtStream(null);
          setYtError("Failed to resolve YouTube stream");
        }
      } finally {
        if (isMounted) {
          setIsYtResolving(false);
        }
      }
    }, 280);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    let isMounted = true;
    const isNewSearch = prevTermRef.current !== term;
    if (isNewSearch) {
      prevTermRef.current = term;
      if (limit !== 20) {
        setLimit(20);
      }
    }

    if (term && isYouTubeInput(term)) {
      setIsLoading(false);
      setIsLoadingMore(false);
      return;
    }

    const currentLimit = isNewSearch ? 20 : limit;
    const cacheKey = `empty:${term}:${currentLimit}`;
    const cachedStreams = getCachedStreamList(cacheKey);

    if (cachedStreams && cachedStreams.length > 0) {
      setStreams(cachedStreams);
      setHasMore(cachedStreams.length >= currentLimit);
      setIsLoading(false);
      setIsLoadingMore(false);
    } else if (currentLimit === 20) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    const known = getKnownYatraParam();
    const baseUrl = term
      ? `/api/kick/search?q=${encodeURIComponent(term)}&limit=${currentLimit}`
      : `/api/kick/search?q=&limit=${currentLimit}`;
    const url = known ? `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}known=${encodeURIComponent(known)}` : baseUrl;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const json = await res.json();
          if (isMounted) {
            const list = json.data || [];
            setStreams(list);
            setHasMore(list.length >= currentLimit);
            setCachedStreamList(cacheKey, list);

            for (const s of list) {
              const t = (s.title || "").toLowerCase();
              const tags = (s.tags || []).map((x) => String(x).toLowerCase());
              if (t.includes("yatra") || tags.some((x) => x.includes("yatra"))) {
                saveYatraChannel(s.channelName);
              }
            }
          }
        }
      } catch (e) {
        console.warn("Failed to load live streams", e);
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    }, term && currentLimit === 20 ? 250 : 0);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [term, limit]);

  return (
    <div className="w-full max-w-6xl mx-auto py-4 sm:py-10 px-2 sm:px-4 flex flex-col items-center text-center">
      {/* Dedication Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/40 text-[11px] sm:text-xs font-bold text-brand-gold mb-4 sm:mb-6 shadow-glow-sm">
        <Heart className="w-3.5 h-3.5 fill-brand-gold text-brand-gold animate-pulse" />
        <span>Dedicated to the Yatra RP Community</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-2xl xs:text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary mb-2 sm:mb-4">
        Build Your <span className="text-gradient">Multi View</span>
      </h1>
      <p className="text-xs sm:text-base text-text-secondary max-w-xl mb-5 sm:mb-8 leading-relaxed px-2">
        This platform is dedicated to the <span className="text-brand-gold font-semibold">Yatra RP community</span>. Browse currently live Yatra Roleplay and Kick streams below, or search by streamer username, category, or #hashtag to start your Multi View.
      </p>

      {/* Search Input Box */}
      <div className="w-full max-w-2xl relative mb-3 sm:mb-4">
        <Search className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (activeTag) setActiveTag("");
            setLimit(20);
          }}
          placeholder="Search by username, category, #hashtag, or paste YouTube URL..."
          className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-surface-card border border-border/90 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/40 text-text-primary text-xs sm:text-base placeholder:text-text-muted shadow-2xl transition-all"
        />
      </div>

      {/* YouTube Paste Support Notice */}
      <div className="w-full max-w-2xl flex items-center justify-between px-3.5 py-2 rounded-xl bg-surface-card border border-border/70 text-[11px] text-text-muted mb-3 sm:mb-4 shadow-sm">
        <span className="flex items-center gap-2 text-text-secondary font-medium truncate">
          <span className="w-2 h-2 rounded-full bg-[#FF0000] shrink-0" />
          <span className="truncate">Supports YouTube Live streams & videos — paste any link above</span>
        </span>
        <span className="text-text-muted text-[10px] shrink-0 hidden xs:inline ml-2">watch, youtu.be, /live</span>
      </div>

      {/* YouTube Resolving State */}
      {isYtResolving && (
        <div className="w-full max-w-2xl mx-auto p-4 rounded-2xl bg-surface-card border border-red-500/40 flex items-center justify-center gap-3 mb-4 shadow-lg">
          <Loader2 className="w-5 h-5 text-[#FF0000] animate-spin" />
          <span className="text-xs sm:text-sm text-text-primary font-medium">
            Resolving YouTube stream details...
          </span>
        </div>
      )}

      {/* YouTube Stream Detected Card */}
      {ytStream && (
        <div className="w-full max-w-2xl mx-auto p-3.5 sm:p-4 rounded-2xl bg-surface-card border-2 border-red-500/60 shadow-xl flex flex-col sm:flex-row items-center gap-4 mb-5 text-left">
          <div className="relative aspect-video w-full sm:w-48 rounded-xl overflow-hidden bg-black shrink-0">
            <img
              src={ytStream.thumbnailUrl}
              alt={ytStream.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#C81E2B] text-white font-extrabold text-[10px] tracking-wider uppercase shadow-md">
              YouTube
            </div>
          </div>
          <div className="flex-1 min-w-0 w-full space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-text-primary truncate">
                {ytStream.channelName}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-red/15 text-brand-red font-semibold border border-brand-red/40 shrink-0">
                Ready to Watch
              </span>
            </div>
            <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed" title={ytStream.title}>
              {ytStream.title}
            </p>
            <div className="pt-1.5">
              <button
                type="button"
                onClick={() => {
                  addStream(ytStream);
                  setQuery("");
                  setYtStream(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C81E2B] hover:bg-[#A61722] text-white text-xs font-bold transition-all shadow-md hover:scale-[1.02] cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Add YouTube Stream to Multi View</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Resolve Error */}
      {ytError && isYouTubeInput(query) && (
        <div className="w-full max-w-2xl mx-auto p-3 rounded-xl bg-surface-card border border-brand-red/50 text-xs text-brand-red mb-4 text-left">
          {ytError}
        </div>
      )}

      {/* Discovery Tip Banner */}
      <SearchTipBanner
        className="w-full max-w-2xl mb-4 sm:mb-5"
        onExampleClick={(name) => {
          setQuery(name);
          if (activeTag) setActiveTag("");
          setLimit(20);
        }}
      />

      {/* Trending Tags (Quick Filters) */}
      <div className="w-full max-w-2xl flex items-center justify-start sm:justify-center overflow-x-auto pb-1.5 sm:pb-0 scrollbar-thin touch-pan-x sm:flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-10">
        <span className="text-[10px] sm:text-xs font-bold text-text-muted uppercase flex items-center gap-1 sm:gap-1.5 mr-1 shrink-0">
          <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-orange" />
          Trending:
        </span>
        {TRENDING_TAGS.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => {
                if (isActive) {
                  setActiveTag("");
                } else {
                  setActiveTag(tag);
                  setQuery("");
                }
                setLimit(20);
              }}
              className={`text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full font-medium transition-all cursor-pointer shrink-0 ${
                isActive
                  ? "bg-brand-orange text-brand-contrast shadow-glow-sm font-semibold"
                  : "bg-surface-elevated text-text-secondary hover:text-text-primary border border-border/70 hover:border-brand-gold/50"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Stream Results (Live Kick Streams by Default) */}
      <div className="w-full text-left mt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 border-b border-border/50 pb-2 gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-live animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-text-muted truncate">
              {term ? `Matching Streams for "${term}" (${streams.length})` : `Currently Live on Kick (${streams.length})`}
            </span>
          </div>
          <span className="text-[11px] sm:text-xs text-text-muted">
            Click &quot;+ Add&quot; to add to Multi View
          </span>
        </div>

        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center text-text-muted gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-brand-gold" />
            <span className="text-sm font-medium">
              {term ? `Searching Kick for "${term}"...` : "Loading currently live Kick streams..."}
            </span>
          </div>
        ) : streams.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {streams.map((stream) => (
                <StreamCard
                  key={stream.id || stream.channelName}
                  stream={stream}
                  isSelected={false}
                  onSelect={(st) => addStream(st)}
                />
              ))}
            </div>

            {/* Load More Streams Button */}
            <div className="mt-8 flex flex-col items-center justify-center gap-2">
              {hasMore ? (
                <button
                  type="button"
                  onClick={() => setLimit((prev) => prev + 20)}
                  disabled={isLoadingMore}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-surface-card hover:bg-surface-hover border border-border/80 hover:border-brand-gold/50 text-text-primary text-xs sm:text-sm font-semibold transition-all shadow-md hover:shadow-glow-sm disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
                      <span>Loading more streams...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-brand-gold group-hover:rotate-12 transition-transform" />
                      <span>Load More Streams (+20)</span>
                    </>
                  )}
                </button>
              ) : (
                <p className="text-xs text-text-muted">
                  All {streams.length} live streams loaded
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="py-16 text-center text-text-muted">
            <p className="text-sm font-semibold text-text-primary mb-1">
              {term ? `No live streams found for "${term}"` : "No live Kick streams currently available"}
            </p>
            <p className="text-xs text-text-muted max-w-md mx-auto">
              Try searching by exact channel name, game category (GTA V, Just Chatting), or community hashtag (#yatraroleplay).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
