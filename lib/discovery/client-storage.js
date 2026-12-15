"use client";

const STORAGE_KEY = "streamview_discovered_yatra_creators";
const STREAM_CACHE_PREFIX = "streamview_stream_cache_v1:";
const DEFAULT_CACHE_TTL_MS = 60 * 1000;

export function getSavedYatraChannels() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveYatraChannel(channelName) {
  if (typeof window === "undefined" || !channelName) return;
  try {
    const clean = String(channelName).trim().toLowerCase().replace(/^@/, "");
    if (!clean) return;
    const current = getSavedYatraChannels();
    if (!current.includes(clean)) {
      const updated = [clean, ...current].slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  } catch {
  }
}

export function getKnownYatraParam() {
  const saved = getSavedYatraChannels();
  return saved.length > 0 ? saved.join(",") : "";
}

export function getCachedStreamList(cacheKey, maxAgeMs = DEFAULT_CACHE_TTL_MS) {
  if (typeof window === "undefined" || !cacheKey) return null;
  try {
    const raw = window.sessionStorage.getItem(`${STREAM_CACHE_PREFIX}${cacheKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== "number" || !Array.isArray(parsed.data)) {
      return null;
    }
    if (Date.now() - parsed.ts > maxAgeMs) {
      window.sessionStorage.removeItem(`${STREAM_CACHE_PREFIX}${cacheKey}`);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function setCachedStreamList(cacheKey, data) {
  if (typeof window === "undefined" || !cacheKey || !Array.isArray(data)) return;
  try {
    const payload = JSON.stringify({
      ts: Date.now(),
      data: data.slice(0, 60),
    });
    window.sessionStorage.setItem(`${STREAM_CACHE_PREFIX}${cacheKey}`, payload);
  } catch {
  }
}
