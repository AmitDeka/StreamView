"use client";

import { useState, useEffect, useCallback } from "react";
import { Download } from "lucide-react";
import { InstallAppModal } from "./install-app-modal";

export function InstallAppFab() {
  const [isReady, setIsReady] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const checkStandalone = () => {
      const standalone =
        mediaQuery.matches || window.navigator.standalone === true;
      setIsStandalone(standalone);
    };

    checkStandalone();
    setIsReady(true);

    if ("serviceWorker" in window.navigator) {
      if (process.env.NODE_ENV === "production") {
        window.navigator.serviceWorker.register("/sw.js").catch(() => {});
      } else {
        window.navigator.serviceWorker
          .getRegistrations()
          .then((registrations) => {
            registrations.forEach((registration) => registration.unregister());
          })
          .catch(() => {});
      }
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
      setIsOpen(false);
    };

    mediaQuery.addEventListener?.("change", checkStandalone);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      mediaQuery.removeEventListener?.("change", checkStandalone);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleOneClickInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    setIsInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice?.outcome === "accepted") {
        setIsInstalled(true);
        setIsOpen(false);
      }
    } catch (err) {
      console.warn("Install prompt failed", err);
    } finally {
      setDeferredPrompt(null);
      setIsInstalling(false);
    }
  }, [deferredPrompt]);

  if (!isReady || isStandalone || isInstalled) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 pointer-events-auto print:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Install StreamView as an app"
          title="Install StreamView as an app"
          className="group flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-surface-card/95 hover:bg-surface-elevated text-brand-gold border border-brand-gold/40 hover:border-brand-gold shadow-[0_4px_20px_rgba(0,0,0,0.5),0_0_15px_rgba(234,179,8,0.2)] hover:shadow-[0_4px_25px_rgba(0,0,0,0.6),0_0_25px_rgba(234,179,8,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <div className="relative flex items-center justify-center">
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-gold group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
            </span>
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-text-primary group-hover:text-brand-gold transition-colors pr-0.5">
            Install App
          </span>
        </button>
      </div>

      <InstallAppModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        canOneClickInstall={Boolean(deferredPrompt)}
        isInstalling={isInstalling}
        onOneClickInstall={handleOneClickInstall}
      />
    </>
  );
}
