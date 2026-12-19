// Clean URLs: show /work instead of /work.html in the address bar (old links keep working).
(() => { const p = location.pathname; if (location.protocol === 'file:' || !/\.html$/i.test(p)) return; const c = p.replace(/(?:^|\/)(?:index|homepage)\.html$/i, '/').replace(/\.html$/i, ''); try { history.replaceState(history.state, '', c + location.search + location.hash); } catch {} })();
// Load the shared palette after page-specific styles.
(() => { if (!document.querySelector('[data-portfolio-tokens]')) { const palette = document.createElement('link'); palette.rel = 'stylesheet'; palette.href = new URL('portfolio-tokens.css?v=20260913-1', document.currentScript.src).href; palette.dataset.portfolioTokens = ''; document.head.append(palette); } })();
(() => {
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  let contactModal = document.querySelector("[data-contact-modal]");
  let lastContactTrigger = null;

  body.classList.add("motion-ready");
  document.querySelectorAll(".cursor-light, .project-cursor-preview, .agent-shell").forEach((item) => item.remove());

  if (!contactModal) {
    const modal = document.createElement("div");
    modal.id = "contact";
    modal.className = "contact-modal";
    modal.hidden = true;
    modal.setAttribute("data-contact-modal", "");
    modal.innerHTML = `
      <button class="contact-modal__backdrop" type="button" data-contact-close aria-label="Close contact card"></button>
      <section class="contact-modal__card" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button class="contact-modal__close" type="button" data-contact-close aria-label="Close contact card">&times;</button>
        <p class="eyebrow">Contact</p>
        <h2 id="contact-modal-title">Let's talk about AI product design roles.</h2>
        <p>Jamie is focused on AI product design, research-led systems, and growth-oriented product teams.</p>
        <div class="contact-modal__links" aria-label="Contact actions">
          <a href="mailto:Jamiechou2004@outlook.com"><span>Email</span><em aria-hidden="true">&#8599;</em></a>
          <a href="https://www.linkedin.com/in/jamie-zihan-chou/" target="_blank" rel="noreferrer"><span>LinkedIn</span><em aria-hidden="true">&#8599;</em></a>
          <a href="https://github.com/jamiechou2004" target="_blank" rel="noopener noreferrer"><span>GitHub</span><em aria-hidden="true">&#8599;</em></a>
          <a href="https://drive.google.com/file/d/1iY-L74mCpPvNsb8b0_ToLf7a3uzmFdbj/view?usp=sharing" target="_blank" rel="noopener noreferrer"><span>Resume</span><em aria-hidden="true">&#8599;</em></a>
        </div>
      </section>`;
    body.append(modal);
    contactModal = modal;
  }

  contactModal.querySelector(".contact-modal__backdrop")?.setAttribute("tabindex", "-1");

  const localPageNames = new Set([
    "homepage.html",
    "work.html",
    "lab.html",
    "honda.html",
    "about.html",
    "axel.html",
    "chance.html",
    "shopwise.html",
    "deloitte.html",
  ]);

  // Clean URLs (Dec 2026): pages live at /work, /chance … ; /work.html still works.
  // Internal keys stay "work.html"; cleanHref() turns them into the public path.
  const pageName = (url) => {
    const pathname = new URL(url, window.location.href).pathname;
    const last = pathname.split("/").filter(Boolean).pop() || "homepage.html";
    const name = last.includes(".") ? last : `${last}.html`;
    return name === "index.html" ? "homepage.html" : name;
  };
  const cleanHref = (href) =>
    href === "homepage.html" ? "/" : /^[a-z0-9-]+\.html(#.*)?$/i.test(href) ? `/${href.replace(/\.html/, "")}` : href;

  const currentPage = pageName(window.location.href);
  const isCasePage = body.classList.contains("case-study-page");

  const skipLink = document.createElement("a");
  skipLink.className = "skip-link";
  skipLink.href = "#main-content";
  skipLink.textContent = "Skip to main content";
  body.prepend(skipLink);

  const mainContent = document.querySelector("main");
  if (mainContent && !mainContent.id) mainContent.id = "main-content";
  if (mainContent) {
    mainContent.tabIndex = -1;
    const mainUrl = new URL(window.location.href);
    mainUrl.hash = mainContent.id;
    skipLink.href = mainUrl.href;
  }
  const isHomePreview = window.location.pathname.includes("/previews/home-two-cases/");

  const rail = document.createElement("aside");
  rail.className = `portfolio-rail${isCasePage ? " portfolio-rail--case" : ""}`;
  rail.setAttribute("aria-label", isCasePage ? "Case study navigation" : "Portfolio navigation");

  const primaryLinks = [
    ["work.html", "Work"],
    ["about.html", "About"],
    ["lab.html", "Gallery"],
  ];
  const projectLinks = [
    ["chance.html", "Chance AI"],
    ["shopwise.html", "Shopwise"],
    ["axel.html", "Axel SaaS"],
    ["tiktok.html", "TikTok Design Test"],
    ["honda.html", "HondaConnect"],
    ["deloitte.html", "Deloitte x SCADpro"],
  ].filter(([href]) => !isHomePreview || href !== "deloitte.html");
  const chapterSourceLinks = Array.from(document.querySelectorAll(".case-chapter-nav a[href^='#']"));

  const railLink = ({ href, label, index, current = false, caseSection = "" }) => `
    <a class="portfolio-rail__link${current ? " is-current" : ""}" href="${cleanHref(href)}" data-label="${label}"${
      caseSection ? ` data-case-rail-link="${caseSection}"` : ""
    }${current ? ' aria-current="page"' : ""}>
      <span class="portfolio-rail__label">${label}</span>
      <span class="portfolio-rail__index" aria-hidden="true">${String(index).padStart(2, "0")}</span>
    </a>`;

  const railToggleIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3"></rect><path class="portfolio-rail__toggle-divider" d="M9 4v16"></path>
      <path class="portfolio-rail__toggle-arrow" d="m16.5 9-3 3 3 3"></path>
    </svg>`;

  const railHeader = `
    <div class="portfolio-rail__header">
      <a class="portfolio-rail__brand" href="/" aria-label="${
        isCasePage ? "Back to selected work" : "Jamie Zhou home"
      }">
        ${
          isCasePage
            ? '<span class="portfolio-rail__back" aria-hidden="true">←</span>'
            : '<span class="portfolio-rail__mark"><img src="assets/identity/r2-ribbon.svg" alt="" aria-hidden="true" width="32" height="32"></span>'
        }
      </a>
      <button class="portfolio-rail__toggle" type="button" aria-label="Collapse navigation" aria-expanded="true">
        ${railToggleIcon}
      </button>
    </div>`;

  if (isCasePage) {
    const caseLinks = chapterSourceLinks
      .map((link, index) => {
        const sectionId = link.getAttribute("href").slice(1);
        const label = link.textContent.replace(/^\s*\d+\s*/, "").trim();
        return railLink({ href: `#${sectionId}`, label, index: index + 1, caseSection: sectionId });
      })
      .join("");
    rail.innerHTML = `${railHeader}
      <div class="portfolio-rail__section portfolio-rail__section--case">
        <p class="portfolio-rail__section-title">Table of contents</p>
        <nav class="portfolio-rail__nav" aria-label="Case study table of contents">${caseLinks}</nav>
      </div>`;
  } else {
    const topLinks = primaryLinks
      .map(([href, label], index) => railLink({ href, label, index: index + 1, current: currentPage === href }))
      .join("");
    const workLinks = projectLinks
      .map(([href, label], index) => railLink({ href, label, index: index + 1, current: currentPage === href }))
      .join("");
    rail.innerHTML = `${railHeader}
      <div class="portfolio-rail__section portfolio-rail__section--primary">
        <nav class="portfolio-rail__nav" aria-label="Primary portfolio pages">${topLinks}
          <a class="portfolio-rail__link" href="https://drive.google.com/file/d/1iY-L74mCpPvNsb8b0_ToLf7a3uzmFdbj/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="View Jamie Zhou resume in Google Drive (opens in a new tab)" data-label="Resume">
            <span class="portfolio-rail__label">Resume</span><span class="portfolio-rail__index" aria-hidden="true">04</span>
          </a>
        </nav>
      </div>
      <div class="portfolio-rail__section portfolio-rail__section--projects">
        <p class="portfolio-rail__section-title">Product design</p>
        <nav class="portfolio-rail__nav" aria-label="Product design case studies">${workLinks}</nav>
      </div>
      <div class="portfolio-rail__section portfolio-rail__section--social">
        <p class="portfolio-rail__section-title">Connect</p>
        <nav class="portfolio-rail__nav" aria-label="Social and contact links">
          <a class="portfolio-rail__link" href="https://www.linkedin.com/in/jamie-zihan-chou/" target="_blank" rel="noreferrer" data-label="LinkedIn">
            <span class="portfolio-rail__label">LinkedIn</span><span class="portfolio-rail__index" aria-hidden="true">↗</span>
          </a>
          <a class="portfolio-rail__link" href="https://github.com/jamiechou2004" target="_blank" rel="noopener noreferrer" data-label="GitHub"><span class="portfolio-rail__label">GitHub</span><span class="portfolio-rail__index" aria-hidden="true">↗</span></a>
          <button class="portfolio-rail__link" type="button" data-contact-open data-label="Email Jamie">
            <span class="portfolio-rail__label">Email</span><span class="portfolio-rail__index" aria-hidden="true">@</span>
          </button>
        </nav>
      </div>`;
  }

  skipLink.insertAdjacentElement("afterend", rail);

  const setRailCollapsed = (collapsed) => {
    document.documentElement.dataset.railCollapsed = String(collapsed);
    rail.classList.toggle("is-collapsed", collapsed);
    const toggle = rail.querySelector(".portfolio-rail__toggle");
    toggle?.setAttribute("aria-expanded", String(!collapsed));
    toggle?.setAttribute("aria-label", collapsed ? "Expand navigation" : "Collapse navigation");
    try {
      localStorage.setItem("jamie-portfolio-rail", collapsed ? "collapsed" : "open");
    } catch (_) {
      // The rail remains functional when storage is unavailable.
    }
  };

  let railStartsCollapsed = false;
  try {
    railStartsCollapsed = localStorage.getItem("jamie-portfolio-rail") === "collapsed";
  } catch (_) {
    railStartsCollapsed = false;
  }
  setRailCollapsed(railStartsCollapsed);
  rail.querySelector(".portfolio-rail__toggle")?.addEventListener("click", () => {
    setRailCollapsed(document.documentElement.dataset.railCollapsed !== "true");
  });

  rail.querySelectorAll("[data-case-rail-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", targetId);
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      rail.querySelectorAll("[data-case-rail-link]").forEach((item) => {
        const current = item === link;
        item.classList.toggle("is-current", current);
        if (current) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      });
    });
  });

  const audienceStatements = {
    anyone: "I’m Jamie, an AI-native product designer turning complex systems into clear, useful experiences.",
    recruiters: "I design AI products, growth journeys, and research-led systems, and make the impact easy to scan.",
    leaders: "I turn research signals into product direction, interaction systems, and decisions teams can ship.",
    builders: "I work with product and engineering to turn messy AI workflows into focused, buildable experiences.",
  };
  const audienceButtons = Array.from(document.querySelectorAll("[data-audience]"));
  const audienceCopy = document.querySelector("[data-audience-copy]");

  const setAudience = (audience, { updateUrl = true } = {}) => {
    if (!audienceStatements[audience] || !audienceCopy) return;
    audienceButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.audience === audience)));
    audienceCopy.textContent = audienceStatements[audience];
    if (updateUrl && !reducedMotion) {
      audienceCopy.getAnimations().forEach((animation) => animation.cancel());
      audienceCopy.animate(
        [
          { opacity: 0.36, transform: "translateY(5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 280, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
    }
    if (!updateUrl) return;
    const url = new URL(window.location.href);
    if (audience === "anyone") url.searchParams.delete("audience");
    else url.searchParams.set("audience", audience);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  };

  if (audienceButtons.length && audienceCopy && !body.hasAttribute("data-home-motion")) {
    const requestedAudience = new URL(window.location.href).searchParams.get("audience");
    setAudience(audienceStatements[requestedAudience] ? requestedAudience : "anyone", { updateUrl: false });
    audienceButtons.forEach((button) => button.addEventListener("click", () => setAudience(button.dataset.audience)));
  }

  // One contextual cursor across portfolio pages, with a dot as the default.
  let portfolioCursor = document.querySelector("[data-portfolio-cursor]");
  if (!portfolioCursor) {
    portfolioCursor = document.createElement("div");
    portfolioCursor.className = "portfolio-cursor";
    portfolioCursor.dataset.portfolioCursor = "";
    portfolioCursor.setAttribute("aria-hidden", "true");
    portfolioCursor.innerHTML = '<span data-portfolio-cursor-label></span>';
    body.append(portfolioCursor);
  }
  const portfolioCursorLabel = portfolioCursor.querySelector("[data-portfolio-cursor-label]");
  const cursorMedia = matchMedia("(hover: hover) and (pointer: fine)");
  const motionMedia = matchMedia("(prefers-reduced-motion: reduce)");
  const hideCursor = () => {
    document.documentElement.classList.remove('portfolio-cursor-active');
    portfolioCursor.dataset.pressed = 'false';
  };
  const updateCursor = (event) => {
    const el = event.target;
    if (!cursorMedia.matches || event.pointerType === 'touch' || !(el instanceof Element)) { hideCursor(); return; }
    const target = el.closest("a,button,[role='button'],[data-cursor-label],[data-work-in-progress]");
    const cover = target?.matches('.hp-cover,.project-index__row,[data-cursor-label]');
    const imageLink = target?.matches('.chance-page a[href$=".png"]');
    const sectionLink = target?.matches('.chance-page [data-cursor-action="explore"]');
    const inProgress = target?.matches('[data-work-in-progress]');
    portfolioCursorLabel.textContent = inProgress ? (document.documentElement.dataset.language==='zh'?'整理中':'Still working on it') : sectionLink ? 'Explore ↓' : imageLink ? 'View image' : cover ? ((document.documentElement.dataset.language==='zh' && target.dataset.cursorLabelZh) || target.dataset.cursorLabel || 'View work ↗') : '';
    portfolioCursor.dataset.hasLabel = String(Boolean(inProgress || sectionLink || imageLink || cover));
    portfolioCursor.dataset.interactive = String(Boolean(target && !inProgress));
    portfolioCursor.style.width = inProgress ? "200px" : "";
    portfolioCursor.style.transform = `translate3d(${event.clientX/(document.documentElement.currentCSSZoom||1)}px,${event.clientY/(document.documentElement.currentCSSZoom||1)}px,0) translate(-50%,-50%)`;
    document.documentElement.classList.add('portfolio-cursor-active');
  };
  window.addEventListener('pointermove', updateCursor, {passive:true});
  window.addEventListener('pointerover', updateCursor, {passive:true});
  window.addEventListener('pointerdown', event => { updateCursor(event); portfolioCursor.dataset.pressed = 'true'; });
  window.addEventListener('pointerup', event => { portfolioCursor.dataset.pressed = 'false'; updateCursor(event); });
  window.addEventListener('pointercancel', hideCursor);

  window.addEventListener('blur', hideCursor);
  document.documentElement.addEventListener('pointerleave', hideCursor);
  document.addEventListener('keydown', e => {if(e.key === 'Tab') hideCursor();});
  document.addEventListener('visibilitychange', hideCursor);
  cursorMedia.addEventListener('change', hideCursor);
  motionMedia.addEventListener('change', hideCursor);

  if (isCasePage && !body.hasAttribute("data-custom-case-hero")) {
    const hero = document.querySelector(".case-hero");
    const caseHero = document.createElement("figure");
    caseHero.className = `case-shell-hero${currentPage === "axel.html" ? " case-shell-hero--axel" : ""} reveal`;
    const heroAssets = {
      "axel.html": ["assets/axel-cover.svg", "Axel restaurant operations product interface"],
      "chance.html": ["Chance-AI-cover-redesign-v1.png", "Chance AI product and growth case study cover"],
    };
    const asset = heroAssets[currentPage];
    caseHero.innerHTML = asset
      ? `<img src="${asset[0]}" alt="${asset[1]}" />`
      : `<div class="case-shell-hero__placeholder" role="img" aria-label="Healthcare AI journey from understanding to trust to action">
          <span>Healthcare AI</span><strong>Understand</strong><i aria-hidden="true"></i><strong>Trust</strong><i aria-hidden="true"></i><strong>Act</strong>
        </div>`;
    hero?.insertAdjacentElement("beforebegin", caseHero);
  }

  const updateChrome = () => {
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    progress?.style.setProperty("transform", `scaleX(${ratio})`);
    header?.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  updateChrome();
  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome, { passive: true });

  document.querySelectorAll(".site-nav").forEach((nav) => {
    let indicator = nav.querySelector(".nav-indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "nav-indicator";
      indicator.setAttribute("aria-hidden", "true");
      nav.prepend(indicator);
    }

    const links = Array.from(nav.querySelectorAll("a"));
    const activeLink = nav.querySelector('a[aria-current="page"]');

    const moveIndicator = (link, { hovering = false, instant = false } = {}) => {
      if (!link) return;
      nav.classList.toggle("nav-indicator-instant", instant);
      nav.style.setProperty("--nav-indicator-x", `${link.offsetLeft}px`);
      nav.style.setProperty("--nav-indicator-y", `${link.offsetTop}px`);
      nav.style.setProperty("--nav-indicator-width", `${link.offsetWidth}px`);
      nav.style.setProperty("--nav-indicator-height", `${link.offsetHeight}px`);
      nav.classList.add("nav-indicator-ready");
      nav.classList.toggle("is-hovering", hovering);
      indicator.classList.add("is-visible");

      if (instant) {
        window.requestAnimationFrame(() => nav.classList.remove("nav-indicator-instant"));
      }
    };

    const restoreIndicator = (instant = false) => {
      nav.classList.remove("is-hovering");
      if (activeLink) {
        moveIndicator(activeLink, { instant });
      } else {
        indicator.classList.remove("is-visible");
      }
    };

    if (activeLink) moveIndicator(activeLink, { instant: true });

    links.forEach((link) => {
      if (finePointer) {
        link.addEventListener("pointerenter", () => moveIndicator(link, { hovering: true }));
      }
      link.addEventListener("focus", () => moveIndicator(link, { hovering: true }));
    });

    nav.addEventListener("pointerleave", () => restoreIndicator());
    nav.addEventListener("focusout", () => {
      window.requestAnimationFrame(() => {
        if (!nav.contains(document.activeElement)) restoreIndicator();
      });
    });
    window.addEventListener("resize", () => restoreIndicator(true), { passive: true });
    document.fonts?.ready.then(() => restoreIndicator(true));
  });

  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = revealItems.indexOf(entry.target);
          window.setTimeout(() => entry.target.classList.add("is-visible"), Math.min(index, 4) * 45);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -4%" },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  if (sessionStorage.getItem("jamie-page-transition") === "1" && !reducedMotion) {
    sessionStorage.removeItem("jamie-page-transition");
    body.classList.add("page-entering");
    window.setTimeout(() => body.classList.remove("page-entering"), 460);
  }

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute("download") || link.target === "_blank") return;

    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

    const target = new URL(link.href, window.location.href);
    if (target.origin !== window.location.origin || !localPageNames.has(pageName(target))) return;
    if (target.pathname === window.location.pathname && target.hash) return;

    if (reducedMotion) return;
    event.preventDefault();
    body.classList.add("page-leaving");
    sessionStorage.setItem("jamie-page-transition", "1");
    window.setTimeout(() => window.location.assign(target.href), 220);
  });

  const setMenuOpen = (open, restoreFocus = false) => {
    const toggle = document.querySelector(".mobile-menu-toggle");
    const panel = document.querySelector(".mobile-menu-panel");
    body.classList.toggle("menu-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (panel) panel.inert = !open;
    panel?.setAttribute("aria-hidden", String(!open));
    if (open) window.setTimeout(() => { if (body.classList.contains("menu-open")) panel?.querySelector("a, button")?.focus(); }, 40);
    else if (restoreFocus) toggle?.focus();
  };

  if (header) {
    const toggle = document.createElement("button");
    toggle.className = "mobile-menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "mobile-menu");
    toggle.innerHTML = '<span class="mobile-menu-toggle__icon" aria-hidden="true"></span>';
    header.append(toggle);

    const panel = document.createElement("nav");
    panel.id = "mobile-menu";
    panel.inert = true;
    panel.className = "mobile-menu-panel";
    panel.setAttribute("aria-label", "Mobile navigation");
    panel.setAttribute("aria-hidden", "true");

    const canonicalLinks = isCasePage
      ? [["work.html", "Back to selected work"], ...chapterSourceLinks.map((link) => [link.getAttribute("href"), link.textContent.replace(/^\s*\d+\s*/, "").trim()])]
      : primaryLinks.map(([href, label]) => [href, label === "Work" ? "Selected Work" : label]);

    canonicalLinks.forEach(([href, label]) => {
      const link = document.createElement("a");
      link.href = cleanHref(href);
      link.textContent = label;
      if (currentPage === href) link.setAttribute("aria-current", "page");
      panel.append(link);
    });

    const contactButton = document.createElement("button");
    contactButton.type = "button";
    contactButton.textContent = "Contact";
    contactButton.setAttribute("data-contact-open", "");
    panel.append(contactButton);

    const resume = document.createElement("a");
    resume.href = "https://drive.google.com/file/d/1iY-L74mCpPvNsb8b0_ToLf7a3uzmFdbj/view?usp=sharing";
    resume.textContent = "Resume";
    resume.target = "_blank";
    resume.rel = "noopener noreferrer";
    resume.setAttribute("aria-label", "View Jamie Zhou resume in Google Drive (opens in a new tab)");
    panel.append(resume);

    header.insertAdjacentElement("afterend", panel);
    toggle.addEventListener("click", () => setMenuOpen(!body.classList.contains("menu-open")));
    panel.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) setMenuOpen(false);
    });
  }

  window.addEventListener("pageshow", () => body.classList.remove("page-leaving", "page-entering"));
  window.addEventListener("resize", () => {if (innerWidth > 820 && body.classList.contains("menu-open")) setMenuOpen(false);});

  const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const openContact = (trigger) => {
    if (!contactModal) {
      window.location.href = "mailto:Jamiechou2004@outlook.com";
      return;
    }
    lastContactTrigger = trigger?.closest?.(".mobile-menu-panel")
      ? document.querySelector(".mobile-menu-toggle")
      : trigger || document.activeElement;
    contactModal.hidden = false;
    body.classList.add("contact-modal-open");
    requestAnimationFrame(() => {
      contactModal.classList.add("is-open");
      contactModal.querySelector(".contact-modal__close")?.focus();
    });
  };

  const closeContact = () => {
    if (!contactModal || contactModal.hidden) return;
    contactModal.classList.remove("is-open");
    body.classList.remove("contact-modal-open");
    window.setTimeout(() => {
      contactModal.hidden = true;
      if (lastContactTrigger instanceof HTMLElement) lastContactTrigger.focus();
    }, reducedMotion ? 0 : 210);
  };

  document.addEventListener("click", (event) => {
    const opener = event.target instanceof Element ? event.target.closest("[data-contact-open]") : null;
    if (opener) {
      event.preventDefault();
      setMenuOpen(false);
      openContact(opener);
      return;
    }
    if (event.target instanceof Element && event.target.closest("[data-contact-close]")) closeContact();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (contactModal && !contactModal.hidden) closeContact();
      else if (body.classList.contains("menu-open")) setMenuOpen(false, true);
    }

    if (event.key === "Tab" && body.classList.contains("menu-open") && contactModal.hidden) {
      const items = [...document.querySelectorAll(".mobile-menu-toggle,.mobile-menu-panel a,.mobile-menu-panel button")].filter(el => el.getClientRects().length);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {event.preventDefault();last?.focus();}
      else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first?.focus();}
      return;
    }
    if (event.key !== "Tab" || !contactModal || contactModal.hidden) return;
    const focusable = Array.from(contactModal.querySelectorAll(focusableSelector)).filter(
      (item) => item instanceof HTMLElement && !item.hidden && item.tabIndex >= 0,
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".portfolio-hero__showcase, .work-featured, .work-card, .lab-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--card-x", `${x * 5}px`);
        card.style.setProperty("--card-y", `${y * 5}px`);
        card.style.setProperty("--media-x", `${x * 8}px`);
        card.style.setProperty("--media-y", `${y * 8}px`);
        card.style.setProperty("--media-x-inverse", `${x * -7}px`);
        card.style.setProperty("--media-y-inverse", `${y * -7}px`);
      });

      card.addEventListener("pointerleave", () => {
        ["--card-x", "--card-y", "--media-x", "--media-y", "--media-x-inverse", "--media-y-inverse"].forEach((name) => card.style.removeProperty(name));
      });
    });
  }

  const chapterNav = document.querySelector(".case-chapter-nav");
  const chapterLinks = Array.from(document.querySelectorAll(".case-chapter-nav a[href^='#']"));
  const chapterSections = chapterLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (chapterNav && chapterLinks.length && chapterSections.length) {
    let activeChapterId = "";
    let chapterScrollFrame = 0;

    const positionChapterPill = (link) => {
      if (!(link instanceof HTMLElement)) return;
      window.requestAnimationFrame(() => {
        chapterNav.style.setProperty("--chapter-pill-x", `${link.offsetLeft}px`);
        chapterNav.style.setProperty("--chapter-pill-width", `${link.offsetWidth}px`);
        chapterNav.classList.add("has-active-chapter");

        const linkStart = link.offsetLeft;
        const linkEnd = linkStart + link.offsetWidth;
        const visibleStart = chapterNav.scrollLeft;
        const visibleEnd = visibleStart + chapterNav.clientWidth;
        if (linkStart < visibleStart + 8 || linkEnd > visibleEnd - 8) {
          chapterNav.scrollTo({
            left: Math.max(0, linkStart - (chapterNav.clientWidth - link.offsetWidth) / 2),
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
      });
    };

    const setChapter = (id) => {
      if (!id || id === activeChapterId) return;
      activeChapterId = id;
      let activeLink = null;
      chapterLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
          activeLink = link;
        } else {
          link.removeAttribute("aria-current");
        }
      });
      document.querySelectorAll("[data-case-rail-link]").forEach((link) => {
        const active = link.getAttribute("data-case-rail-link") === id;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      positionChapterPill(activeLink);
    };

    const syncChapterToScroll = () => {
      if (chapterScrollFrame) return;
      chapterScrollFrame = window.requestAnimationFrame(() => {
        chapterScrollFrame = 0;
        const activationLine = Math.min(280, window.innerHeight * 0.32);
        let currentSection = chapterSections[0];
        chapterSections.forEach((section) => {
          if (section.getBoundingClientRect().top <= activationLine) currentSection = section;
        });
        setChapter(currentSection.id);
      });
    };

    chapterLinks.forEach((link) => {
      link.addEventListener("click", () => setChapter(link.getAttribute("href").slice(1)));
    });

    window.addEventListener("scroll", syncChapterToScroll, { passive: true });
    window.addEventListener("hashchange", syncChapterToScroll);
    window.addEventListener("load", syncChapterToScroll, { once: true });
    window.addEventListener(
      "resize",
      () => {
        positionChapterPill(chapterNav.querySelector(".is-active"));
        syncChapterToScroll();
      },
      { passive: true },
    );

    syncChapterToScroll();
    window.setTimeout(syncChapterToScroll, 180);
  }

  if (body.classList.contains("portfolio-redesign") && !document.querySelector(".site-footer")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="site-footer__inner">
        <div>
          <strong>Jamie Zhou</strong>
          <p>AI-native product designer · Research, growth, systems, motion</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="/work">Work</a>
          <a href="/lab">Gallery</a>
          <a href="/about">About</a>
          <a href="mailto:Jamiechou2004@outlook.com">Email</a>
          <a href="https://www.linkedin.com/in/jamie-zihan-chou/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/jamiechou2004" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>`;
    body.append(footer);
  }
  if (isHomePreview) {
    document.querySelectorAll('a[href="/"]').forEach(link => {
      link.href = window.location.pathname;
    });
  }

  const coverVideos = [...document.querySelectorAll('[data-cover-video]')];
  let animationPaused = false;
  let animationToggle;
  if (coverVideos.length && !body.hasAttribute("data-home-motion")) {
    animationToggle = document.createElement('button');
    animationToggle.type = 'button';
    animationToggle.className = 'cover-motion-toggle';
    animationToggle.textContent = 'Pause animation';
    animationToggle.setAttribute('aria-pressed', 'false');
    const placement = document.querySelector('.hp-heading,.portfolio-section-heading');
    placement?.append(animationToggle);
    animationToggle.addEventListener('click', () => {
      animationPaused = !animationPaused;
      animationToggle.textContent = animationPaused ? 'Play animation' : 'Pause animation';
      animationToggle.setAttribute('aria-pressed', String(animationPaused));
      document.dispatchEvent(new Event('cover-playback-change'));
    });
  }
  coverVideos.forEach(video => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    const sync = () => {
      if (animationToggle) animationToggle.hidden = motion.matches;
      if (motion.matches || animationPaused || document.hidden || !visible) video.pause();
      else video.play().catch(() => {});
    };
    document.addEventListener('cover-playback-change', sync);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => {visible = entries[0].isIntersecting; sync();}, {threshold: .05}).observe(video);
    sync();
  });
})();

// Approved compact navigation, September 2026.
document.addEventListener('DOMContentLoaded',()=>{
const shapes={
 'work.html':'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M8 5V3h8v2M3 10h18M10 10v3h4v-3"/>',
 'about.html':'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
 'lab.html':'<path d="M9 3h6M10 3v6l-6 10a1.4 1.4 0 0 0 1.2 2h13.6a1.4 1.4 0 0 0 1.2-2L14 9V3M7 15h10"/><path d="M10 18h.01M14 17h.01"/>',
 'resume':'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/>',
 'linkedin':'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 10v7M7 7h.01M11 17v-7M11 13a3 3 0 0 1 6 0v4"/>',
 'github':'<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.6m12 5v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6a4.3 4.3 0 0 0-.1-3.3s-1-.3-3.5 1.3a12.2 12.2 0 0 0-6.3 0C6.1 2.4 5 2.7 5 2.7A4.3 4.3 0 0 0 4.9 6a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6A2.9 2.9 0 0 0 8.3 17v4.4"/>',
 'email':'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>'
};
for(const a of document.querySelectorAll('.portfolio-rail__link')){
 const href=a.getAttribute('href')||'';let key=href.split('#')[0].split('/').pop();if(key&&!key.includes('.'))key+='.html';if(a.dataset.label==='Resume'||href.includes('Resume'))key='resume';if(href.includes('linkedin'))key='linkedin';if(href.includes('github.com'))key='github';if(a.hasAttribute('data-contact-open'))key='email';
 const icon=document.createElement('span');icon.className='np-icon';icon.setAttribute('aria-hidden','true');
 icon.innerHTML=shapes[key]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${shapes[key]}</svg>`:({ 'chance.html':'01','shopwise.html':'02','axel.html':'03','tiktok.html':'04','honda.html':'05','deloitte.html':'06'}[key]||a.querySelector('.portfolio-rail__index')?.textContent.trim()||'•');a.prepend(icon);
 if(['chance.html','shopwise.html','axel.html','tiktok.html','honda.html','deloitte.html'].includes(key)||href.startsWith('#')){a.classList.add('np-project');icon.classList.add('np-project-number');}
 if(!a.hasAttribute('aria-label'))a.setAttribute('aria-label',a.dataset.label||a.textContent.trim());

}
// Unavailable work remains visible without offering a navigation action.
for(const link of document.querySelectorAll('a[href]')){
 if((link.getAttribute('href')||'').startsWith('#'))continue;
 if(/\/(deloitte|honda)(\.html)?$/.test(new URL(link.href,location.href).pathname)){
  const label=document.createElement('span');
  for(const attr of link.attributes)if(!['href','target','download','tabindex','role'].includes(attr.name))label.setAttribute(attr.name,attr.value);
  label.innerHTML=link.innerHTML;label.setAttribute('aria-disabled','true');label.classList.add('portfolio-unavailable');label.removeAttribute('title');label.dataset.workInProgress='';label.setAttribute('aria-label',(/\/honda(\.html)?$/.test(new URL(link.href,location.href).pathname)?'HondaConnect':'Deloitte x SCADpro')+' — Still working on it');link.replaceWith(label);
  const railLabel=label.querySelector('.portfolio-rail__label');if(railLabel&&!railLabel.querySelector('.np-wip'))railLabel.insertAdjacentHTML('beforeend','<svg class="np-wip" width="20" height="20" style="display:inline-block;margin-left:6px;vertical-align:-3px;flex:none" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect x="13" y="32" width="5" height="5" rx="1.6" fill="#262728"/><rect x="22" y="32" width="5" height="5" rx="1.6" fill="#262728"/><rect x="7" y="11" width="26" height="24" rx="7" fill="#2a2b2c"/><rect x="14" y="21" width="2.6" height="5" rx="1.3" fill="#fff"/><rect x="23.4" y="21" width="2.6" height="5" rx="1.3" fill="#fff"/><path d="M9 14C9 3 31 3 31 14Z" fill="#ee9a5d"/><rect x="5" y="12.5" width="30" height="4" rx="2" fill="#e3874a"/></svg>');
 }
}
});

