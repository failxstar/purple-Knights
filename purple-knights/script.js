/* ==========================================================================
   PURPLE KNIGHTS — High-Graphics Event Entertainment Logic
   Vanilla JS, Zero External Dependencies, Zero Browser Storage
   ========================================================================== */

(() => {
  "use strict";

  /**
   * Public Purple Knights booking phone / WhatsApp number sourced from
   * @_purple.knights_ Instagram bio & 2026-27 booking poster (7604857574).
   */
  const WHATSAPP_NUMBER = "917604857574";
  const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/_purple.knights_/";

  const PAGE_ORDER = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "how-it-works", label: "How It Works" },
    { id: "build-package", label: "Build Your Package" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" }
  ];

  const HERO_SLIDES = [
    {
      src: "assets/chenda-outdoor.jpg",
      tag: "01 • KERALA CHENDA MELAM",
      caption: "Traditional Percussion & Grand Wedding Entries",
      alt: "Purple Knights Kerala Chenda Melam performers outdoors"
    },
    {
      src: "assets/dj-console.jpg",
      tag: "02 • DJ & FUSION",
      caption: "High-Voltage DJ Sets & Colorful Stage Lighting",
      alt: "Purple Knights DJ console and stage lighting setup"
    },
    {
      src: "assets/teddy-mascot.jpg",
      tag: "03 • 12FT TEDDY & MASCOT SHOWS",
      caption: "Showstopping Purple Mascots for Crowd Energy",
      alt: "Purple Knights giant purple teddy mascot performing live"
    },
    {
      src: "assets/car-surprise.jpg",
      tag: "04 • CAR SURPRISE PACKAGES",
      caption: "Illuminated Trunk Reveals with Balloons & Fairy Lights",
      alt: "Purple Knights decorated anniversary car surprise boot"
    },
    {
      src: "assets/catering-feast.jpg",
      tag: "05 • EVENT CATERING",
      caption: "Traditional Banana-Leaf Feasts & Wedding Hospitality",
      alt: "Traditional South Indian banana-leaf catering feast with biryani, starters, curries and sweets"
    }
  ];

  const SERVICES = [
    {
      id: "chenda-melam",
      number: "01",
      title: "Kerala Chenda Melam",
      description:
        "Traditional Kerala percussion performances for weddings, temple processions, college events and grand entrances.",
      imageSrc: "assets/chenda-outdoor.jpg",
      imageAlt: "Four Purple Knights drummers playing Kerala Chenda Melam outdoors"
    },
    {
      id: "dj-fusion",
      number: "02",
      title: "DJ & Fusion",
      description:
        "Energetic DJ sets and live Chenda Melam fusion performances blending traditional rhythm with club-grade beats and lighting.",
      imageSrc: "assets/dj-console.jpg",
      imageAlt: "Purple Knights DJ console with vibrant LED lighting"
    },
    {
      id: "mascot-shows",
      number: "03",
      title: "Mascot & Teddy Shows",
      description:
        "12-feet purple teddy mascot and costumed character entertainment bringing excitement to birthdays, weddings and street celebrations.",
      imageSrc: "assets/teddy-mascot.jpg",
      imageAlt: "Purple Knights giant purple mascot surrounded by celebration confetti"
    },
    {
      id: "car-surprise",
      number: "04",
      title: "Car Surprise Packages",
      description:
        "Custom decorated surprise car trunk setups with fairy lights, metallic balloons, banners and celebration hampers.",
      imageSrc: "assets/car-surprise.jpg",
      imageAlt: "Car trunk decorated with gold Happy Anniversary banner and balloons"
    },
    {
      id: "catering",
      number: "05",
      title: "Catering",
      description:
        "Traditional South Indian banana-leaf feasts, biryani spreads and full event catering arrangements for weddings and celebrations.",
      imageSrc: "assets/catering-feast.jpg",
      imageAlt: "Traditional South Indian banana-leaf catering feast with biryani, starters, curries and sweets",
      todoLabel: "Catering menu & pricing confirmed on enquiry"
    }
  ];

  const GALLERY_ITEMS = [
    {
      title: "Kerala Chenda Melam Grand Entry",
      mediaType: "Reels",
      filterCategory: "Chenda Melam",
      category: "Chenda Melam",
      imageSrc: "assets/chenda-outdoor.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/Dg7EZ_0RTEk/",
      description: "Live outdoor Kerala Chenda Melam performance across Trichy celebrations.",
      alt: "Purple Knights Kerala Chenda Melam troupe performing outdoors"
    },
    {
      title: "Courtyard Percussion Troupe",
      mediaType: "Reels",
      filterCategory: "Chenda Melam",
      category: "Chenda Melam",
      imageSrc: "assets/chenda-courtyard.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DfxXqteSeoR/",
      description: "Five-member synchronized Chenda Melam formation for traditional welcomes.",
      alt: "Five Chenda drummers performing in courtyard formation"
    },
    {
      title: "DJ Console & LED Light Rig",
      mediaType: "Reels",
      filterCategory: "DJ & Fusion",
      category: "DJ & Fusion",
      imageSrc: "assets/dj-console.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgASWTJyhAO/",
      description: "Custom DJ console and dynamic lighting rig built for high-energy dance floors.",
      alt: "DJ booth with boombox panel and overhead LED stage lights"
    },
    {
      title: "Indoor Hall DJ + Chenda Fusion",
      mediaType: "Reels",
      filterCategory: "DJ & Fusion",
      category: "DJ & Fusion",
      imageSrc: "assets/dj-chenda-hall.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/Dg3zOLmR5kO/",
      description: "Traditional drummers teamed up with colorful DJ lighting inside a wedding hall.",
      alt: "Chenda performers inside an illuminated wedding reception hall"
    },
    {
      title: "12ft Purple Mascot Night Show",
      mediaType: "Reels",
      filterCategory: "Mascot & Teddy",
      category: "Mascot & Teddy",
      imageSrc: "assets/teddy-mascot.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgVQk5vyQ81/",
      description: "Giant purple mascot entertaining crowds at night with confetti and music.",
      alt: "Giant purple mascot dancing in celebration confetti"
    },
    {
      title: "Anniversary Car Trunk Surprise",
      mediaType: "Reels",
      filterCategory: "Car Surprise",
      category: "Car Surprise",
      imageSrc: "assets/car-surprise.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgidohvzBVb/",
      description: "Warm fairy-light car boot surprise with gold banner and purple-gold balloons.",
      alt: "Decorated open car boot with Happy Anniversary banner and balloons"
    },
    {
      title: "Traditional Banana-Leaf Catering Feast",
      mediaType: "Photo",
      filterCategory: "Catering",
      category: "Catering",
      imageSrc: "assets/catering-feast.jpg",
      mediaUrl: INSTAGRAM_PROFILE_URL,
      description: "Complete South Indian wedding & event banana-leaf spread with biryani, starters, parotta, curries and sweets.",
      alt: "Traditional South Indian banana-leaf catering feast"
    },
    {
      title: "Festival Street Celebration",
      mediaType: "Reels",
      filterCategory: "Events & Posters",
      category: "Events & Posters",
      imageSrc: "assets/festival-crowd.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DdbfHQqSoi_/",
      description: "High-energy Vinayagar Chaturthi street celebration with music and crowd dance.",
      alt: "Crowd celebrating under festival lights with Purple Knights"
    },
    {
      title: "Chenda + 12ft Teddy Combo Offer",
      mediaType: "Post",
      filterCategory: "Events & Posters",
      category: "Events & Posters",
      imageSrc: "assets/poster-combo.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/p/DgcjDcMxXwB/",
      description: "Featured Purple Knights combo poster pairing 6-member Chenda Melam and 12ft Teddy Show.",
      alt: "Purple Knights special offer poster for Chenda Melam and 12ft Teddy Show"
    },
    {
      title: "2026-27 Bookings Open Poster",
      mediaType: "Post",
      filterCategory: "Events & Posters",
      category: "Events & Posters",
      imageSrc: "assets/poster-2026-27.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/p/De5Vb29y2Vy/",
      description: "Official Purple Knights crest poster for 2026-27 event bookings across Tamil Nadu.",
      alt: "Purple Knights 2026-27 bookings open poster with knight helmet emblem"
    }
  ];

  const selectedServiceIds = new Set();
  let activeFilter = "all";
  let currentSlideIndex = 0;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function formatWhatsAppUrl(messageText) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  }

  function initCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initStickyHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ========================================================================
     Ambient Stage Canvas Particle FX
     ======================================================================== */
  function initStageCanvasFX() {
    const canvas = document.getElementById("stage-fx-canvas");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    const particles = [];
    const particleCount = reduced ? 24 : 52;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        const isGold = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: isGold ? 1.2 + Math.random() * 2.1 : 1.4 + Math.random() * 2.8,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.25 - Math.random() * 0.45,
          alpha: 0.2 + Math.random() * 0.55,
          color: isGold ? "245, 197, 66" : i % 2 === 0 ? "168, 85, 247" : "217, 70, 239"
        });
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
    };

    resize();
    seedParticles();
    drawFrame();

    window.addEventListener("resize", () => {
      resize();
      seedParticles();
      if (reduced) drawFrame();
    });

    if (!reduced) {
      const tick = () => {
        drawFrame();
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    }
  }

  /* ========================================================================
     Hero Interactive Photo Stage & 3D Tilt
     ======================================================================== */
  function initHeroStageShowcase() {
    const imgEl = document.getElementById("stage-active-photo");
    const tagEl = document.getElementById("stage-slide-tag");
    const captionEl = document.getElementById("stage-slide-caption");
    const dotsContainer = document.getElementById("stage-slide-dots");
    const stageDeck = document.getElementById("hero-stage");

    if (imgEl && dotsContainer && HERO_SLIDES.length > 0) {
      dotsContainer.innerHTML = "";
      const dotButtons = HERO_SLIDES.map((slide, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `stage-dot-btn${idx === 0 ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(idx === 0));
        btn.setAttribute("aria-label", slide.tag);
        btn.addEventListener("click", () => {
          showSlide(idx);
          restartAutoAdvance();
        });
        dotsContainer.appendChild(btn);
        return btn;
      });

      const showSlide = (index) => {
        currentSlideIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
        const slide = HERO_SLIDES[currentSlideIndex];

        if (!prefersReducedMotion()) {
          imgEl.classList.add("is-swapping");
          window.setTimeout(() => {
            imgEl.src = slide.src;
            imgEl.alt = slide.alt;
            imgEl.classList.remove("is-swapping");
          }, 180);
        } else {
          imgEl.src = slide.src;
          imgEl.alt = slide.alt;
        }

        if (tagEl) tagEl.textContent = slide.tag;
        if (captionEl) captionEl.textContent = slide.caption;

        dotButtons.forEach((btn, idx) => {
          const active = idx === currentSlideIndex;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
      };

      let autoTimer = null;
      const restartAutoAdvance = () => {
        if (autoTimer) window.clearInterval(autoTimer);
        if (!prefersReducedMotion()) {
          autoTimer = window.setInterval(() => showSlide(currentSlideIndex + 1), 4200);
        }
      };

      restartAutoAdvance();
    }

    if (stageDeck && !prefersReducedMotion()) {
      const hasFinePointer =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(pointer: fine)").matches;
      const hero = stageDeck.closest(".hero");
      if (hasFinePointer && hero) {
        hero.addEventListener("pointermove", (event) => {
          const rect = hero.getBoundingClientRect();
          const rx = (event.clientX - rect.left) / rect.width - 0.5;
          const ry = (event.clientY - rect.top) / rect.height - 0.5;
          stageDeck.style.transform = `rotateX(${(4 - ry * 8).toFixed(2)}deg) rotateY(${(-6 + rx * 10).toFixed(2)}deg)`;
        });
        hero.addEventListener("pointerleave", () => {
          stageDeck.style.transform = "rotateX(4deg) rotateY(-6deg)";
        });
      }
    }
  }

  /* ========================================================================
     Multi-View Page Router (Home Scroll Overview vs Dedicated Single Pages)
     ======================================================================== */
  function isValidPage(pageId) {
    return PAGE_ORDER.some((p) => p.id === pageId);
  }

  function setActivePage(pageId, options = {}) {
    const targetPage = isValidPage(pageId) ? pageId : "home";
    const { updateHash = true, scrollTop = true } = options;

    document.body.dataset.activePage = targetPage;

    // Update top nav, mobile drawer, and bottom dock active states
    document.querySelectorAll("[data-route]").forEach((link) => {
      const isMatch = link.getAttribute("data-route") === targetPage;
      if (
        link.classList.contains("nav-link") ||
        link.classList.contains("mobile-nav-link") ||
        link.classList.contains("dock-item")
      ) {
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    const subbar = document.getElementById("page-subbar");
    const subbarTitle = document.getElementById("page-subbar-title");
    const pager = document.getElementById("single-page-pager");
    const pagerNextBtn = document.getElementById("pager-next-btn");

    const isHome = targetPage === "home";
    if (subbar) subbar.hidden = isHome;
    if (pager) pager.hidden = isHome;

    if (!isHome) {
      const idx = PAGE_ORDER.findIndex((p) => p.id === targetPage);
      const currentMeta = PAGE_ORDER[idx];
      const nextMeta = PAGE_ORDER[idx + 1] || PAGE_ORDER[1];
      if (subbarTitle && currentMeta) {
        subbarTitle.textContent = currentMeta.label;
      }
      if (pagerNextBtn && nextMeta) {
        pagerNextBtn.href = `#${nextMeta.id}`;
        pagerNextBtn.setAttribute("data-route", nextMeta.id);
        pagerNextBtn.textContent = `Next: ${nextMeta.label} →`;
      }

      // Immediately make visible any reveal blocks inside the active dedicated page
      const activeSection = document.querySelector(`.page-section[data-page-section="${targetPage}"]`);
      if (activeSection) {
        activeSection.querySelectorAll("[data-reveal], #services-grid").forEach((el) => {
          el.classList.add("is-visible");
        });
      }
    }

    if (updateHash) {
      const desiredHash = `#${targetPage}`;
      if (window.location.hash !== desiredHash) {
        window.history.pushState(null, "", desiredHash);
      }
    }

    if (scrollTop) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    }
  }

  function initPageRouter() {
    document.addEventListener("click", (event) => {
      const routeLink = event.target.closest("[data-route]");
      if (routeLink) {
        event.preventDefault();
        const route = routeLink.getAttribute("data-route");
        setActivePage(route, { updateHash: true, scrollTop: true });
        return;
      }

      const scrollOrRoute = event.target.closest("[data-scroll-or-route]");
      if (scrollOrRoute) {
        event.preventDefault();
        const target = scrollOrRoute.getAttribute("data-scroll-or-route");
        if (document.body.dataset.activePage === "home") {
          const targetSection = document.getElementById(target);
          if (targetSection) {
            targetSection.scrollIntoView({
              behavior: prefersReducedMotion() ? "auto" : "smooth",
              block: "start"
            });
          }
        } else {
          setActivePage(target, { updateHash: true, scrollTop: true });
        }
      }
    });

    const syncFromHash = () => {
      const hashPage = window.location.hash.replace(/^#/, "");
      if (isValidPage(hashPage)) {
        setActivePage(hashPage, { updateHash: false, scrollTop: true });
      } else {
        setActivePage("home", { updateHash: false, scrollTop: false });
      }
    };

    window.addEventListener("hashchange", syncFromHash);
    syncFromHash();
  }

  /* ========================================================================
     Mobile Drawer
     ======================================================================== */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("drawer-close-btn");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (!toggleBtn || !drawer) return;

    const closeTargets = drawer.querySelectorAll("[data-drawer-close], .mobile-nav-link");
    let closeTimer = null;

    const openDrawer = () => {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Close navigation menu");
      document.body.style.overflow = "hidden";

      window.requestAnimationFrame(() => {
        drawer.classList.add("is-open");
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeDrawer = (restoreFocus = true) => {
      if (drawer.hidden) return;
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open navigation menu");
      document.body.style.overflow = "";

      const finishHide = () => {
        drawer.hidden = true;
        if (restoreFocus) toggleBtn.focus();
      };

      if (prefersReducedMotion()) {
        finishHide();
      } else {
        closeTimer = window.setTimeout(finishHide, 280);
      }
    };

    toggleBtn.addEventListener("click", () => {
      if (toggleBtn.getAttribute("aria-expanded") === "true") {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeDrawer(true));
    }

    closeTargets.forEach((target) => {
      target.addEventListener("click", () => {
        const isRoute = target.hasAttribute("data-route");
        closeDrawer(!isRoute);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer(true);
      }
    });
  }

  /* ========================================================================
     Services & Package Builder Synchronization
     ======================================================================== */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    grid.innerHTML = "";

    SERVICES.forEach((service, index) => {
      const card = document.createElement("article");
      card.className = "service-card";
      card.dataset.serviceId = service.id;
      card.style.setProperty("--stagger-index", String(index));

      const media = document.createElement("div");
      media.className = "service-media";

      const numPill = document.createElement("span");
      numPill.className = "service-number-pill";
      numPill.textContent = service.number;
      media.appendChild(numPill);

      if (service.imageSrc) {
        const img = document.createElement("img");
        img.className = "service-media-img";
        img.src = service.imageSrc;
        img.alt = service.imageAlt;
        media.appendChild(img);
      } else {
        const cateringArt = document.createElement("div");
        cateringArt.className = "service-catering-art";
        cateringArt.innerHTML =
          '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">' +
          '<path d="M32 16C19.8 16 10 25.4 10 37H54C54 25.4 44.2 16 32 16Z" stroke="currentColor" stroke-width="2.4"/>' +
          '<circle cx="32" cy="12" r="3" stroke="currentColor" stroke-width="2.2"/>' +
          '<path d="M8 43H56" stroke="#a855f7" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M16 49H48" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
          "</svg>";
        media.appendChild(cateringArt);
      }

      const overlay = document.createElement("div");
      overlay.className = "service-media-overlay";
      media.appendChild(overlay);

      const content = document.createElement("div");
      content.className = "service-content";

      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "service-title";
      title.textContent = service.title;

      const desc = document.createElement("p");
      desc.className = "service-desc";
      desc.textContent = service.description;

      copy.append(title, desc);

      if (service.todoLabel) {
        const wrap = document.createElement("div");
        wrap.className = "service-todo-wrap";
        const badge = document.createElement("span");
        badge.className = "info-pill-gold";
        badge.textContent = service.todoLabel;
        wrap.appendChild(badge);
        copy.appendChild(wrap);
      }

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "service-select-btn";
      selectBtn.dataset.selectService = service.id;
      selectBtn.setAttribute("aria-pressed", "false");
      selectBtn.textContent = "Add to Event Package";

      selectBtn.addEventListener("click", () => {
        toggleServiceSelection(service.id);
      });

      content.append(copy, selectBtn);
      card.append(media, content);
      grid.appendChild(card);
    });
  }

  function renderServiceCheckboxes() {
    const container = document.getElementById("service-checkbox-grid");
    if (!container) return;

    container.innerHTML = "";

    SERVICES.forEach((service) => {
      const label = document.createElement("label");
      label.className = "service-option";
      label.dataset.optionService = service.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "services";
      checkbox.value = service.id;
      checkbox.id = `service-checkbox-${service.id}`;

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selectedServiceIds.add(service.id);
        } else {
          selectedServiceIds.delete(service.id);
        }
        syncServiceSelectionUI();
      });

      const body = document.createElement("span");
      body.className = "service-option-body";

      const code = document.createElement("span");
      code.className = "service-option-code";
      code.textContent = `EXPERIENCE ${service.number}`;

      const title = document.createElement("span");
      title.className = "service-option-title";
      title.textContent = service.title;

      body.append(code, title);
      label.append(checkbox, body);
      container.appendChild(label);
    });
  }

  function toggleServiceSelection(serviceId) {
    if (selectedServiceIds.has(serviceId)) {
      selectedServiceIds.delete(serviceId);
    } else {
      selectedServiceIds.add(serviceId);
    }
    syncServiceSelectionUI();
  }

  function syncServiceSelectionUI() {
    document.querySelectorAll(".service-card[data-service-id]").forEach((card) => {
      const id = card.dataset.serviceId;
      const isSelected = selectedServiceIds.has(id);
      card.classList.toggle("is-selected", isSelected);

      const btn = card.querySelector("[data-select-service]");
      if (btn) {
        btn.setAttribute("aria-pressed", String(isSelected));
        btn.textContent = isSelected ? "Added to Package ✓" : "Add to Event Package";
      }
    });

    document.querySelectorAll(".service-option[data-option-service]").forEach((option) => {
      const id = option.dataset.optionService;
      const isSelected = selectedServiceIds.has(id);
      option.classList.toggle("is-checked", isSelected);

      const checkbox = option.querySelector('input[type="checkbox"]');
      if (checkbox) checkbox.checked = isSelected;
    });

    updatePackageSummary();
  }

  function updatePackageSummary() {
    const countBadge = document.getElementById("selected-count-badge");
    const emptyState = document.getElementById("summary-empty-state");
    const selectedList = document.getElementById("summary-selected-list");
    const toast = document.getElementById("selection-toast");
    const toastText = document.getElementById("toast-count-text");

    const selectedServices = SERVICES.filter((s) => selectedServiceIds.has(s.id));
    const count = selectedServices.length;
    const countLabel = count === 1 ? "1 service selected" : `${count} services selected`;

    if (countBadge) countBadge.textContent = countLabel;

    if (toast && toastText) {
      toast.hidden = count === 0;
      toastText.textContent = countLabel;
    }

    if (emptyState && selectedList) {
      if (count === 0) {
        emptyState.hidden = false;
        selectedList.hidden = true;
        selectedList.innerHTML = "";
      } else {
        emptyState.hidden = true;
        selectedList.hidden = false;
        selectedList.innerHTML = "";

        selectedServices.forEach((service) => {
          const item = document.createElement("li");
          const nameSpan = document.createElement("span");
          nameSpan.textContent = service.title;
          const numSpan = document.createElement("span");
          numSpan.className = "summary-pill-num";
          numSpan.textContent = service.number;
          item.append(nameSpan, numSpan);
          selectedList.appendChild(item);
        });
      }
    }
  }

  /* ========================================================================
     Gallery + Category Filters + Lightbox Modal
     ======================================================================== */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = "";

    const filtered =
      activeFilter === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.filterCategory === activeFilter);

    filtered.forEach((item) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "gallery-tile";
      tile.setAttribute("aria-label", `Preview ${item.title} (${item.category})`);

      const visual = document.createElement("div");
      visual.className = "gallery-visual";

      const img = document.createElement("img");
      img.src = item.imageSrc;
      img.alt = item.alt;
      visual.appendChild(img);

      const overlay = document.createElement("div");
      overlay.className = "gallery-overlay";

      const topBar = document.createElement("div");
      topBar.className = "gallery-tile-top";
      const badge = document.createElement("span");
      badge.className = "reel-badge";
      badge.textContent = item.mediaType;
      topBar.appendChild(badge);

      const playIndicator = document.createElement("span");
      playIndicator.className = "gallery-play-indicator";
      playIndicator.setAttribute("aria-hidden", "true");
      playIndicator.innerHTML =
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">' +
        '<path d="M8.5 6.5L18.5 12L8.5 17.5V6.5Z"/>' +
        "</svg>";

      const bottomBar = document.createElement("div");
      bottomBar.className = "gallery-tile-bottom";

      const cat = document.createElement("span");
      cat.className = "gallery-category";
      cat.textContent = item.category;

      const title = document.createElement("h3");
      title.className = "gallery-title";
      title.textContent = item.title;

      const cta = document.createElement("span");
      cta.className = "gallery-cta-text";
      cta.textContent = "Preview & Watch on Instagram →";

      bottomBar.append(cat, title, cta);
      tile.append(visual, overlay, topBar, playIndicator, bottomBar);

      tile.addEventListener("click", () => openLightbox(item));
      grid.appendChild(tile);
    });
  }

  function initGalleryFilters() {
    const filterBar = document.getElementById("gallery-filters");
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll("[data-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderGallery();
      });
    });
  }

  let lastFocusedBeforeLightbox = null;

  function openLightbox(item) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const category = document.getElementById("lightbox-category");
    const title = document.getElementById("lightbox-title");
    const desc = document.getElementById("lightbox-desc");
    const igLink = document.getElementById("lightbox-ig-link");
    const closeBtn = document.getElementById("lightbox-close-btn");

    if (!modal || !img || !title) return;

    lastFocusedBeforeLightbox = document.activeElement;
    img.src = item.imageSrc;
    img.alt = item.alt;
    if (category) category.textContent = `${item.category} • ${item.mediaType}`;
    title.textContent = item.title;
    if (desc) desc.textContent = item.description;
    if (igLink) igLink.href = item.mediaUrl || INSTAGRAM_PROFILE_URL;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
      lastFocusedBeforeLightbox.focus();
    }
  }

  function initLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    const closeBtn = document.getElementById("lightbox-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeLightbox();
      }
    });
  }

  /* ========================================================================
     Package Form Validation & WhatsApp Generation
     ======================================================================== */
  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function buildEnquiryMessage({
    name,
    phone,
    eventDate,
    eventLocation,
    services,
    additionalMessage
  }) {
    const selectedText =
      services.length > 0
        ? services.map((s) => `- ${s.title}`).join("\n")
        : "- Not specified yet (would like guidance)";

    const lines = [
      "Hello Purple Knights Team,",
      "I would like to enquire about an event entertainment package.",
      "",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Event Date: ${eventDate || "Not decided yet"}`,
      `Event Location: ${eventLocation || "Trichy / Perambalur (to be confirmed)"}`,
      "",
      "Selected Services:",
      selectedText
    ];

    if (additionalMessage) {
      lines.push("", `Additional Details:\n${additionalMessage}`);
    }

    lines.push("", "Please share availability and arrangement details.");
    return lines.join("\n");
  }

  function initPackageBuilder() {
    const form = document.getElementById("package-form");
    if (!form) return;

    const nameInput = document.getElementById("customer-name");
    const phoneInput = document.getElementById("customer-phone");
    const dateInput = document.getElementById("event-date");
    const locationInput = document.getElementById("event-location");
    const messageInput = document.getElementById("event-message");

    const nameError = document.getElementById("customer-name-error");
    const phoneError = document.getElementById("customer-phone-error");
    const bannerError = document.getElementById("form-error-banner");

    const summaryLocation = document.getElementById("summary-location");
    const summaryDate = document.getElementById("summary-date");
    const whatsappResult = document.getElementById("whatsapp-result");
    const whatsappFallback = document.getElementById("whatsapp-fallback-link");

    if (locationInput && summaryLocation) {
      locationInput.addEventListener("input", () => {
        summaryLocation.textContent =
          locationInput.value.trim() || "Trichy / Perambalur (Not specified)";
      });
    }

    if (dateInput && summaryDate) {
      dateInput.addEventListener("input", () => {
        summaryDate.textContent = dateInput.value || "Not selected yet";
      });
    }

    if (nameInput && nameError) {
      nameInput.addEventListener("input", () => {
        if (nameInput.value.trim()) setFieldError(nameInput, nameError, "");
      });
    }

    if (phoneInput && phoneError) {
      phoneInput.addEventListener("input", () => {
        if (phoneInput.value.replace(/\D/g, "").length >= 7) {
          setFieldError(phoneInput, phoneError, "");
        }
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const rawName = nameInput ? nameInput.value.trim() : "";
      const rawPhone = phoneInput ? phoneInput.value.trim() : "";
      const phoneDigits = rawPhone.replace(/\D/g, "");
      const eventDate = dateInput ? dateInput.value.trim() : "";
      const eventLocation = locationInput ? locationInput.value.trim() : "";
      const additionalMessage = messageInput ? messageInput.value.trim() : "";

      const errors = [];

      if (!rawName) {
        setFieldError(nameInput, nameError, "Please enter your name.");
        errors.push("Customer Name");
      } else {
        setFieldError(nameInput, nameError, "");
      }

      if (!rawPhone) {
        setFieldError(phoneInput, phoneError, "Please enter your phone or WhatsApp number.");
        errors.push("Phone / WhatsApp Number");
      } else if (phoneDigits.length < 7) {
        setFieldError(phoneInput, phoneError, "Please enter a valid phone number (at least 7 digits).");
        errors.push("Valid Phone Number");
      } else {
        setFieldError(phoneInput, phoneError, "");
      }

      if (errors.length > 0) {
        if (bannerError) {
          bannerError.hidden = false;
          bannerError.textContent = `Please complete the required details (${errors.join(", ")}) before preparing your WhatsApp enquiry.`;
        }
        if (!rawName && nameInput) nameInput.focus();
        else if (phoneInput) phoneInput.focus();
        return;
      }

      if (bannerError) {
        bannerError.hidden = true;
        bannerError.textContent = "";
      }

      const selectedServices = SERVICES.filter((s) => selectedServiceIds.has(s.id));
      const enquiryMessage = buildEnquiryMessage({
        name: rawName,
        phone: rawPhone,
        eventDate,
        eventLocation,
        services: selectedServices,
        additionalMessage
      });

      const whatsappUrl = formatWhatsAppUrl(enquiryMessage);
      if (whatsappFallback) whatsappFallback.href = whatsappUrl;
      if (whatsappResult) whatsappResult.hidden = false;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  function initContactLinks() {
    const btn = document.getElementById("contact-whatsapp-btn");
    if (btn) {
      btn.href = formatWhatsAppUrl(
        "Hello Purple Knights Team, I would like to enquire about event entertainment for an upcoming celebration."
      );
    }
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll("[data-reveal], #services-grid");
    if (targets.length === 0) return;

    if (prefersReducedMotion() || typeof window.IntersectionObserver !== "function") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function init() {
    initCurrentYear();
    initStickyHeader();
    initStageCanvasFX();
    initHeroStageShowcase();
    initMobileDrawer();
    renderServices();
    renderServiceCheckboxes();
    syncServiceSelectionUI();
    renderGallery();
    initGalleryFilters();
    initLightbox();
    initPackageBuilder();
    initContactLinks();
    initScrollReveals();
    initPageRouter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
