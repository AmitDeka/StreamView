"use client";

import { useState, useEffect } from "react";
import {
  Download,
  Copy,
  Check,
  X,
  Smartphone,
  Monitor,
  Sparkles,
  Loader2,
} from "lucide-react";

export function InstallAppModal({
  isOpen,
  onClose,
  canOneClickInstall,
  isInstalling,
  onOneClickInstall,
}) {
  const [copied, setCopied] = useState(false);
  const [os, setOs] = useState("windows");
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
      const ua = window.navigator.userAgent || "";
      const isTouchMac =
        /Macintosh/i.test(ua) &&
        Boolean(
          window.navigator?.maxTouchPoints &&
            window.navigator.maxTouchPoints > 1
        );
      if (/iPhone|iPad|iPod/i.test(ua) || isTouchMac) {
        setOs("ios");
      } else if (/Android/i.test(ua)) {
        setOs("android");
      } else if (/Mac/i.test(ua)) {
        setOs("mac");
      } else if (/Linux/i.test(ua)) {
        setOs("linux");
      } else {
        setOs("windows");
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      const urlToCopy =
        currentUrl || (typeof window !== "undefined" ? window.location.href : "");
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn("Failed to copy link", err);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn"
    >
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-surface-card border border-border/90 rounded-2xl p-6 shadow-2xl animate-scaleUp">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-brand-orange to-brand-red"></div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4 pr-6">
          <div className="w-10 h-10 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold shadow-glow-sm shrink-0">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-primary tracking-tight">
              Install StreamView App
            </h3>
            <p className="text-xs text-text-muted">
              Launch Multi View in a dedicated, tab-free window
            </p>
          </div>
        </div>

        {canOneClickInstall && (
          <div className="mb-4">
            <button
              type="button"
              onClick={onOneClickInstall}
              disabled={isInstalling}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-brand-gradient text-white hover:brightness-110 transition-all shadow-glow-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isInstalling ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Opening Installer...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Install StreamView Now</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 mb-1 flex-wrap">
          {[
            { id: "windows", label: "Windows" },
            { id: "mac", label: "macOS" },
            { id: "ios", label: "iOS" },
            { id: "android", label: "Android" },
            { id: "linux", label: "Linux" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOs(item.id)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                os === item.id
                  ? "bg-brand-gold text-brand-contrast shadow-sm"
                  : "bg-surface-elevated text-text-muted hover:text-text-primary border border-border/60"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="my-4 p-4 rounded-xl bg-surface-elevated border border-border/80 text-center">
          {os === "ios" ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-border flex items-center justify-center text-brand-gold">
                <Smartphone className="w-4 h-4" />
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Tap the{" "}
                <span className="font-semibold text-text-primary">Share button (⎋)</span>{" "}
                in Safari, then choose{" "}
                <span className="font-semibold text-brand-gold">
                  &quot;Add to Home Screen&quot;
                </span>
                .
              </p>
            </div>
          ) : os === "android" ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-border flex items-center justify-center text-brand-gold">
                <Smartphone className="w-4 h-4" />
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Tap the browser menu (<span className="font-semibold text-text-primary">⋮</span>{" "}
                at the top right) and select{" "}
                <span className="font-semibold text-brand-gold">
                  &quot;Install app&quot;
                </span>{" "}
                or{" "}
                <span className="font-semibold text-brand-gold">
                  &quot;Add to Home screen&quot;
                </span>
                .
              </p>
            </div>
          ) : os === "mac" ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-border flex items-center justify-center text-brand-gold">
                <Monitor className="w-4 h-4" />
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                In <span className="font-semibold text-text-primary">Chrome / Edge</span>, click
                the{" "}
                <span className="font-semibold text-brand-gold">Install icon</span> in
                the address bar. In{" "}
                <span className="font-semibold text-text-primary">Safari</span>, open{" "}
                <span className="font-semibold text-brand-gold">
                  File → Add to Dock
                </span>
                .
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-border flex items-center justify-center text-brand-gold">
                <Monitor className="w-4 h-4" />
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                In <span className="font-semibold text-text-primary">Chrome or Edge</span>, click
                the{" "}
                <span className="font-semibold text-brand-gold">Install icon</span> in
                the address bar (or menu{" "}
                <span className="font-semibold text-text-primary">⋮ → Install StreamView</span>
                ). On unsupported browsers, press{" "}
                <kbd className="px-1.5 py-0.5 text-[10px] font-bold text-text-primary bg-surface-card border border-border rounded">
                  Ctrl + D
                </kbd>{" "}
                to bookmark.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2 mb-4">
          <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
            Or Copy App Link
          </label>
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-surface-elevated border border-border">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="flex-1 bg-transparent px-2.5 py-1 text-xs text-text-secondary outline-none truncate font-mono select-all"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                copied
                  ? "bg-live/20 text-live border border-live/40"
                  : "bg-brand-gold text-brand-contrast hover:bg-brand-orange"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-xl bg-brand-gold/10 border border-brand-gold/20 text-[11px] text-text-secondary mb-5">
          <Sparkles className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
          <span>
            <strong className="text-brand-gold font-semibold">Auto-Save:</strong>{" "}
            StreamView remembers your active streams and layout automatically, and opens
            straight into Multi View when launched as an app.
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl text-xs font-semibold bg-surface-elevated hover:bg-surface-hover text-text-primary border border-border/80 transition-colors cursor-pointer"
        >
          Got it, Close
        </button>
      </div>
    </div>
  );
}
