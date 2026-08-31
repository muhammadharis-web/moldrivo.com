import { useEffect, useRef } from "react";

// Mirrors JS/site.js behaviours that depend on the DOM:
// scroll reveal, animated counters, navbar scrolled/hide states,
// scroll progress bar, back-to-top visibility, hero parallax.
// Re-runs every time `pathname` changes so freshly mounted content animates.
export function useGlobalFX(pathname) {
  const refreshRef = useRef(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const token = ++refreshRef.current;
    const t = setTimeout(() => runFx(), 80);
    return () => {
      clearTimeout(t);
      if (token === refreshRef.current) cleanupFx();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
}

let ioReveal = null;
let ioCounter = null;
let scrollTimer = null;
let ticking = false;

function runFx() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (!ioReveal) ioReveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        ioReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -60px 0px" });
  revealEls.forEach((el) => ioReveal.observe(el));

  // ---- Animated counters ----
  const counters = document.querySelectorAll("[data-counter]");
  if (!ioCounter) ioCounter = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        ioCounter.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((el) => ioCounter.observe(el));

  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("progress-bar");
  const toTopBtn = document.getElementById("to-top");
  const heroBlobs = document.querySelectorAll(".hero-blob");
  const heroFloat = document.querySelector(".hero-float");

  const onScrollNav = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
    navbar.classList.toggle("hide", window.scrollY > window.__lastScroll && window.scrollY > 140);
    window.__lastScroll = window.scrollY;
    if (progressBar) {
      const html = document.documentElement;
      const max = html.scrollHeight - html.clientHeight;
      progressBar.style.width = `${max > 0 ? (html.scrollTop / max) * 100 : 0}%`;
    }
    if (toTopBtn) toTopBtn.classList.toggle("visible", window.scrollY > 500);
  };
  onScrollNav();
  window.__lastScroll = window.scrollY;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (!prefersReduced) {
        heroBlobs.forEach((b, i) => { b.style.translate = `0 ${y * (0.06 + i * 0.04)}px`; });
        if (heroFloat) heroFloat.style.translate = `0 ${y * 0.12}px`;
      }
      ticking = false;
    });
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => {
      onScrollNav();
      scrollTimer = null;
    }, 120);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.__fxCleanup = window.__fxCleanup || [];
  window.__fxCleanup.push(() => {
    window.removeEventListener("scroll", onScroll);
  });
}

function animateCounter(el) {
  const end = parseFloat(el.getAttribute("data-counter"));
  const suffix = el.getAttribute("data-suffix") || "";
  const prefix = el.getAttribute("data-prefix") || "";
  const dur = 700;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = `${prefix}${Math.round(end * eased)}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function cleanupFx() {
  if (ioReveal) { ioReveal.disconnect(); ioReveal = null; }
  if (ioCounter) { ioCounter.disconnect(); ioCounter = null; }
  if (window.__fxCleanup) {
    window.__fxCleanup.forEach((fn) => fn());
    window.__fxCleanup = [];
  }
}