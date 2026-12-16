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

  /**
   * Google Analytics 4 (GA4) Measurement ID & Google Tag Manager Container ID.
   * Initialized once per page load via official Google scripts with Consent Mode v2.
   */
  const GA4_MEASUREMENT_ID = "G-53Y386FF3J";
  const GTM_CONTAINER_ID = "GTM-WXGK2ZDD";
  const CONSENT_COOKIE_NAME = "pk_analytics_consent";
  const PII_PARAM_KEYS = new Set([
    "name",
    "customerName",
    "customer_name",
    "phone",
    "customerPhone",
    "customer_phone",
    "email",
    "message",
    "eventMessage",
    "additional_message"
  ]);
  let analyticsConsentState = "denied";
  let hasExplicitConsentChoice = false;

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
      tag: "03 • ALL TEDDY & MASCOT VARIETIES",
      caption: "All Types of Teddy & Mascots Arranged (12ft Giant Teddy & More)",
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
      detailUrl: "kerala-chenda-melam.html",
      description:
        "Traditional Kerala percussion performances for weddings, temple processions, college events and grand entrances.",
      imageSrc: "assets/chenda-outdoor.jpg",
      imageAlt: "Four Purple Knights drummers playing Kerala Chenda Melam outdoors"
    },
    {
      id: "dj-fusion",
      number: "02",
      title: "DJ & Fusion",
      detailUrl: "dj-fusion.html",
      description:
        "Energetic DJ sets and live Chenda Melam fusion performances blending traditional rhythm with club-grade beats and lighting.",
      imageSrc: "assets/dj-console.jpg",
      imageAlt: "Purple Knights DJ console with vibrant LED lighting"
    },
    {
      id: "mascot-shows",
      number: "03",
      title: "Mascot & Teddy Shows",
      detailUrl: "teddy-mascot-shows.html",
      description:
        "All types and varieties of Teddy Bears and Mascot characters can be arranged—including our signature 12ft Giant Purple Teddy and custom character costumes for birthdays, weddings and grand events.",
      imageSrc: "assets/teddy-mascot.jpg",
      imageAlt: "Purple Knights giant purple mascot surrounded by celebration confetti",
      todoLabel: "All Teddy & Mascot Varieties Available"
    },
    {
      id: "car-surprise",
      number: "04",
      title: "Car Surprise Packages",
      detailUrl: "car-surprise.html",
      description:
        "Custom decorated surprise car trunk setups with fairy lights, metallic balloons, banners and celebration hampers.",
      imageSrc: "assets/car-surprise.jpg",
      imageAlt: "Car trunk decorated with gold Happy Anniversary banner and balloons"
    },
    {
      id: "catering",
      number: "05",
      title: "Catering",
      detailUrl: "catering-service.html",
      description:
        "Traditional South Indian banana-leaf feasts, biryani spreads and full event catering arrangements for weddings and celebrations.",
      imageSrc: "assets/catering-feast.jpg",
      imageAlt: "Traditional South Indian banana-leaf catering feast with biryani, starters, curries and sweets",
      todoLabel: "Catering menu & pricing confirmed on enquiry"
    }
  ];

  const GALLERY_ITEMS = [
    // --- Car Surprise Videos (5 Reels) ---
    {
      title: "Car Surprise Grand Reveal (Viral Reel)",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise"],
      category: "Car Surprise",
      imageSrc: "assets/reels/DehbHXAyhnP.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DehbHXAyhnP/",
      embedUrl: "https://www.instagram.com/reel/DehbHXAyhnP/embed/",
      description: "Pinned Purple Knights Car Surprise Reel featuring grand balloon & fairy-light trunk reveal.",
      alt: "Car Surprise Grand Reveal Reel from Purple Knights Instagram"
    },
    {
      title: "Anniversary Car Trunk Surprise",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise"],
      category: "Car Surprise",
      imageSrc: "assets/car-surprise.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgidohvzBVb/",
      embedUrl: "https://www.instagram.com/reel/DgidohvzBVb/embed/",
      description: "Warm fairy-light car boot surprise with gold Happy Anniversary banner and purple-gold balloons.",
      alt: "Decorated open car boot with Happy Anniversary banner and balloons"
    },
    {
      title: "Premium Car Surprise in Trichy",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise"],
      category: "Car Surprise",
      imageSrc: "assets/reels/DfOG4FJy-6m.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DfOG4FJy-6m/",
      embedUrl: "https://www.instagram.com/reel/DfOG4FJy-6m/embed/",
      description: "Premium surprise car boot setup and birthday celebration reveal in Trichy.",
      alt: "Premium Car Surprise Reel from Purple Knights Instagram"
    },
    {
      title: "Birthday & Surprise Moment Reel",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise"],
      category: "Car Surprise",
      imageSrc: "assets/reels/DgmyIAkykRF.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgmyIAkykRF/",
      embedUrl: "https://www.instagram.com/reel/DgmyIAkykRF/embed/",
      description: "Emotional surprise celebration moment captured live in Trichy.",
      alt: "Birthday Surprise Moment Reel from Purple Knights Instagram"
    },
    {
      title: "Birthday & Baby Gift Surprise",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise"],
      category: "Car Surprise",
      imageSrc: "assets/reels/DghLONsykxT.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DghLONsykxT/",
      embedUrl: "https://www.instagram.com/reel/DghLONsykxT/embed/",
      description: "Special birthday and baby gift surprise celebration moment.",
      alt: "Birthday and Baby Gift Surprise Reel from Purple Knights Instagram"
    },

    // --- Chenda Melam Videos (8 Reels, including DJ & Chenda Fusion) ---
    {
      title: "Kerala Chenda Melam Grand Entry",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/chenda-outdoor.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/Dg7EZ_0RTEk/",
      embedUrl: "https://www.instagram.com/reel/Dg7EZ_0RTEk/embed/",
      description: "Live outdoor Kerala Chenda Melam performance across Trichy celebrations.",
      alt: "Purple Knights Kerala Chenda Melam troupe performing outdoors"
    },
    {
      title: "Courtyard Percussion Troupe",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/chenda-courtyard.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DfxXqteSeoR/",
      embedUrl: "https://www.instagram.com/reel/DfxXqteSeoR/embed/",
      description: "Five-member synchronized Chenda Melam formation for traditional welcomes.",
      alt: "Five Chenda drummers performing in courtyard formation"
    },
    {
      title: "Indoor Hall DJ + Chenda Fusion",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam", "DJ & Fusion"],
      category: "Chenda Melam • DJ Fusion",
      imageSrc: "assets/dj-chenda-hall.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/Dg3zOLmR5kO/",
      embedUrl: "https://www.instagram.com/reel/Dg3zOLmR5kO/embed/",
      description: "Traditional drummers teamed up with colorful DJ lighting inside a wedding hall.",
      alt: "Chenda performers inside an illuminated wedding reception hall"
    },
    {
      title: "DJ Console & Chenda Fusion Set",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam", "DJ & Fusion"],
      category: "Chenda Melam • DJ Fusion",
      imageSrc: "assets/dj-console.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgASWTJyhAO/",
      embedUrl: "https://www.instagram.com/reel/DgASWTJyhAO/embed/",
      description: "Custom DJ booth paired with live Chenda Melam percussion.",
      alt: "Purple Knights DJ console and fusion setup"
    },
    {
      title: "Trichy Chenda Melam Showcase",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/reels/Dg7m3rERq2K.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/Dg7m3rERq2K/",
      embedUrl: "https://www.instagram.com/reel/Dg7m3rERq2K/embed/",
      description: "High-energy Trichy event Chenda Melam percussion performance.",
      alt: "Trichy Chenda Melam Showcase Reel"
    },
    {
      title: "Chenda Melam Trending Beats",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/reels/DgRxoMBRt2C.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgRxoMBRt2C/",
      embedUrl: "https://www.instagram.com/reel/DgRxoMBRt2C/embed/",
      description: "Power-packed traditional Chenda Melam rhythm reel.",
      alt: "Chenda Melam Trending Beats Reel"
    },
    {
      title: "Chenda Melam Event Program",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/reels/DfHmbpgyJZu.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DfHmbpgyJZu/",
      embedUrl: "https://www.instagram.com/reel/DfHmbpgyJZu/embed/",
      description: "Live Chenda Melam celebration program highlight.",
      alt: "Chenda Melam Event Program Reel"
    },
    {
      title: "Kerala Chenda Melam Live Stage",
      mediaType: "Video Reel",
      filterCategories: ["Chenda Melam"],
      category: "Chenda Melam",
      imageSrc: "assets/reels/DdZo057xi_D.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DdZo057xi_D/",
      embedUrl: "https://www.instagram.com/reel/DdZo057xi_D/embed/",
      description: "Traditional Kerala Chenda Melam performance highlight.",
      alt: "Kerala Chenda Melam Live Stage Reel"
    },

    // --- Teddy & Mascot Videos (5 Reels — All Varieties Available) ---
    {
      title: "12ft Purple Mascot Night Show",
      mediaType: "Video Reel",
      filterCategories: ["Mascot & Teddy"],
      category: "Mascot & Teddy",
      imageSrc: "assets/teddy-mascot.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DgVQk5vyQ81/",
      embedUrl: "https://www.instagram.com/reel/DgVQk5vyQ81/embed/",
      description: "Giant purple mascot entertaining crowds at night with confetti and music. All teddy & mascot types can be arranged.",
      alt: "Giant purple mascot dancing in celebration confetti"
    },
    {
      title: "Vinayagar Chaturthi Teddy & Chenda",
      mediaType: "Video Reel",
      filterCategories: ["Mascot & Teddy"],
      category: "Mascot & Teddy",
      imageSrc: "assets/festival-crowd.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DdbfHQqSoi_/",
      embedUrl: "https://www.instagram.com/reel/DdbfHQqSoi_/embed/",
      description: "High-energy Vinayagar Chaturthi celebration featuring teddy mascot & percussion.",
      alt: "Crowd celebrating under festival lights with Purple Knights"
    },
    {
      title: "Teddy & Mascot Varieties Pre-Book",
      mediaType: "Video Reel",
      filterCategories: ["Mascot & Teddy"],
      category: "Mascot & Teddy",
      imageSrc: "assets/reels/DeFTQAwSpH5.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DeFTQAwSpH5/",
      embedUrl: "https://www.instagram.com/reel/DeFTQAwSpH5/embed/",
      description: "All types of teddy & mascot shows available for pre-booking.",
      alt: "Teddy & Mascot Varieties Reel"
    },
    {
      title: "Teddy Character Crowd Dance",
      mediaType: "Video Reel",
      filterCategories: ["Mascot & Teddy"],
      category: "Mascot & Teddy",
      imageSrc: "assets/reels/DdxzOuRRzRb.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DdxzOuRRzRb/",
      embedUrl: "https://www.instagram.com/reel/DdxzOuRRzRb/embed/",
      description: "Live teddy character dance and family entertainment highlight.",
      alt: "Teddy Character Crowd Dance Reel"
    },
    {
      title: "Mascot Surprise Entry Highlight",
      mediaType: "Video Reel",
      filterCategories: ["Mascot & Teddy"],
      category: "Mascot & Teddy",
      imageSrc: "assets/reels/DdHAsZtSHpA.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DdHAsZtSHpA/",
      embedUrl: "https://www.instagram.com/reel/DdHAsZtSHpA/embed/",
      description: "Teddy & mascot show performance reel.",
      alt: "Mascot Surprise Entry Reel"
    },

    // --- Additional Event & Collab Reels from @_purple.knights_ (7 Reels — completing all 25 Reels) ---
    {
      title: "Birthday Surprise & Special Moments",
      mediaType: "Video Reel",
      filterCategories: ["Car Surprise", "Events & Posters"],
      category: "Surprise • Collab Reel",
      imageSrc: "assets/reels/DfPjQhMivtm.jpg",
      mediaUrl: "https://www.instagram.com/eleyyymakka_vlogz/reel/DfPjQhMivtm/",
      embedUrl: "https://www.instagram.com/reel/DfPjQhMivtm/embed/",
      description: "Tamil collab reel featuring Purple Knights birthday surprises and special celebration moments in Trichy.",
      alt: "Birthday Surprise and Special Moments Collab Reel"
    },
    {
      title: "Trichy Jamal Mohamed College Crowd Reel",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Trichy Events • Collab",
      imageSrc: "assets/reels/DfKDQ31TFHw.jpg",
      mediaUrl: "https://www.instagram.com/sarveshh_.x._/reel/DfKDQ31TFHw/",
      embedUrl: "https://www.instagram.com/reel/DfKDQ31TFHw/embed/",
      description: "High-energy Trichy college celebration collab reel with @_purple.knights_.",
      alt: "Trichy Jamal Mohamed College Event Collab Reel"
    },
    {
      title: "Purple Knights Viral Event Collab",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Events • Collab Reel",
      imageSrc: "assets/reels/Df2PcxASJX5.jpg",
      mediaUrl: "https://www.instagram.com/_trending_mani__/reel/Df2PcxASJX5/",
      embedUrl: "https://www.instagram.com/reel/Df2PcxASJX5/embed/",
      description: "Trending event highlight reel shared in collaboration with @_purple.knights_.",
      alt: "Purple Knights Viral Event Collab Reel"
    },
    {
      title: "Purple Knights Celebration Collab",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Events • Collab Reel",
      imageSrc: "assets/reels/DfjQ-GhRfYR.jpg",
      mediaUrl: "https://www.instagram.com/__look_._at_._me____/reel/DfjQ-GhRfYR/",
      embedUrl: "https://www.instagram.com/reel/DfjQ-GhRfYR/embed/",
      description: "Live event highlight reel featuring Purple Knights booking line 7604857574.",
      alt: "Purple Knights Celebration Collab Reel"
    },
    {
      title: "Purple Knights of Kalasamithi",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Event Highlights",
      imageSrc: "assets/reels/De6yxP5SNwJ.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/De6yxP5SNwJ/",
      embedUrl: "https://www.instagram.com/reel/De6yxP5SNwJ/embed/",
      description: "Purple Knights Kalasamithi program highlight reel.",
      alt: "Purple Knights of Kalasamithi Reel"
    },
    {
      title: "Purple Knights x @ft__divazx Showcase",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Brand • Collab Reel",
      imageSrc: "assets/reels/DeYygUmvvsc.jpg",
      mediaUrl: "https://www.instagram.com/ft__divazx/reel/DeYygUmvvsc/",
      embedUrl: "https://www.instagram.com/reel/DeYygUmvvsc/embed/",
      description: "Official collab reel with Purple Knights admin @ft__divazx.",
      alt: "Purple Knights and Admin Collab Reel"
    },
    {
      title: "Trichy Crowd Hype Showcase",
      mediaType: "Video Reel",
      filterCategories: ["Events & Posters"],
      category: "Event Highlights",
      imageSrc: "assets/reels/DeTYInUxJEe.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/reel/DeTYInUxJEe/",
      embedUrl: "https://www.instagram.com/reel/DeTYInUxJEe/embed/",
      description: "High-energy Purple Knights area crowd celebration highlight.",
      alt: "Trichy Crowd Hype Showcase Reel"
    },

    // --- Catering & Official Posters ---
    {
      title: "Traditional Banana-Leaf Catering Feast",
      mediaType: "Photo",
      filterCategories: ["Catering"],
      category: "Catering",
      imageSrc: "assets/catering-feast.jpg",
      mediaUrl: INSTAGRAM_PROFILE_URL,
      embedUrl: null,
      description: "Complete South Indian wedding & event banana-leaf spread with biryani, starters, parotta, curries and sweets.",
      alt: "Traditional South Indian banana-leaf catering feast"
    },
    {
      title: "Chenda + 12ft Teddy Combo Offer",
      mediaType: "Poster",
      filterCategories: ["Events & Posters"],
      category: "Events & Posters",
      imageSrc: "assets/poster-combo.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/p/DgcjDcMxXwB/",
      embedUrl: null,
      description: "Featured Purple Knights combo poster pairing 6-member Chenda Melam and 12ft Teddy Show.",
      alt: "Purple Knights special offer poster for Chenda Melam and 12ft Teddy Show"
    },
    {
      title: "2026-27 Bookings Open Poster",
      mediaType: "Poster",
      filterCategories: ["Events & Posters"],
      category: "Events & Posters",
      imageSrc: "assets/poster-2026-27.jpg",
      mediaUrl: "https://www.instagram.com/_purple.knights_/p/De5Vb29y2Vy/",
      embedUrl: null,
      description: "Official Purple Knights crest poster for 2026-27 event bookings all over India.",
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

  function hasPrivacyOptOutSignal() {
    try {
      return (
        window.navigator?.globalPrivacyControl === true ||
        window.navigator?.doNotTrack === "1" ||
        window.doNotTrack === "1" ||
        window.navigator?.msDoNotTrack === "1"
      );
    } catch {
      return false;
    }
  }

  function readConsentPreferenceCookie() {
    try {
      const pairs = document.cookie ? document.cookie.split(";") : [];
      for (const pair of pairs) {
        const [rawKey, ...rest] = pair.trim().split("=");
        if (rawKey === CONSENT_COOKIE_NAME) {
          const val = decodeURIComponent(rest.join("="));
          if (val === "granted" || val === "denied") return val;
        }
      }
    } catch {
      return null;
    }
    return null;
  }

  function writeConsentPreferenceCookie(value) {
    try {
      const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(value)}; max-age=15552000; path=/; SameSite=Lax${secureFlag}`;
    } catch {
      // Fail gracefully if cookies are disabled
    }
  }

  function clearAnalyticsCookies() {
    try {
      const host = window.location.hostname;
      const domainParts = host.split(".");
      const domains = [host];
      if (domainParts.length >= 2) {
        domains.push(`.${domainParts.slice(-2).join(".")}`);
      }
      const gaSuffix = GA4_MEASUREMENT_ID.replace(/^G-/i, "");
      const names = ["_ga", "_gid", `_ga_${gaSuffix}`];
      names.forEach((name) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
        domains.forEach((domain) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; SameSite=Lax`;
        });
      });
    } catch {
      // Fail gracefully
    }
  }

  function resolveInitialConsentState() {
    if (hasPrivacyOptOutSignal()) {
      hasExplicitConsentChoice = true;
      analyticsConsentState = "denied";
      return "denied";
    }
    const stored = readConsentPreferenceCookie();
    if (stored === "granted" || stored === "denied") {
      hasExplicitConsentChoice = true;
      analyticsConsentState = stored;
      return stored;
    }
    hasExplicitConsentChoice = false;
    analyticsConsentState = "denied";
    return "denied";
  }

  function initGoogleAnalytics() {
    if (
      !GA4_MEASUREMENT_ID ||
      !/^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID) ||
      window.__purpleKnightsGaInitialized
    ) {
      return;
    }
    window.__purpleKnightsGaInitialized = true;

    const initialConsent = resolveInitialConsentState();

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
    }

    // Consent Mode v2 default MUST be pushed before gtag('js') and gtag('config')
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: initialConsent,
      wait_for_update: 500
    });
    window.gtag("set", "ads_data_redaction", true);
    window.gtag("set", "url_passthrough", false);
    window.gtag("js", new Date());
    window.gtag("config", GA4_MEASUREMENT_ID, {
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname
    });

    const existingScript = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
      document.head.appendChild(script);
    }

    initGoogleTagManager();
  }

  function initGoogleTagManager() {
    if (
      !GTM_CONTAINER_ID ||
      !/^GTM-[A-Z0-9]+$/i.test(GTM_CONTAINER_ID) ||
      window.__purpleKnightsGtmInitialized
    ) {
      return;
    }
    window.__purpleKnightsGtmInitialized = true;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    const existingGtm = document.querySelector('script[src*="googletagmanager.com/gtm.js"]');
    if (!existingGtm) {
      const gtmScript = document.createElement("script");
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_CONTAINER_ID)}`;
      document.head.appendChild(gtmScript);
    }
  }

  function updateAnalyticsConsent(newState) {
    if (hasPrivacyOptOutSignal()) {
      analyticsConsentState = "denied";
      return;
    }
    analyticsConsentState = newState === "granted" ? "granted" : "denied";
    hasExplicitConsentChoice = true;
    writeConsentPreferenceCookie(analyticsConsentState);

    if (analyticsConsentState === "denied") {
      clearAnalyticsCookies();
    }

    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: analyticsConsentState
      });
    }
  }

  function sanitizeAnalyticsParams(params) {
    const safeParams = {};
    if (!params || typeof params !== "object") return safeParams;
    Object.keys(params).forEach((key) => {
      if (PII_PARAM_KEYS.has(key)) return;
      const value = params[key];
      if (value !== undefined && value !== null) {
        safeParams[key] = value;
      }
    });
    return safeParams;
  }

  function trackAnalyticsEvent(eventName, params = {}) {
    if (
      !GA4_MEASUREMENT_ID ||
      !eventName ||
      typeof window.gtag !== "function" ||
      analyticsConsentState !== "granted" ||
      hasPrivacyOptOutSignal()
    ) {
      return;
    }
    window.gtag("event", eventName, {
      ...sanitizeAnalyticsParams(params),
      page_path: window.location.pathname
    });
  }

  function initAnalyticsEventListeners() {
    if (window.__purpleKnightsListenersBound) return;
    window.__purpleKnightsListenersBound = true;

    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (/^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        const location =
          link.id === "whatsapp-fallback-link"
            ? "package_fallback"
            : link.id === "contact-whatsapp-btn"
              ? "contact_section"
              : link.closest("footer")
                ? "footer"
                : link.closest(".service-detail-hero, .hero")
                  ? "service_hero"
                  : "page_cta";
        trackAnalyticsEvent("whatsapp_click", {
          link_location: location,
          link_id: link.id || "whatsapp_link"
        });
      } else if (/^tel:/i.test(href)) {
        const location = link.closest("footer")
          ? "footer"
          : link.closest("#contact")
            ? "contact_section"
            : "page_cta";
        trackAnalyticsEvent("phone_click", {
          link_location: location
        });
      }
    });
  }

  function initConsentPreferences() {
    const footerBottom = document.querySelector(".footer-bottom");
    let bannerEl = null;

    const showBanner = () => {
      if (!bannerEl) {
        bannerEl = document.createElement("aside");
        bannerEl.id = "privacy-consent-banner";
        bannerEl.className = "consent-banner";
        bannerEl.setAttribute("role", "region");
        bannerEl.setAttribute("aria-label", "Analytics and privacy preferences");
        bannerEl.innerHTML =
          '<div class="consent-banner-copy">' +
          '<p class="consent-banner-title">Privacy &amp; Analytics</p>' +
          '<p class="consent-banner-text">Purple Knights uses Google Analytics 4 to understand visits and booking interest. Ad tracking is disabled and form details are never shared.</p>' +
          "</div>" +
          '<div class="consent-banner-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="consent-decline-btn">Essential Only</button>' +
          '<button type="button" class="btn btn-gold btn-sm" id="consent-accept-btn">Accept Analytics</button>' +
          "</div>";
        document.body.appendChild(bannerEl);

        const acceptBtn = document.getElementById("consent-accept-btn");
        const declineBtn = document.getElementById("consent-decline-btn");
        if (acceptBtn) {
          acceptBtn.addEventListener("click", () => {
            updateAnalyticsConsent("granted");
            bannerEl.hidden = true;
            updateFooterButtonLabel();
          });
        }
        if (declineBtn) {
          declineBtn.addEventListener("click", () => {
            updateAnalyticsConsent("denied");
            bannerEl.hidden = true;
            updateFooterButtonLabel();
          });
        }
      }
      bannerEl.hidden = false;
    };

    const updateFooterButtonLabel = () => {
      const btn = document.getElementById("footer-privacy-btn");
      if (!btn) return;
      if (hasPrivacyOptOutSignal()) {
        btn.textContent = "Privacy Signal Active (Analytics Off)";
        btn.disabled = true;
      } else if (analyticsConsentState === "granted") {
        btn.textContent = "Privacy & Analytics (On)";
      } else {
        btn.textContent = "Privacy & Analytics (Off)";
      }
    };

    if (footerBottom && !document.getElementById("footer-privacy-btn")) {
      const privacyBtn = document.createElement("button");
      privacyBtn.type = "button";
      privacyBtn.id = "footer-privacy-btn";
      privacyBtn.className = "footer-privacy-btn";
      privacyBtn.addEventListener("click", () => {
        if (!hasPrivacyOptOutSignal()) showBanner();
      });
      footerBottom.appendChild(privacyBtn);
      updateFooterButtonLabel();
    }

    if (!hasExplicitConsentChoice && !hasPrivacyOptOutSignal()) {
      showBanner();
    }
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

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "service-card-actions";
      actionsWrap.appendChild(selectBtn);

      if (service.detailUrl) {
        const detailLink = document.createElement("a");
        detailLink.className = "service-detail-link";
        detailLink.href = service.detailUrl;
        detailLink.textContent = `Explore ${service.title} →`;
        actionsWrap.appendChild(detailLink);
      }

      content.append(copy, actionsWrap);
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
          trackAnalyticsEvent("service_selected", {
            service_id: service.id,
            service_title: service.title,
            source: "package_checkbox"
          });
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
      title.textContent =
        service.id === "mascot-shows"
          ? `${service.title} (All Varieties)`
          : service.title;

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
      const matched = SERVICES.find((s) => s.id === serviceId);
      trackAnalyticsEvent("service_selected", {
        service_id: serviceId,
        service_title: matched ? matched.title : serviceId,
        source: "service_card"
      });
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
        : GALLERY_ITEMS.filter((item) => item.filterCategories.includes(activeFilter));

    filtered.forEach((item) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "gallery-tile";
      tile.setAttribute("aria-label", `Play or preview ${item.title} (${item.category})`);

      const visual = document.createElement("div");
      visual.className = "gallery-visual";

      if (item.imageSrc) {
        const img = document.createElement("img");
        img.src = item.imageSrc;
        img.alt = item.alt;
        visual.appendChild(img);
      } else {
        const poster = document.createElement("div");
        poster.className = "gallery-video-poster";
        poster.setAttribute("role", "img");
        poster.setAttribute("aria-label", item.alt);
        const crest = document.createElement("img");
        crest.src = "assets/logo.jpg";
        crest.alt = "";
        crest.className = "gallery-poster-crest";
        poster.appendChild(crest);
        visual.appendChild(poster);
      }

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
      cta.textContent = item.embedUrl ? "▶ Play Video Reel" : "Preview Photo →";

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
      const filterKey = btn.getAttribute("data-filter") || "all";
      const matchCount =
        filterKey === "all"
          ? GALLERY_ITEMS.length
          : GALLERY_ITEMS.filter((i) => i.filterCategories.includes(filterKey)).length;
      const baseLabel = btn.textContent.replace(/\s*\(\d+\)$/, "");
      btn.textContent = `${baseLabel} (${matchCount})`;

      btn.addEventListener("click", () => {
        activeFilter = filterKey;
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
    const embed = document.getElementById("lightbox-embed");
    const category = document.getElementById("lightbox-category");
    const title = document.getElementById("lightbox-title");
    const desc = document.getElementById("lightbox-desc");
    const igLink = document.getElementById("lightbox-ig-link");
    const closeBtn = document.getElementById("lightbox-close-btn");

    if (!modal || !title) return;

    lastFocusedBeforeLightbox = document.activeElement;

    if (item.embedUrl && embed) {
      if (img) {
        img.hidden = true;
        img.src = "";
      }
      embed.hidden = false;
      embed.src = item.embedUrl;
    } else if (img) {
      if (embed) {
        embed.hidden = true;
        embed.src = "";
      }
      img.hidden = false;
      img.src = item.imageSrc || "assets/logo.jpg";
      img.alt = item.alt;
    }

    if (category) category.textContent = `${item.category} • ${item.mediaType}`;
    title.textContent = item.title;
    if (desc) desc.textContent = item.description;
    if (igLink) igLink.href = item.mediaUrl || INSTAGRAM_PROFILE_URL;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    trackAnalyticsEvent("gallery_reel_opened", {
      title: item.title,
      category: item.category,
      media_type: item.mediaType,
      has_embed: Boolean(item.embedUrl)
    });
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    const embed = document.getElementById("lightbox-embed");
    if (!modal || modal.hidden) return;
    if (embed) {
      embed.src = "";
      embed.hidden = true;
    }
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
      `Event Location: ${eventLocation || "All Over India (to be confirmed)"}`,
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
    let latestPreparedWhatsappUrl = "";

    if (whatsappFallback) {
      whatsappFallback.href = `https://wa.me/${WHATSAPP_NUMBER}`;
      whatsappFallback.addEventListener("click", (event) => {
        if (latestPreparedWhatsappUrl) {
          event.preventDefault();
          window.open(latestPreparedWhatsappUrl, "_blank", "noopener,noreferrer");
        }
      });
    }

    if (locationInput && summaryLocation) {
      locationInput.addEventListener("input", () => {
        summaryLocation.textContent =
          locationInput.value.trim() || "All Over India (Not specified)";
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
      latestPreparedWhatsappUrl = whatsappUrl;
      if (whatsappResult) whatsappResult.hidden = false;

      trackAnalyticsEvent("package_enquiry_prepared", {
        service_count: selectedServices.length,
        services_selected: selectedServices.map((s) => s.id).join(",") || "none",
        has_event_date: Boolean(eventDate),
        has_event_location: Boolean(eventLocation),
        has_additional_message: Boolean(additionalMessage)
      });

      trackAnalyticsEvent("contact_form_submit", {
        form_id: "package-form",
        form_destination: "whatsapp",
        service_count: selectedServices.length
      });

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

    document.documentElement.classList.add("js-reveal");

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

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  function init() {
    initGoogleAnalytics();
    initAnalyticsEventListeners();
    initConsentPreferences();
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
