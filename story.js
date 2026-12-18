(() => {
  "use strict";

  const DEFAULT_PARISH = "St Joseph's Parish";
  const DEFAULT_PRIEST = "Fr Mthembu";
  const CANONICAL_URL = "https://johnnyamunda.github.io/PC2/";
  const DEMO_WHATSAPP_NUMBER = "27768750296";
  const DEMO_EMAIL = "john@laetare.co.za";

  /* Realistic sample parish census dataset (480 parishioners across 162 families) */
  const CENSUS_VIEWS = {
    all: {
      title: "All Parishioners — 480 Members",
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Female · Choir · Sec A" },
        { name: "Sipho Khumalo", meta: "Male · Lector · Sec A" },
        { name: "Siphesihle Ndlovu", meta: "Child (10) · Altar Server" },
        { name: "Lukas van der Merwe", meta: "Male · RCIA · Sec A" },
      ],
    },
    male: {
      title: "Male Parishioners — 204 Members",
      baptised: 188,
      notBaptised: 16,
      ministry: 48,
      families: 141,
      samples: [
        { name: "Sipho Khumalo", meta: "Baptised · Lector · Sec A" },
        { name: "Lukas van der Merwe", meta: "Not Baptised · RCIA · Sec A" },
        { name: "Bongani Zulu", meta: "Baptised · Men's Guild · Sec B" },
        { name: "Aiden Naidoo", meta: "Baptised · Child (8) · Sec B" },
      ],
    },
    female: {
      title: "Female Parishioners — 276 Members",
      baptised: 254,
      notBaptised: 22,
      ministry: 76,
      families: 156,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Baptised · Choir · Sec A" },
        { name: "Priya Naidoo", meta: "Baptised · Choir · Sec B" },
        { name: "Nomsa Dlamini", meta: "Baptised · St Vincent de Paul" },
        { name: "Zanele Mokoena", meta: "Not Baptised · RCIA · Sec B" },
      ],
    },
    children: {
      title: "Children (Under 18) — 118 Members",
      baptised: 94,
      notBaptised: 24,
      ministry: 22,
      families: 68,
      samples: [
        { name: "Siphesihle Ndlovu", meta: "Age 10 · Altar Server · Baptised" },
        { name: "Aiden Naidoo", meta: "Age 8 · Catechism · Baptised" },
        { name: "Lethabo Khumalo", meta: "Age 14 · Youth Choir · Baptised" },
        { name: "Mia van der Merwe", meta: "Age 5 · Infant Preparation" },
      ],
    },
    ministry: {
      title: "In Ministry — 124 Active Members",
      baptised: 119,
      notBaptised: 5,
      ministry: 124,
      families: 89,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Choir & Women's League" },
        { name: "Sipho Khumalo", meta: "Parish Council & Lector" },
        { name: "Siphesihle Ndlovu", meta: "Altar Server · Sec A" },
        { name: "Nomsa Dlamini", meta: "St Vincent de Paul · Sec B" },
      ],
    },
    families: {
      title: "Registered Families — 162 Households (480 Members)",
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        { name: "Ndlovu Family", meta: "4 members · Sec A · 2 in ministry" },
        { name: "Khumalo Family", meta: "3 members · Sec A · 2 in ministry" },
        { name: "Naidoo Family", meta: "3 members · Sec B · 1 in ministry" },
        { name: "Dlamini Family", meta: "5 members · Sec B · 1 in ministry" },
      ],
    },
  };

  /* Scroll Progress Hairline & Smooth Top Links */
  const progressFill = document.getElementById("scroll-progress-fill");
  const chapters = Array.from(document.querySelectorAll(".timeline-chapter"));
  const stickyOfferBar = document.getElementById("sticky-offer-bar");
  const stickyMilestone = document.getElementById("sticky-milestone");
  const offerSection = document.getElementById("chapter-offer");

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (progressFill) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressFill.style.width = `${pct.toFixed(1)}%`;
    }
    if (scrollTop < 120) {
      chapters.forEach((ch) => ch.classList.remove("is-active"));
      if (stickyMilestone) {
        stickyMilestone.textContent = "Easter 2027 Story";
      }
    }
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();

  document.querySelectorAll("[data-go-top]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* Chronological Chapter Observer & Slim Sticky Bottom Offer Bar */

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        if ((window.scrollY || document.documentElement.scrollTop) < 120) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          chapters.forEach((ch) => ch.classList.remove("is-active"));
          entry.target.classList.add("is-active");
          const label = entry.target.getAttribute("data-milestone");
          if (stickyMilestone && label) {
            stickyMilestone.textContent = label;
          }
        });
      },
      { rootMargin: "-32% 0px -48% 0px", threshold: 0 }
    );

    chapters.forEach((chapter) => {
      revealObserver.observe(chapter);
      activeObserver.observe(chapter);
    });

    if (offerSection && stickyOfferBar) {
      const offerBarObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            stickyOfferBar.classList.toggle("is-hidden", entry.isIntersecting);
          });
        },
        { threshold: 0.08 }
      );
      offerBarObserver.observe(offerSection);
    }
  } else {
    chapters.forEach((chapter) => chapter.classList.add("is-visible"));
  }

  /* Parish Personalisation Drawer + Two-Way Sync with Offer Inputs */
  const parishInput = document.getElementById("parish-name");
  const priestInput = document.getElementById("priest-signature");
  const offerParishInput = document.getElementById("offer-parish-name");
  const offerPriestInput = document.getElementById("offer-priest-signature");
  const toggleDrawerBtn = document.getElementById("toggle-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const inlinePersonaliseBtn = document.getElementById("inline-personalise-btn");
  const contextDrawer = document.getElementById("context-drawer");
  const resetBtn = document.getElementById("reset-personalisation");

  const demoBtn = document.getElementById("cta-book-demo");
  const forwardBtn = document.getElementById("cta-forward-secretary");
  const emailLink = document.getElementById("cta-email-demo");

  function setDrawerOpen(open) {
    if (!contextDrawer || !toggleDrawerBtn) return;
    contextDrawer.hidden = !open;
    toggleDrawerBtn.setAttribute("aria-expanded", String(open));
    toggleDrawerBtn.textContent = open ? "Close" : "Personalise Demo";
  }

  if (toggleDrawerBtn && contextDrawer) {
    toggleDrawerBtn.addEventListener("click", () => {
      setDrawerOpen(contextDrawer.hidden);
    });
  }

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));
  }

  if (inlinePersonaliseBtn && parishInput) {
    inlinePersonaliseBtn.addEventListener("click", () => {
      setDrawerOpen(true);
      parishInput.focus();
      parishInput.select();
    });
  }

  function getShareUrl() {
    if (
      window.location.protocol === "https:" &&
      window.location.hostname !== "localhost"
    ) {
      return window.location.href.split("#")[0];
    }
    return CANONICAL_URL;
  }

  function syncPersonalisation(rawParishValue, rawPriestValue, source) {
    if (source !== "top" && parishInput && priestInput) {
      parishInput.value = rawParishValue;
      priestInput.value = rawPriestValue;
    }
    if (source !== "offer" && offerParishInput && offerPriestInput) {
      offerParishInput.value = rawParishValue;
      offerPriestInput.value = rawPriestValue;
    }

    const parish = rawParishValue.trim() || DEFAULT_PARISH;
    const priest = rawPriestValue.trim() || DEFAULT_PRIEST;

    document.querySelectorAll("[data-parish-name]").forEach((node) => {
      node.textContent = parish;
    });

    document.querySelectorAll("[data-priest-signature]").forEach((node) => {
      node.textContent = priest;
    });

    if (resetBtn) {
      const isDefault =
        rawParishValue.trim() === DEFAULT_PARISH &&
        rawPriestValue.trim() === DEFAULT_PRIEST;
      resetBtn.hidden = isDefault;
    }

    if (demoBtn) {
      const demoMessage =
        `Good day Dr Nyamunda. I would like to claim the Lent 2027 offer and book ` +
        `a 15-minute remote demo for ${parish} (${priest}).`;
      demoBtn.href = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(demoMessage)}`;
    }

    if (forwardBtn) {
      const shareMessage =
        `Please take 45 seconds to view this Pastoral Care System Easter walkthrough for ${parish}: ` +
        getShareUrl();
      forwardBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    }

    if (emailLink) {
      const subject = `Lent 2027 Offer & 15-Min Demo — ${parish}`;
      const body =
        `Good day Dr Nyamunda,\n\nWe would like to claim the Lent/Easter 2027 offer ` +
        `and book a 15-minute remote demo for ${parish}.\n\nWarm regards,\n${priest}`;
      emailLink.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (parishInput && priestInput) {
    const onTopInput = () =>
      syncPersonalisation(parishInput.value, priestInput.value, "top");
    parishInput.addEventListener("input", onTopInput);
    priestInput.addEventListener("input", onTopInput);
  }

  if (offerParishInput && offerPriestInput) {
    const onOfferInput = () =>
      syncPersonalisation(offerParishInput.value, offerPriestInput.value, "offer");
    offerParishInput.addEventListener("input", onOfferInput);
    offerPriestInput.addEventListener("input", onOfferInput);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "reset");
    });
  }

  /* Chapter 01: Before / After Segmented Tabs */
  const tabSystem = document.getElementById("tab-system");
  const tabCurrent = document.getElementById("tab-current");
  const panelSystem = document.getElementById("panel-system");
  const panelCurrent = document.getElementById("panel-current");

  if (tabSystem && tabCurrent && panelSystem && panelCurrent) {
    const tabs = [tabCurrent, tabSystem];
    const panels = [panelCurrent, panelSystem];

    const activateTab = (targetTab) => {
      tabs.forEach((tab, idx) => {
        const isActive = tab === targetTab;
        tab.setAttribute("aria-selected", String(isActive));
        panels[idx].hidden = !isActive;
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const nextIdx =
          event.key === "ArrowRight"
            ? (idx + 1) % tabs.length
            : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx]);
      });
    });
  }

  /* Chapter 02: Replay Live 7:00 AM WhatsApp Delivery + Staggered Reply */
  const replayWaBtn = document.getElementById("replay-wa-btn");
  const waReply = document.getElementById("wa-reply");
  let replyTimer = null;

  if (replayWaBtn && waReply) {
    replayWaBtn.addEventListener("click", () => {
      if (replyTimer) {
        clearTimeout(replyTimer);
        replyTimer = null;
      }
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        waReply.hidden = false;
        return;
      }
      waReply.hidden = true;
      replayWaBtn.textContent = "Sending 7:00 AM Greeting...";
      replyTimer = window.setTimeout(() => {
        waReply.hidden = false;
        replayWaBtn.textContent = "Send 7:00 AM Greeting";
        replyTimer = null;
      }, 650);
    });
  }

  /* Chapter 03: Live 6-Pill Parish Reports & Realistic Census Totals */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const registerListEl = document.getElementById("register-list");
  const censusViewTitleEl = document.getElementById("census-view-title");
  const censusBaptisedEl = document.getElementById("census-baptised");
  const censusNotBaptisedEl = document.getElementById("census-not-baptised");
  const censusMinistryEl = document.getElementById("census-ministry");
  const censusFamiliesEl = document.getElementById("census-families");

  function applyCensusFilter(filterKey) {
    const view = CENSUS_VIEWS[filterKey] || CENSUS_VIEWS.all;

    filterButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filterKey));
    });

    if (censusViewTitleEl) censusViewTitleEl.textContent = view.title;
    if (censusBaptisedEl) censusBaptisedEl.textContent = String(view.baptised);
    if (censusNotBaptisedEl) censusNotBaptisedEl.textContent = String(view.notBaptised);
    if (censusMinistryEl) censusMinistryEl.textContent = String(view.ministry);
    if (censusFamiliesEl) censusFamiliesEl.textContent = String(view.families);

    if (registerListEl) {
      registerListEl.textContent = "";
      view.samples.forEach((item) => {
        const li = document.createElement("li");
        li.className = "register-row";

        const nameSpan = document.createElement("span");
        nameSpan.className = "reg-name";
        nameSpan.textContent = item.name;

        const metaSpan = document.createElement("span");
        metaSpan.className = "reg-meta tabular";
        metaSpan.textContent = item.meta;

        li.appendChild(nameSpan);
        li.appendChild(metaSpan);
        registerListEl.appendChild(li);
      });
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCensusFilter(btn.dataset.filter || "all");
    });
  });

  /* Chapter 04: Collapsible 3-Step Easter Rollout Toggle */
  const rolloutToggleBtn = document.getElementById("rollout-toggle-btn");
  const rolloutPanel = document.getElementById("rollout-panel");
  const rolloutIndicator = document.getElementById("rollout-indicator");

  if (rolloutToggleBtn && rolloutPanel) {
    rolloutToggleBtn.addEventListener("click", () => {
      const isOpening = rolloutPanel.hidden;
      rolloutPanel.hidden = !isOpening;
      rolloutToggleBtn.setAttribute("aria-expanded", String(isOpening));
      if (rolloutIndicator) {
        rolloutIndicator.textContent = isOpening ? "−" : "+";
      }
    });
  }

  /* Initialise */
  syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "init");
  applyCensusFilter("all");
})();
