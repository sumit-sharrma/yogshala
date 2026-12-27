"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";

const SCROLL_DEPTHS = [25, 50, 75, 100];
/** Ignore scrolling this soon after navigation: it is the browser moving to the top. */
const SCROLL_SETTLE_MS = 1000;

type Device = "mobile" | "tablet" | "desktop";

function detectDevice(): Device {
  const ua = navigator.userAgent || "";
  const hasTouch = "maxTouchPoints" in navigator && navigator.maxTouchPoints > 0;
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|android|iphone|ipod/i.test(ua)) return "mobile";
  if (!hasTouch) return "desktop";
  const width = Math.min(window.screen.width, window.screen.height);
  if (width < 768) return "mobile";
  if (width <= 1024) return "tablet";
  return "desktop";
}

const device: Device = typeof window === "undefined" ? "desktop" : detectDevice();

let initialized = false;

const INIT_FLAG = "__yog_shala_posthog_initialized";

function initPostHog() {
  const globalScope = window as unknown as Record<string, unknown>;
  if (initialized || globalScope[INIT_FLAG]) return;
  initialized = true;
  globalScope[INIT_FLAG] = true;
  try {
    const key = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
    if (!key || !host) return;
    posthog.init(key, {
      api_host: "/ingest",
      capture_pageleave: true,
      // Also count in-app navigation, not just the first page load.
      capture_pageview: "history_change",
      capture_exceptions: true,
      disable_session_recording: false,
      person_profiles: "always",
      debug: process.env.NEXT_PUBLIC_POSTHOG_DEBUG === "true",
    });
    if (process.env.NODE_ENV === "development") {
      (window as unknown as Record<string, unknown>).posthog = posthog;
    }
  } catch (error) {
    console.error("[PostHog] init failed", error);
  }
}

function isPostHogReady() {
  return typeof posthog.capture === "function";
}

export function trackEvent(name: string, properties?: Record<string, string | number | boolean | null>) {
  if (!isPostHogReady()) return;
  posthog.capture(name, { ...properties, device });
}

function describeTarget(el: Element | null): string {
  if (!el) return "unknown";
  const label =
    el.getAttribute("aria-label") ||
    el.getAttribute("name") ||
    (el.textContent ?? "").trim().slice(0, 60);
  const tag = el.tagName.toLowerCase();
  return `${tag}: ${label || el.getAttribute("href") || "unknown"}`;
}

export default function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    initPostHog();

    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest?.(
        'a, button, [role="button"], input, select, textarea, label'
      );
      if (!el) return;
      const kind =
        el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT"
          ? "focus"
          : "click";
      trackEvent("interaction", {
        kind,
        target: describeTarget(el),
        path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Runs per page, so each one reports its own scroll depth.
  useEffect(() => {
    const fired = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const ratio = (window.scrollY / scrollable) * 100;
      for (const depth of SCROLL_DEPTHS) {
        if (!fired.has(depth) && ratio >= depth) {
          fired.add(depth);
          trackEvent("scroll_depth", { depth, path: pathname });
        }
      }
    };

    const timer = setTimeout(() => {
      window.addEventListener("scroll", onScroll, { passive: true });
    }, SCROLL_SETTLE_MS);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
