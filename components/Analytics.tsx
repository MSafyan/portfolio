"use client";

import { useEffect } from "react";
import { gtag, track } from "@/lib/track";

const CLARITY_ID = "zenl4evg02";
// Google tag created by Google Analytics; it carries the GA4 stream G-DQ2H393P77.
const GOOGLE_TAG_ID = "GTM-WCJM6JNH";
const TRIGGERS = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

// The owner's own visits: a device opted out once with ?notrack (?track undoes
// it), or an automated browser (Playwright, Puppeteer, Lighthouse).
function ownVisit() {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.has("notrack")) localStorage.setItem("notrack", "1");
    if (q.has("track")) localStorage.removeItem("notrack");
    if (localStorage.getItem("notrack")) return true;
  } catch {}
  return navigator.webdriver || /HeadlessChrome|Lighthouse/.test(navigator.userAgent);
}

// Google Analytics and Microsoft Clarity. Neither is needed to show the page.
// GA loads once the page has loaded and the browser is idle (or on the first
// interaction, if sooner), so visits that leave without interacting, and the
// UTM tags on the landing page, are still counted. Clarity loads only on the
// first interaction. Events are queued from the start, so nothing fired before
// the scripts arrive is lost.
export function Analytics({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled || ownVisit()) return;
    gtag("js", new Date());

    let gaLoaded = false;
    const loadGa = () => {
      if (gaLoaded) return;
      gaLoaded = true;
      addScript(`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`);
    };
    const load = () => {
      TRIGGERS.forEach((t) => window.removeEventListener(t, load));
      loadGa();
      const w = window as unknown as { clarity?: ClarityFn };
      // Clarity's tag throws if its command queue doesn't exist yet.
      w.clarity ||= Object.assign((...args: unknown[]) => (w.clarity!.q ||= []).push(args), { q: [] });
      addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    };
    TRIGGERS.forEach((t) => window.addEventListener(t, load, { once: true, passive: true }));

    let idle: number | undefined;
    const whenIdle = () => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(loadGa, { timeout: 4000 }) : window.setTimeout(loadGa, 2000);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    // Email links anywhere on the site. Outbound links (Upwork, LinkedIn,
    // GitHub) are already counted by GA's enhanced measurement.
    // cta_click: buttons marked data-cta, and any other link to /contact,
    // named by where it sits — which call to action brings enquiries.
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.("a[href^='mailto:']")) track("contact_email_click", { link_location: window.location.pathname });
      const cta = target?.closest?.<HTMLAnchorElement>("a[data-cta], a[href='/contact']");
      if (cta) {
        const where = cta.dataset.cta ?? (cta.closest("header") ? "header-nav" : cta.closest("footer") ? "footer" : "inline");
        track("cta_click", { cta: where, link_url: cta.getAttribute("href") ?? "", page_path: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      TRIGGERS.forEach((t) => window.removeEventListener(t, load));
      window.removeEventListener("load", whenIdle);
      if (idle !== undefined) (window.cancelIdleCallback ?? window.clearTimeout)(idle);
      document.removeEventListener("click", onClick);
    };
  }, [enabled]);
  return null;
}
