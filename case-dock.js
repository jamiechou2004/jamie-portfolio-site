/* Bottom-center section dock for case pages (body[data-case-dock]).
   Reads chapters from the hidden .case-chapter-nav, shows the current one in a black pill,
   prev/next arrows step through, tapping the pill grows the same container upward into the section menu. */
(() => {
  const body = document.body;
  if (!body || !body.hasAttribute("data-case-dock")) return;
  const links = [...document.querySelectorAll(".case-chapter-nav a[href^='#']")];
  const items = links
    .map((a, i) => ({ id: a.getAttribute("href").slice(1), label: a.textContent.trim().replace(/^\d{1,2}(?!\d)\s*[\/·.:-]?\s*/, ""), num: String(i + 1).padStart(2, "0") }))
    .filter((it) => document.getElementById(it.id));
  if (!items.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chev = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  const back = document.createElement("a");
  back.className = "case-back case-glass";
  back.href = "/work.html";
  back.setAttribute("aria-label", "Back to Work");
  back.innerHTML = chev("M15 5l-7 7 7 7");

  const dock = document.createElement("nav");
  dock.className = "case-dock case-glass";
  dock.setAttribute("aria-label", "Sections");
  dock.innerHTML = `
    <div class="case-dock__menu" id="case-dock-menu"><div><ol>${items
      .map((it) => `<li><a class="case-pill" href="#${it.id}" data-dock-id="${it.id}"><span class="case-pill__num">${it.num}</span><span class="case-pill__label">${it.label}</span></a></li>`)
      .join("")}</ol></div></div>
    <div class="case-dock__row">
      <button class="case-dock__step" type="button" data-step="-1" aria-label="Previous section">${chev("M15 5l-7 7 7 7")}</button>
      <button class="case-pill case-dock__current" type="button" aria-expanded="false" aria-controls="case-dock-menu">
        <span class="case-pill__num"></span><span class="case-pill__label"></span>
        <svg class="case-dock__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>
        <i class="case-dock__bar" aria-hidden="true"></i>
      </button>
      <button class="case-dock__step" type="button" data-step="1" aria-label="Next section">${chev("M9 5l7 7-7 7")}</button>
    </div>`;

  body.append(back, dock);

  const current = dock.querySelector(".case-dock__current");
  const numEl = current.querySelector(".case-pill__num");
  const labelEl = current.querySelector(".case-pill__label");
  const prev = dock.querySelector('[data-step="-1"]');
  const next = dock.querySelector('[data-step="1"]');
  const menuLinks = [...dock.querySelectorAll("a[data-dock-id]")];
  let index = -1;

  const isOpen = () => dock.classList.contains("is-open");
  const setOpen = (open) => {
    dock.classList.toggle("is-open", open);
    current.setAttribute("aria-expanded", String(open));
    menuLinks.forEach((a) => (a.tabIndex = open ? 0 : -1));
  };
  setOpen(false);

  const setIndex = (i) => {
    if (i === index) return;
    index = i;
    numEl.textContent = items[i].num;
    // Reuse the menu label so translated text (i18n) carries over.
    labelEl.textContent = menuLinks[i].querySelector(".case-pill__label").textContent;
    labelEl.classList.remove("is-swap");
    void labelEl.offsetWidth;
    labelEl.classList.add("is-swap");
    prev.disabled = i === 0;
    next.disabled = i === items.length - 1;
    menuLinks.forEach((a, k) => {
      a.classList.toggle("is-current", k === i);
      if (k === i) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };

  const go = (i) => {
    const it = items[Math.max(0, Math.min(items.length - 1, i))];
    history.pushState(null, "", `#${it.id}`);
    document.getElementById(it.id).scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    setIndex(items.indexOf(it));
  };

  current.addEventListener("click", () => setOpen(!isOpen()));
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  dock.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-dock-id]");
    if (!a) return;
    e.preventDefault();
    setOpen(false);
    go(menuLinks.indexOf(a));
  });
  document.addEventListener("click", (e) => {
    if (isOpen() && !e.target.closest(".case-dock")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      current.focus();
    }
  });


  // Monochrome pages force dark text; keep text white on anything that sits on a dark fill
  // (black pills, pressed toggles, dark cards). Re-check after clicks since toggles change state.
  if (body.hasAttribute("data-case-mono")) {
    const main = document.querySelector("main");
    const dark = (c) => {
      const v = (c.match(/[\d.]+/g) || []).map(Number);
      if (v.length < 3 || (v.length > 3 && v[3] < 0.5)) return false;
      return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] < 110;
    };
    const markDark = () => {
      if (!main) return;
      main.querySelectorAll(".case-on-dark").forEach((el) => el.classList.remove("case-on-dark"));
      main.querySelectorAll("*").forEach((el) => {
        if (el.closest("svg")) return;
        if (dark(getComputedStyle(el).backgroundColor)) el.classList.add("case-on-dark");
      });
    };
    markDark();
    addEventListener("load", markDark);
    // Toggles fade their fill, so checking mid-fade misreads the colour (a just-unpressed
    // pill still looks dark and its label stays white on white). Re-check once fades settle.
    let pending = 0;
    const later = () => { clearTimeout(pending); pending = setTimeout(markDark, 60); };
    document.addEventListener("click", later);
    document.addEventListener("transitionend", (e) => {
      if (/background|^all$/.test(e.propertyName)) later();
    });
  }

  let frame = 0;
  const sync = () => {
    frame = 0;
    const line = Math.min(280, innerHeight * 0.35);
    let i = 0;
    items.forEach((it, k) => {
      if (document.getElementById(it.id).getBoundingClientRect().top <= line) i = k;
    });
    setIndex(i);
    const max = document.documentElement.scrollHeight - innerHeight;
    dock.style.setProperty("--case-progress", `${max > 0 ? (scrollY / max) * 100 : 0}%`);
  };
  addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(sync); }, { passive: true });
  addEventListener("resize", sync);
  // i18n may rewrite labels after load; refresh the pill text when the language changes.
  new MutationObserver(() => { const i = index; index = -1; setIndex(i < 0 ? 0 : i); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-language"] });
  sync();
})();