// Motion's hover/press gestures animate only the ribbon image, not its hit area.
document.addEventListener('DOMContentLoaded', () => {
  const logos = [...document.querySelectorAll('.portfolio-rail__brand, .site-header .brand')]
    .filter(link => link.querySelector('img'));
  if (!logos.length) return;
  const script = document.createElement('script');
  script.src = '/vendor/motion-12.23.24.js';
  script.onload = () => {
    const { animate, hover, press } = window.Motion;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    logos.forEach(link => {
      const image = link.querySelector('img');
      let over = false, down = false, animation;
      const update = () => {
        animation?.stop();
        const state = reduced.matches ? { scale: 1, rotate: 0, y: 0 }
          : down ? { scale: .96, rotate: 0, y: 0 }
          : over ? { scale: 1.04, rotate: -3, y: -2 }
          : { scale: 1, rotate: 0, y: 0 };
        animation = animate(image, state, reduced.matches
          ? { duration: 0 }
          : { type: 'spring', stiffness: 380, damping: 27, mass: .6 });
      };
      hover(link, () => { over = true; update(); return () => { over = false; update(); }; });
      press(link, () => { down = true; update(); return () => { down = false; update(); }; });
      reduced.addEventListener('change', update);
      addEventListener('blur', () => { over = down = false; update(); });
      addEventListener('pageshow', () => { over = down = false; update(); });
    });
  };
  document.head.append(script);
});

