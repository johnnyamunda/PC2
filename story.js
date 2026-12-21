(() => {
  "use strict";

  const DEFAULT_PARISH = "St Joseph's Parish";
  const DEFAULT_PRIEST = "Fr Mthembu";
  const CANONICAL_URL = "https://johnnyamunda.github.io/PC2/";
  const DEMO_WHATSAPP_NUMBER = "27768750296";
  const DEMO_EMAIL = "john@laetare.co.za";
  const VARIANT = "PC2";

  /* Ad-blocker-proof ref code + fail-safe Umami event tracking */
  function cleanTag(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "")
      .slice(0, 24);
  }

  function parseTrackingContext() {
    let source = "";
    let campaign = "";
    try {
      const params = new URLSearchParams(window.location.search);
      source = cleanTag(params.get("utm_source") || params.get("src"));
      campaign = cleanTag(params.get("utm_campaign") || params.get("cmp"));
    } catch {
      /* ignore URL parsing issues */
    }
    const refCode = [VARIANT, source, campaign].filter(Boolean).join("-");
    return { variant: VARIANT, source, campaign, refCode };
  }

  const tracking = parseTrackingContext();

  function trackEvent(eventName, props = {}) {
    if (typeof window.umami === "undefined" || typeof window.umami.track !== "function") {
      return;
    }
    try {
      const payload = { variant: VARIANT };
      if (tracking.source) payload.source = tracking.source;
      if (tracking.campaign) payload.campaign = tracking.campaign;
      Object.assign(payload, props);
      window.umami.track(eventName, payload);
    } catch {
      /* ignore analytics errors */
    }
  }

  /* Realistic sample parish census dataset (480 parishioners across 162 families) */
  const CENSUS_VIEWS = {
    all: {
      title: "All Parishioners — 480 Members",
      denominator: 480,
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Female · Choir · Sec A",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Choir & Women's League",
        },
        {
          name: "Sipho Khumalo",
          meta: "Male · Lector · Sec A",
          detail: "Sec A · Wedding anniversary 22 April · Parish Council & Lector",
        },
        {
          name: "Siphesihle Ndlovu",
          meta: "Child (10) · Altar Server",
          detail: "Sec A · Baptised · Linked to Ndlovu Family (4 members)",
        },
        {
          name: "Lukas van der Merwe",
          meta: "Male · RCIA · Sec A",
          detail: "Sec A · Newcomer (Day 12 of 30-day priest reminder) · RCIA Easter preparation",
        },
      ],
    },
    male: {
      title: "Male Parishioners — 204 Members",
      denominator: 204,
      baptised: 188,
      notBaptised: 16,
      ministry: 48,
      families: 141,
      samples: [
        {
          name: "Sipho Khumalo",
          meta: "Baptised · Lector · Sec A",
          detail: "Sec A · Birthday 9 June · Serves at 08:30 Mass rotation",
        },
        {
          name: "Lukas van der Merwe",
          meta: "Not Baptised · RCIA · Sec A",
          detail: "Sec A · Newcomer (Day 12 of 30-day priest reminder) · Easter Vigil candidate",
        },
        {
          name: "Bongani Zulu",
          meta: "Baptised · Men's Guild · Sec B",
          detail: "Sec B · Men's Guild treasurer · Next birthday 3 May",
        },
        {
          name: "Aiden Naidoo",
          meta: "Baptised · Child (8) · Sec B",
          detail: "Sec B · Catechism Year 2 · Linked to Naidoo Family",
        },
      ],
    },
    female: {
      title: "Female Parishioners — 276 Members",
      denominator: 276,
      baptised: 254,
      notBaptised: 22,
      ministry: 76,
      families: 156,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Baptised · Choir · Sec A",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Choir & Women's League",
        },
        {
          name: "Priya Naidoo",
          meta: "Baptised · Choir · Sec B",
          detail: "Sec B · Organist & Choir · Linked to Naidoo Family (3 members)",
        },
        {
          name: "Nomsa Dlamini",
          meta: "Baptised · St Vincent de Paul",
          detail: "Sec B · Home visitation volunteer · 5 family members linked",
        },
        {
          name: "Zanele Mokoena",
          meta: "Not Baptised · RCIA · Sec B",
          detail: "Sec B · Newcomer (Day 8 of 30-day reminder) · Preparing for Baptism",
        },
      ],
    },
    children: {
      title: "Children (Under 18) — 118 Members",
      denominator: 118,
      baptised: 94,
      notBaptised: 24,
      ministry: 22,
      families: 68,
      samples: [
        {
          name: "Siphesihle Ndlovu",
          meta: "Age 10 · Altar Server · Baptised",
          detail: "Sec A · Next birthday 28 July · Parent contact verified on WhatsApp",
        },
        {
          name: "Aiden Naidoo",
          meta: "Age 8 · Catechism · Baptised",
          detail: "Sec B · First Holy Communion cohort 2027",
        },
        {
          name: "Lethabo Khumalo",
          meta: "Age 14 · Youth Choir · Baptised",
          detail: "Sec A · Confirmation preparation · Linked to Khumalo Family",
        },
        {
          name: "Mia van der Merwe",
          meta: "Age 5 · Infant Preparation",
          detail: "Sec A · Parents attending baptismal prep session 18 March",
        },
      ],
    },
    ministry: {
      title: "In Ministry — 124 Active Members",
      denominator: 124,
      baptised: 119,
      notBaptised: 5,
      ministry: 124,
      families: 89,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Choir & Women's League",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Active 6 years",
        },
        {
          name: "Sipho Khumalo",
          meta: "Parish Council & Lector",
          detail: "Sec A · Lector coordinator · Wedding anniversary 22 April",
        },
        {
          name: "Siphesihle Ndlovu",
          meta: "Altar Server · Sec A",
          detail: "Sec A · 10:00 Mass altar team · Linked to Ndlovu Family",
        },
        {
          name: "Nomsa Dlamini",
          meta: "St Vincent de Paul · Sec B",
          detail: "Sec B · Coordinates monthly parish food parcels",
        },
      ],
    },
    families: {
      title: "Registered Families — 162 Households (480 Members)",
      denominator: 480,
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        {
          name: "Ndlovu Family",
          meta: "4 members · Sec A · 2 in ministry",
          detail: "Sec A · Next family birthday: 14 March · WhatsApp & email verified",
        },
        {
          name: "Khumalo Family",
          meta: "3 members · Sec A · 2 in ministry",
          detail: "Sec A · Wedding anniversary: 22 April · Lector & Youth Choir",
        },
        {
          name: "Naidoo Family",
          meta: "3 members · Sec B · 1 in ministry",
          detail: "Sec B · Next family birthday: 19 May · Catechism parent linked",
        },
        {
          name: "Dlamini Family",
          meta: "5 members · Sec B · 1 in ministry",
          detail: "Sec B · Home visit logged 4 March · St Vincent de Paul",
        },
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
  const seenChapters = new Set();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const chId = entry.target.id;
            if (chId && !seenChapters.has(chId)) {
              seenChapters.add(chId);
              trackEvent("chapter_view", { chapter: chId });
            }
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

  /* Parish Personalisation Drawer + Three-Way Sync (Header, Chapter 02, Offer) */
  const parishInput = document.getElementById("parish-name");
  const priestInput = document.getElementById("priest-signature");
  const c2ParishInput = document.getElementById("c2-parish-name");
  const c2PriestInput = document.getElementById("c2-priest-signature");
  const offerParishInput = document.getElementById("offer-parish-name");
  const offerPriestInput = document.getElementById("offer-priest-signature");
  const toggleDrawerBtn = document.getElementById("toggle-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const contextDrawer = document.getElementById("context-drawer");
  const resetBtn = document.getElementById("reset-personalisation");

  const demoBtn = document.getElementById("cta-book-demo");
  const forwardBtn = document.getElementById("cta-forward-secretary");
  const emailLink = document.getElementById("cta-email-demo");
  const requestRefsBtn = document.getElementById("cta-request-refs");
  const requestRefsEmail = document.getElementById("cta-request-refs-email");

  const refsModal = document.getElementById("refs-modal");
  const openRefsBtn = document.getElementById("open-refs-btn");
  const closeRefsBtn = document.getElementById("close-refs-btn");
  const stickyOfferCta = document.querySelector(".sticky-claim-btn");
  let personaliseTracked = false;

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

  function getShareUrl() {
    const base =
      window.location.protocol === "https:" &&
      window.location.hostname !== "localhost"
        ? window.location.href.split("#")[0].split("?")[0]
        : CANONICAL_URL;
    return `${base}?utm_source=forward&utm_campaign=parish_share`;
  }

  function syncPersonalisation(rawParishValue, rawPriestValue, source) {
    if (source !== "top" && parishInput && priestInput) {
      parishInput.value = rawParishValue;
      priestInput.value = rawPriestValue;
    }
    if (source !== "chapter2" && c2ParishInput && c2PriestInput) {
      c2ParishInput.value = rawParishValue;
      c2PriestInput.value = rawPriestValue;
    }
    if (source !== "offer" && offerParishInput && offerPriestInput) {
      offerParishInput.value = rawParishValue;
      offerPriestInput.value = rawPriestValue;
    }

    const parish = rawParishValue.trim() || DEFAULT_PARISH;
    const priest = rawPriestValue.trim() || DEFAULT_PRIEST;

    if (
      source !== "init" &&
      source !== "reset" &&
      !personaliseTracked &&
      (parish !== DEFAULT_PARISH || priest !== DEFAULT_PRIEST)
    ) {
      personaliseTracked = true;
      trackEvent("personalise_used", { input_location: source });
    }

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
        `a 15-minute remote demo for ${parish} (${priest}). [Ref: ${tracking.refCode}]`;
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
        `and book a 15-minute remote demo for ${parish}.\n\nWarm regards,\n${priest}` +
        `\n\n[Ref: ${tracking.refCode}]`;
      emailLink.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    if (requestRefsBtn) {
      const refsMessage =
        `Good day Dr Nyamunda. Please share the full signed parish reference letters for ${parish} (${priest}). [Ref: ${tracking.refCode}]`;
      requestRefsBtn.href =
        `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(refsMessage)}`;
    }

    if (requestRefsEmail) {
      const subject = `Request for Signed Parish References — ${parish}`;
      const body =
        `Good day Dr Nyamunda,\n\nPlease share the full signed parish reference letters ` +
        `for the Pastoral Care System.\n\nWarm regards,\n${priest}\n${parish}` +
        `\n\n[Ref: ${tracking.refCode}]`;
      requestRefsEmail.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (parishInput && priestInput) {
    const onTopInput = () =>
      syncPersonalisation(parishInput.value, priestInput.value, "top");
    parishInput.addEventListener("input", onTopInput);
    priestInput.addEventListener("input", onTopInput);
  }

  if (c2ParishInput && c2PriestInput) {
    const onChapter2Input = () =>
      syncPersonalisation(c2ParishInput.value, c2PriestInput.value, "chapter2");
    c2ParishInput.addEventListener("input", onChapter2Input);
    c2PriestInput.addEventListener("input", onChapter2Input);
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

  /* Chapter 02: Replay 7:00 AM WhatsApp Send Animation */
  const waReplayBtn = document.getElementById("wa-replay-btn");
  const waTyping = document.getElementById("wa-typing");
  const waReply = document.getElementById("wa-reply");
  const waStatusText = document.getElementById("wa-status-text");
  let replyTimer = null;

  if (waReplayBtn && waTyping && waReply && waStatusText) {
    waReplayBtn.addEventListener("click", () => {
      trackEvent("wa_replay_clicked");
      if (replyTimer) {
        clearTimeout(replyTimer);
        replyTimer = null;
      }

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        waTyping.hidden = true;
        waReply.hidden = false;
        waReply.classList.remove("is-entering");
        waStatusText.textContent = "Delivered";
        return;
      }

      waReply.hidden = true;
      waReply.classList.add("is-entering");
      waTyping.hidden = false;
      waStatusText.textContent = "Sending…";

      replyTimer = window.setTimeout(() => {
        waTyping.hidden = true;
        waReply.hidden = false;
        waStatusText.textContent = "Delivered";
        requestAnimationFrame(() => {
          waReply.classList.remove("is-entering");
        });
        replyTimer = null;
      }, 650);
    });
  }

  /* Chapter 03: Filterable Census, Animated Proportion Bars & Expandable Pastoral Rows */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const registerListEl = document.getElementById("register-list");
  const censusViewTitleEl = document.getElementById("census-view-title");
  const censusBaptisedEl = document.getElementById("census-baptised");
  const censusNotBaptisedEl = document.getElementById("census-not-baptised");
  const censusMinistryEl = document.getElementById("census-ministry");
  const censusFamiliesEl = document.getElementById("census-families");
  const barBaptisedEl = document.getElementById("bar-baptised");
  const barBaptisedLabelEl = document.getElementById("bar-baptised-label");
  const barMinistryEl = document.getElementById("bar-ministry");
  const barMinistryLabelEl = document.getElementById("bar-ministry-label");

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

    const bapPct = Math.round((view.baptised / view.denominator) * 100);
    const minPct = Math.round((view.ministry / view.denominator) * 100);

    if (barBaptisedEl) barBaptisedEl.style.width = `${bapPct}%`;
    if (barBaptisedLabelEl) {
      barBaptisedLabelEl.textContent = `${bapPct}% (${view.baptised} / ${view.denominator})`;
    }
    if (barMinistryEl) barMinistryEl.style.width = `${minPct}%`;
    if (barMinistryLabelEl) {
      barMinistryLabelEl.textContent = `${minPct}% (${view.ministry} / ${view.denominator})`;
    }

    if (registerListEl) {
      registerListEl.textContent = "";
      view.samples.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "register-item";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "register-btn";
        const detailId = `reg-detail-${filterKey}-${idx}`;
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", detailId);

        const textWrap = document.createElement("span");
        textWrap.className = "reg-text";

        const nameSpan = document.createElement("span");
        nameSpan.className = "reg-name";
        nameSpan.textContent = item.name;

        const metaSpan = document.createElement("span");
        metaSpan.className = "reg-meta tabular";
        metaSpan.textContent = item.meta;

        textWrap.appendChild(nameSpan);
        textWrap.appendChild(metaSpan);

        const toggleSpan = document.createElement("span");
        toggleSpan.className = "reg-toggle";
        toggleSpan.setAttribute("aria-hidden", "true");
        toggleSpan.textContent = "+";

        btn.appendChild(textWrap);
        btn.appendChild(toggleSpan);

        const detailDiv = document.createElement("div");
        detailDiv.id = detailId;
        detailDiv.className = "register-detail";
        detailDiv.hidden = true;
        detailDiv.textContent = item.detail;

        btn.addEventListener("click", () => {
          const isExpanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!isExpanded));
          detailDiv.hidden = isExpanded;
          toggleSpan.textContent = isExpanded ? "+" : "−";
        });

        li.appendChild(btn);
        li.appendChild(detailDiv);
        registerListEl.appendChild(li);
      });
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterKey = btn.dataset.filter || "all";
      trackEvent("census_filter_clicked", { filter: filterKey });
      applyCensusFilter(filterKey);
    });
  });

  /* Chapter 04: Billing View Toggle */
  const billMonthlyBtn = document.getElementById("bill-monthly");
  const billAnnualBtn = document.getElementById("bill-annual");
  const billNoteEl = document.getElementById("bill-note");
  const timelinePriceChip = document.getElementById("timeline-price-chip");

  function setBillingView(mode) {
    const isAnnual = mode === "annual";
    if (billMonthlyBtn) billMonthlyBtn.setAttribute("aria-selected", String(!isAnnual));
    if (billAnnualBtn) billAnnualBtn.setAttribute("aria-selected", String(isAnnual));
    if (billNoteEl) {
      billNoteEl.textContent = isAnnual
        ? "Annual parish billing includes a discount on the R 399,00/mo rate—WhatsApp costs remain included. Ask during your 15-min demo."
        : "Month-to-month after your 2 free months. Automated birthday WhatsApp messages included.";
    }
    if (timelinePriceChip) {
      timelinePriceChip.textContent = isAnnual ? "Annual discount" : "R 399,00 / mo";
    }
  }

  if (billMonthlyBtn) {
    billMonthlyBtn.addEventListener("click", () => {
      trackEvent("billing_toggled", { plan: "monthly" });
      setBillingView("monthly");
    });
  }
  if (billAnnualBtn) {
    billAnnualBtn.addEventListener("click", () => {
      trackEvent("billing_toggled", { plan: "annual" });
      setBillingView("annual");
    });
  }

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

  /* Chapter 04: Optional Priest References Modal */
  function setRefsModalOpen(open) {
    if (!refsModal) return;
    refsModal.hidden = !open;
    document.body.classList.toggle("modal-open", open);
    if (open && closeRefsBtn) {
      closeRefsBtn.focus();
    } else if (!open && openRefsBtn) {
      openRefsBtn.focus();
    }
  }

  if (openRefsBtn) {
    openRefsBtn.addEventListener("click", () => {
      trackEvent("refs_modal_opened");
      setRefsModalOpen(true);
    });
  }
  if (stickyOfferCta) {
    stickyOfferCta.addEventListener("click", () => {
      trackEvent("sticky_offer_clicked");
    });
  }
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "whatsapp_demo" });
    });
  }
  if (emailLink) {
    emailLink.addEventListener("click", () => {
      trackEvent("cta_click", { action: "email_demo" });
    });
  }
  if (forwardBtn) {
    forwardBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "forward_secretary" });
    });
  }
  if (requestRefsBtn) {
    requestRefsBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "whatsapp_refs" });
    });
  }
  if (requestRefsEmail) {
    requestRefsEmail.addEventListener("click", () => {
      trackEvent("cta_click", { action: "email_refs" });
    });
  }
  if (closeRefsBtn) {
    closeRefsBtn.addEventListener("click", () => setRefsModalOpen(false));
  }
  if (refsModal) {
    refsModal.addEventListener("click", (event) => {
      if (event.target === refsModal) {
        setRefsModalOpen(false);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && refsModal && !refsModal.hidden) {
      setRefsModalOpen(false);
    }
  });

  /* Initialise */
  syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "init");
  applyCensusFilter("all");
  setBillingView("monthly");
})();
