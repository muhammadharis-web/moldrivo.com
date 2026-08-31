/* ============================================================
   MOLDRIVO — Site interactions (NEW)
   This file ONLY powers the redesigned website UI.
   The AI chatbot logic remains untouched in JS/main.js.
   ============================================================ */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Set true to disable the heaviest decorative animations (custom cursor,
  // hero particles, magnetic buttons). Keeps scroll-reveal, counters, marquee.
  const REDUCE_MOTION = true;

  const safe = (fn) => { try { fn(); } catch (e) { console.warn("site.js block skipped:", e.message); } };
  /* ------------------------------------------------------------
     1. THEME TOGGLE — click shows Dark/Light/System dropdown
     ------------------------------------------------------------ */
  safe(() => {
    const html = document.documentElement;
    const themeBtn = document.getElementById("theme-toggle-site");
    const themeDropdown = document.querySelector(".theme-dropdown");

    // Apply saved theme on load
    const savedTheme = localStorage.getItem("moldrivo_theme");
    if (savedTheme) html.setAttribute("data-theme", savedTheme);

    const syncIcons = () => {
      const isDark = html.getAttribute("data-theme") !== "light";
      document.querySelectorAll("[data-theme-icon]").forEach((i) => { i.style.display = isDark ? "" : "none"; });
      document.querySelectorAll("[data-theme-icon-light]").forEach((i) => { i.style.display = isDark ? "none" : ""; });
    };
    syncIcons();

    const toggleDropdown = () => {
      themeDropdown.classList.toggle("open");
    };
    const closeDropdown = () => {
      themeDropdown.classList.remove("open");
    };
    const applyTheme = (val) => {
      if (val === "system") {
        localStorage.removeItem("moldrivo_theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        html.setAttribute("data-theme", prefersDark ? "dark" : "light");
      } else {
        html.setAttribute("data-theme", val);
        localStorage.setItem("moldrivo_theme", val);
      }
      syncIcons();
      closeDropdown();
    };

    if (themeBtn && themeDropdown) {
      themeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDropdown();
      });
      themeDropdown.querySelectorAll("[data-theme-val]").forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          const val = opt.getAttribute("data-theme-val");
          applyTheme(val);
        });
      });
    }

    document.addEventListener("click", () => closeDropdown());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDropdown(); });
  });

  /* ------------------------------------------------------------
     2. PRELOADER — quick animated counter, then fade out
     ------------------------------------------------------------ */
  const preloader = document.querySelector(".preloader");
  const loaderCount = document.querySelector(".preloader-count");
  if (preloader) {
    let progress = 0;
    const target = 100;
    const duration = 750;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      progress = Math.round(target * (1 - Math.pow(1 - t, 3))); // easeOutCubic
      if (loaderCount) loaderCount.textContent = String(progress).padStart(3, "0");
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => preloader.classList.add("hidden"), 180);
        document.body.classList.add("loaded");
      }
    };
    requestAnimationFrame(tick);
  } else {
    document.body.classList.add("loaded");
  }

  /* ------------------------------------------------------------
     3. CUSTOM CURSOR GLOW + DOT
     ------------------------------------------------------------ */
  const glow = document.getElementById("cursor-glow");
  const dot = document.getElementById("cursor-dot");
  if (glow && dot && window.matchMedia("(hover: hover)").matches && !prefersReduced && !REDUCE_MOTION) {
    let gx = innerWidth / 2, gy = innerHeight / 2;
    let dx = gx, dy = gy;
    let targetX = gx, targetY = gy;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    const loop = () => {
      dx += (targetX - dx) * 0.16; // glow eases slower
      dy += (targetY - dy) * 0.16;
      gx += (targetX - gx) * 0.38; // dot faster
      gy += (targetY - gy) * 0.38;
      glow.style.transform = `translate(${dx - 240}px, ${dy - 240}px)`;
      dot.style.transform = `translate(${gx - 4}px, ${gy - 4}px)`;
      requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, .chip, .project-card, .faq-q, .magnetic, input, textarea, select, [data-cursor]");
      dot.classList.toggle("hovering", !!interactive);
    });
  } else {
    if (glow) glow.style.display = "none";
    if (dot) dot.style.display = "none";
  }

  /* ------------------------------------------------------------
     4. NAVBAR — scrolled glass state + hide on scroll down
     ------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const onScrollNav = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ------------------------------------------------------------
     5. SCROLL PROGRESS BAR
     ------------------------------------------------------------ */
  const progressBar = document.getElementById("progress-bar");
  if (progressBar) {
    const onProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progressBar.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    };
    onProgress();
    window.addEventListener("scroll", onProgress, { passive: true });
    window.addEventListener("resize", onProgress);
  }

  /* ------------------------------------------------------------
     6. PAGE TRANSITIONS — fade-out on internal navigation
     ------------------------------------------------------------ */
  const transitionEl = document.getElementById("page-transition");
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") ||
        href.startsWith("http") || href.startsWith("https") || href.startsWith("javascript:") ||
        link.target === "_blank" || link.hasAttribute("download")) return;
    e.preventDefault();
    if (transitionEl) {
      transitionEl.classList.add("active");
      setTimeout(() => { window.location.href = href; }, 480);
    } else {
      window.location.href = href;
    }
  });

  /* ------------------------------------------------------------
     7. MOBILE MENU
     ------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const toggleMenu = (open) => {
    if (!mobileMenu || !menuToggle) return;
    const isOpen = open ?? !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
  };
  if (menuToggle) menuToggle.addEventListener("click", () => toggleMenu());
  if (mobileMenu) mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ------------------------------------------------------------
     8. SCROLL REVEAL (IntersectionObserver)
     ------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -60px 0px" });
    setTimeout(() => revealEls.forEach((el) => io.observe(el)), 300);
  }

  /* ------------------------------------------------------------
     9. ANIMATED COUNTERS
     ------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length) {
    const animate = (el) => {
      const end = parseFloat(el.getAttribute("data-counter"));
      const suffix = el.getAttribute("data-suffix") || "";
      const prefix = el.getAttribute("data-prefix") || "";
      const dur = 700;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
        const val = Math.round(end * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    setTimeout(() => counters.forEach((el) => cio.observe(el)), 300);
  }

  /* ------------------------------------------------------------
     10. MARQUEE — duplicate content for seamless infinite loop
     ------------------------------------------------------------ */
  document.querySelectorAll(".marquee-track").forEach((track) => {
    if (prefersReduced) return;
    const items = Array.from(track.children);
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  });

  /* ------------------------------------------------------------
     11. HERO PARTICLES CANVAS (lightweight)
     ------------------------------------------------------------ */
  const canvas = document.getElementById("hero-particles");
  if (canvas && !prefersReduced && !REDUCE_MOTION) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    const COUNT = 40;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      hue: i % 3 === 0 ? "167,255,60" : "46,139,255",
      a: Math.random() * 0.5 + 0.15,
    });

    particles = Array.from({ length: COUNT }, (_, i) => spawn(i));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.a})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(46,139,255,${(1 - dist / 120) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ------------------------------------------------------------
     12. MAGNETIC BUTTONS
     ------------------------------------------------------------ */
  document.querySelectorAll(".magnetic").forEach((el) => {
    if (prefersReduced || REDUCE_MOTION) return;
    const strength = 14;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${(x / r.width) * strength}px, ${(y / r.height) * strength}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  /* ------------------------------------------------------------
     13. ACTIVE NAV LINK (per page)
     ------------------------------------------------------------ */
  const pageName = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("/").pop();
    if (href === pageName || (pageName === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  /* ------------------------------------------------------------
     14. PORTFOLIO — filter + modal
     ------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");

  // Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(",");
        const show = filter === "all" || cats.includes(filter);
        card.style.display = show ? "" : "none";
        if (show && !card.classList.contains("revealed")) {
          card.classList.remove("revealed");
          requestAnimationFrame(() => card.classList.add("revealed"));
        }
      });
    });
  });

  // Modal data — real projects with full case-study details
  const PROJECTS = {
    nova: {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
      title: "Nova Commerce",
      category: "Websites",
      overview: "A headless ecommerce platform that unifies 12 sales channels into one AI-optimized storefront, built for a global fashion retailer.",
      client: "Nova Retail Group",
      timeline: "14 weeks",
      tech: "HTML · CSS · JS · Stripe API · AI Recommendations",
      challenge: "Fragmented channels and a slow legacy store were bleeding conversions. The team needed one fast, unified shopping experience with intelligent product discovery.",
      solution: "We rebuilt the storefront from scratch with an edge-cached architecture, AI-powered recommendations and a conversion-focused design system.",
      results: ["+248% conversion", "-62% page load time", "$12.4M GMV / year", "4.9★ app rating"],
      url: "https://iron-forge1.netlify.app",
    },
    atlas: {
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80",
      title: "Atlas AI",
      category: "AI",
      overview: "An autonomous AI sales agent that qualifies leads, books meetings and answers questions 24/7 — powered by Gemini.",
      client: "Atlas Ventures",
      timeline: "9 weeks",
      tech: "Gemini API · Vanilla JS · REST · CRM Webhooks",
      challenge: "The sales team was overwhelmed by inbound volume, missing 60% of leads after hours and responding slowly during peak traffic.",
      solution: "We designed a multi-turn AI agent trained on the full product catalog and pricing, with human handoff built in.",
      results: ["62% meeting bookings", "24/7 availability", "-85% response time", "3.1× qualified leads"],
      url: "#",
    },
    pulse: {
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
      title: "Pulse Analytics",
      category: "UI UX",
      overview: "A real-time SaaS analytics dashboard that turns millions of data points into instantly readable decisions.",
      client: "Pulse Technologies",
      timeline: "11 weeks",
      tech: "Data Viz · Design System · Realtime WebSockets",
      challenge: "Users drowned in raw numbers. The old dashboard had a 62% weekly churn and a steep learning curve.",
      solution: "We designed a clean information hierarchy, progressive disclosure and living charts that update in real time.",
      results: ["48.2k active users", "+38% retention", "9.2/10 usability", "0 crash reports"],
      url: "#",
    },
    lumina: {
      image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=1600&q=80",
      title: "Lumina Brand",
      category: "Branding",
      overview: "A complete brand identity — logo, typography, color system and 120+ touchpoints for a premium lifestyle startup.",
      client: "Lumina Studio",
      timeline: "6 weeks",
      tech: "Brand Strategy · Logo Design · Guidelines",
      challenge: "Lumina launched with a generic identity that made them invisible next to aggressive competitors.",
      solution: "We crafted an elegant identity system with a signature mark, refined typography and a golden-glow palette.",
      results: ["120+ touchpoints", "3× brand recall", "Unified identity", "IPO-ready assets"],
      url: "#",
    },
    orbit: {
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&q=80",
      title: "Orbit Health",
      category: "Apps",
      overview: "A telehealth mobile app with video consultations, medication tracking and smart reminders.",
      client: "Orbit Health Inc.",
      timeline: "16 weeks",
      tech: "Progressive Web App · WebRTC · Offline-first",
      challenge: "Patients needed reliable care on low-end devices and spotty rural networks — a heavy native app wasn't an option.",
      solution: "We built an offline-first PWA with graceful degradation and a doctor-grade video experience.",
      results: ["120k sessions", "4.8★ store rating", "-70% support tickets", "99.9% uptime"],
      url: "https://smit-demoapplication.netlify.app",
    },
    vertex: {
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1600&q=80",
      title: "Vertex Bank",
      category: "Websites",
      overview: "A fintech core experience — accounts, transfers and insights — processing billions in transactions securely.",
      client: "Vertex Financial",
      timeline: "20 weeks",
      tech: "Banking APIs · Security Hardening · Web Apps",
      challenge: "Strict banking regulations plus the need for a delightful, non-banking-feel interface.",
      solution: "A design-led fintech experience with layered security, biometric login and instant financial insights.",
      results: ["$2.1B processed", "99.99% uptime", "Zero breaches", "4.9★ satisfaction"],
      url: "#",
    },
    warehouse: {
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80",
      title: "Warehouse OS",
      category: "Agents",
      overview: "An agent-driven warehouse operating system that tracks 48K+ SKUs, predicts demand and auto-orders restocks before stock runs out.",
      client: "Independent Build",
      timeline: "12 weeks",
      tech: "AI Agents · Inventory APIs · Automation · Dashboards",
      challenge: "Warehouse teams juggled spreadsheets, missed reorder points and lost sales to out-of-stock items every week.",
      solution: "We built an autonomous inventory brain: agents monitor stock in real time, forecast demand and trigger replenishment orders automatically.",
      results: ["48,209 SKUs tracked", "99.2% fulfilment", "-38% stockouts", "3.4K orders / day"],
      url: "https://github.com/MoizAi8/wherehouse-os-",
    },
    customer: {
      image: "https://images.unsplash.com/photo-1560264280-88b68371db39?w=1600&q=80",
      title: "Auto Reply Customer Agent",
      category: "Agents",
      overview: "An AI customer-support agent that reads every incoming message and replies instantly in a natural, on-brand tone — 24/7, no queue.",
      client: "Open Source Build",
      timeline: "8 weeks",
      tech: "AI Agents · LLM · CRM APIs · Automation",
      challenge: "Support teams were drowning in repetitive queries — slow replies, long queues and customers leaving before they got an answer.",
      solution: "We built an autonomous reply agent trained on brand voice that handles FAQs, routes escalations and drafts human-quality responses in seconds.",
      results: ["<10s reply time", "24/7 coverage", "-71% queue length", "Human-in-loop handoff"],
      url: "https://github.com/moldrivo/Autoreply-to-customer-agent",
    },
    smit: {
      image: "/Assets/img/project-smit.jpg",
      title: "Teaching Agent SMIT",
      category: "Agents",
      overview: "An AI teaching assistant that personalizes learning paths, answers student queries and automates grading for SMIT university coursework.",
      client: "SMIT University",
      timeline: "10 weeks",
      tech: "AI Agents · LLM · Education API · Analytics",
      challenge: "Professors struggled with large class sizes and students had limited support outside lecture hours.",
      solution: "We built an AI agent trained on the course syllabus that provides 24/7 doubt-solving, generates practice questions and tracks student progress automatically.",
      results: ["87% student engagement", "-68% query response time", "15% grade improvement", "24/7 doubt support"],
      url: "https://github.com/moldrivo/Teaching-Agent-SMIT",
    },
  };

  const openModal = (key) => {
    const p = PROJECTS[key];
    if (!p || !modal) return;
    modal.querySelector("#pm-image").src = p.image;
    modal.querySelector("#pm-title").textContent = p.title;
    modal.querySelector("#pm-cat").textContent = p.category;
    modal.querySelector("#pm-overview").textContent = p.overview;
    modal.querySelector("#pm-client").textContent = p.client;
    modal.querySelector("#pm-timeline").textContent = p.timeline;
    modal.querySelector("#pm-tech").textContent = p.tech;
    modal.querySelector("#pm-challenge").textContent = p.challenge;
    modal.querySelector("#pm-solution").textContent = p.solution;
    const resultsWrap = modal.querySelector("#pm-results");
    resultsWrap.innerHTML = p.results
      .map((r) => `<div class="result-pill"><b>${r.split(" ")[0]}</b><span>${r.slice(r.indexOf(" ") + 1)}</span></div>`)
      .join("");
    const visit = modal.querySelector("#pm-visit");
    if (p.url && p.url !== "#") {
      visit.href = p.url;
      visit.style.display = "inline-flex";
    } else {
      visit.style.display = "none";
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.getAttribute("data-project")));
  });
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ------------------------------------------------------------
     15. FAQ ACCORDION
     ------------------------------------------------------------ */
  document.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.closest(".faq-item");
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".faq-item.open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = null;
        }
      });
      item.classList.toggle("open", !isOpen);
      if (isOpen) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        requestAnimationFrame(() => { answer.style.maxHeight = "0px"; });
      } else {
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------
     15b. FOOTER YEAR
     ------------------------------------------------------------ */
  document.querySelectorAll("#year").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ------------------------------------------------------------
     16. CONTACT FORM + NEWSLETTER
     POSTs to the Express backend for lead + subscriber capture
     ------------------------------------------------------------ */
  async function postJSON(url, data) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || "Request failed");
      return payload;
    } catch (err) {
      console.error("Backend request error:", err);
      throw err;
    }
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");
  const successMsg = document.getElementById("form-success");
  const submitBtn = contactForm ? contactForm.querySelector("button[type='submit']") : null;
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btnTxt = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }
      try {
        const fd = new FormData(contactForm);
        await postJSON("/api/contact", {
          name: fd.get("name") || "",
          email: fd.get("email") || "",
          company: fd.get("company") || "",
          budget: fd.get("budget") || "",
          service: fd.get("service") || "",
          message: fd.get("message") || ""
        });
        if (successMsg) {
          successMsg.textContent = "✓ Thanks! Your message has been sent. We'll reply within 24 hours.";
          successMsg.classList.add("show");
        }
        contactForm.reset();
        setTimeout(() => successMsg && successMsg.classList.remove("show"), 6000);
      } catch (err) {
        if (successMsg) {
          successMsg.textContent = err && err.message
            ? `⚠ ${err.message}`
            : "Sorry, something went wrong. Please try again or email us directly.";
          successMsg.classList.add("show", "error");
          setTimeout(() => successMsg && successMsg.classList.remove("show", "error"), 6000);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = btnTxt;
        }
      }
    });
  }

  // Newsletter forms
  document.querySelectorAll("form[data-demo]").forEach((form) => {
    const input = form.querySelector("input[type='email']");
    const btn = form.querySelector("button[type='submit']");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = input && input.value.trim();
      if (!email) return;
      const btnTxt = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Joining…"; }
      try {
        await postJSON("/api/newsletter", { email });
        form.reset();
        if (btn) btn.textContent = "✓ Subscribed";
        setTimeout(() => { if (btn) { btn.textContent = btnTxt; btn.disabled = false; } }, 2500);
      } catch (err) {
        if (btn) { btn.textContent = "Try again"; btn.disabled = false; }
        setTimeout(() => { if (btn) btn.textContent = btnTxt; }, 2500);
      }
    });
  });

  /* ------------------------------------------------------------
     17. BACK TO TOP BUTTON
     ------------------------------------------------------------ */
  const toTopBtn = document.getElementById("to-top");
  if (toTopBtn) {
    window.addEventListener("scroll", () => {
      toTopBtn.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------
     18. NAVBAR HIDE ON SCROLL DOWN / SHOW ON SCROLL UP
     ------------------------------------------------------------ */
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    if (!navbar) return;
    const y = window.scrollY;
    navbar.classList.toggle("hide", y > lastScrollY && y > 140);
    lastScrollY = y;
  }, { passive: true });

  /* ------------------------------------------------------------
     19. HERO PARALLAX ON SCROLL (lightweight)
     ------------------------------------------------------------ */
  if (!prefersReduced) {
    const heroBlobs = document.querySelectorAll(".hero-blob");
    const heroFloat = document.querySelector(".hero-float");
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          heroBlobs.forEach((b, i) => {
            b.style.translate = `0 ${y * (0.06 + i * 0.04)}px`;
          });
          if (heroFloat) heroFloat.style.translate = `0 ${y * 0.12}px`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     20. BOOKING MODAL — in-site meeting scheduler (no external site)
     Replaces the old Calendly redirect. Posts to /api/booking.
     ------------------------------------------------------------ */
  const openBooking = () => {
    let overlay = document.getElementById("booking-overlay");
    if (!overlay) {
      const style = document.createElement("style");
      style.textContent = `
        #booking-overlay{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;
          background:rgba(0,0,0,.6);backdrop-filter:blur(4px);padding:20px;font-family:'Inter',system-ui,sans-serif}
        #booking-overlay.open{display:flex}
        .booking-card{width:min(440px,100%);background:var(--surface,#161B22);border:1px solid var(--border,rgba(255,255,255,.08));
          border-radius:18px;padding:28px;color:var(--text,#E6EAF2);box-shadow:0 30px 80px rgba(0,0,0,.5)}
        .booking-card h2{margin:0 0 4px;font-size:20px}
        .booking-card p.sub{margin:0 0 20px;color:var(--text-dim,#9AA4B2);font-size:13px}
        .booking-card label{display:block;font-size:12px;color:var(--text-dim,#9AA4B2);margin:14px 0 6px}
        .booking-card input,.booking-card textarea{width:100%;padding:11px 12px;border-radius:10px;
          border:1px solid var(--border,rgba(255,255,255,.08));background:var(--bg-2,#111827);color:var(--text,#E6EAF2);font-size:14px;font-family:inherit}
        .booking-card input:focus,.booking-card textarea:focus{outline:none;border-color:var(--primary,#2E8BFF)}
        .booking-card .row{display:flex;gap:12px}.booking-card .row>div{flex:1}
        .booking-card .actions{display:flex;gap:10px;margin-top:22px}
        .booking-card button{flex:1;padding:11px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,.08));
          background:var(--bg-2,#111827);color:var(--text,#E6EAF2);cursor:pointer;font-size:14px;font-family:inherit}
        .booking-card button.primary{background:var(--primary,#2E8BFF);border-color:var(--primary,#2E8BFF);color:#fff;font-weight:600}
        .booking-card .msg{font-size:13px;margin-top:14px;min-height:16px}
        .booking-card .msg.ok{color:#A7FF3C}.booking-card .msg.err{color:#ff6b6b}
        .booking-card .close{position:absolute;top:14px;right:16px;background:none;border:none;color:var(--text-dim,#9AA4B2);font-size:22px;cursor:pointer}
        .booking-card{position:relative}`;
      document.head.appendChild(style);

      overlay = document.createElement("div");
      overlay.id = "booking-overlay";
      overlay.innerHTML = `
        <div class="booking-card">
          <button class="close" aria-label="Close">&times;</button>
          <h2>Book a Free Consultation</h2>
          <p class="sub">Pick a date &amp; time — we'll confirm by email.</p>
          <form id="booking-form">
            <label for="bk-name">Name</label>
            <input id="bk-name" type="text" required />
            <label for="bk-email">Email</label>
            <input id="bk-email" type="email" required />
            <div class="row">
              <div>
                <label for="bk-date">Date</label>
                <input id="bk-date" type="date" required />
              </div>
              <div>
                <label for="bk-time">Time</label>
                <input id="bk-time" type="time" required />
              </div>
            </div>
            <label for="bk-notes">Notes (optional)</label>
            <textarea id="bk-notes" rows="3"></textarea>
            <div class="actions">
              <button type="button" class="cancel">Cancel</button>
              <button type="submit" class="primary">Request Meeting</button>
            </div>
            <div class="msg" id="bk-msg"></div>
          </form>
        </div>`;
      document.body.appendChild(overlay);

      const form = overlay.querySelector("#booking-form");
      const msg = overlay.querySelector("#bk-msg");
      overlay.querySelector(".close").addEventListener("click", closeBooking);
      overlay.querySelector(".cancel").addEventListener("click", closeBooking);
      overlay.addEventListener("click", (e) => { if (e.target === overlay) closeBooking(); });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msg.className = "msg";
        msg.textContent = "";
        const payload = {
          name: overlay.querySelector("#bk-name").value,
          email: overlay.querySelector("#bk-email").value,
          date: overlay.querySelector("#bk-date").value,
          time: overlay.querySelector("#bk-time").value,
          notes: overlay.querySelector("#bk-notes").value
        };
        const btn = form.querySelector("button.primary");
        btn.disabled = true; btn.textContent = "Sending…";
        try {
          const res = await fetch("/api/booking", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || "Request failed");
          msg.className = "msg ok";
          msg.textContent = "✓ Meeting requested! We'll email you to confirm.";
          form.reset();
          setTimeout(closeBooking, 2500);
        } catch (err) {
          msg.className = "msg err";
          msg.textContent = err.message || "Something went wrong. Try again.";
        } finally {
          btn.disabled = false; btn.textContent = "Request Meeting";
        }
      });
    }
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  function closeBooking() {
    const overlay = document.getElementById("booking-overlay");
    if (overlay) overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openBooking = openBooking;

  // Intercept any Calendly links so they open the in-site modal instead
  document.querySelectorAll('a[href*="calendly"]').forEach((a) => {
    a.addEventListener("click", (e) => { e.preventDefault(); openBooking(); });
  });
})();