// Collapsed rail: one floating name pill for whichever item is hovered or focused.
// It lives on <body> so the scrollable table of contents can't clip it, and it glides
// between items instead of blinking, so scanning 01–14 reads like a preview.
document.addEventListener('DOMContentLoaded', () => {
  const rail = document.querySelector('.portfolio-rail');
  if (!rail) return;
  const tip = document.createElement('div');
  tip.className = 'rail-tip';
  tip.setAttribute('aria-hidden', 'true');
  document.body.append(tip);
  let showTimer = 0, hideTimer = 0, current = null;
  const place = (link) => {
    const r = link.getBoundingClientRect(), rr = rail.getBoundingClientRect();
    const z = (document.documentElement.currentCSSZoom||1);
    tip.style.setProperty('--tip-x', `${rr.right / z + 10}px`);
    tip.style.setProperty('--tip-y', `${(r.top + r.height / 2) / z}px`);
  };
  const show = (link) => {
    if (!rail.classList.contains('is-collapsed')) return;
    const label = link.dataset.label || link.getAttribute('aria-label');
    if (!label) return;
    clearTimeout(hideTimer);
    const visible = tip.classList.contains('is-on');
    current = link;
    tip.textContent = label;
    place(link);
    tip.classList.toggle('is-glide', visible);
    clearTimeout(showTimer);
    if (visible) return;
    showTimer = setTimeout(() => current === link && tip.classList.add('is-on'), 160);
  };
  const hide = () => {
    clearTimeout(showTimer);
    hideTimer = setTimeout(() => { current = null; tip.classList.remove('is-on', 'is-glide'); }, 80);
  };
  rail.addEventListener('pointerover', (e) => {
    const link = e.target.closest('.portfolio-rail__link');
    if (link && e.pointerType !== 'touch') show(link);
  });
  rail.addEventListener('pointerout', (e) => {
    const link = e.target.closest('.portfolio-rail__link');
    if (link && !link.contains(e.relatedTarget)) hide();
  });
  rail.addEventListener('focusin', (e) => {
    const link = e.target.closest('.portfolio-rail__link');
    if (link && link.matches(':focus-visible')) { show(link); tip.classList.add('is-on'); }
  });
  rail.addEventListener('focusout', hide);
  rail.querySelector('.portfolio-rail__section--case')?.addEventListener('scroll', () => current && place(current), { passive: true });
  rail.querySelector('.portfolio-rail__toggle')?.addEventListener('click', () => { current = null; tip.classList.remove('is-on', 'is-glide'); });
});
