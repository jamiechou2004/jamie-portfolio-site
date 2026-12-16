/* Bottom-center section dock for case pages (body[data-case-dock]).
   Reads chapters from the hidden .case-chapter-nav, shows the current one in a black pill,
   prev/next arrows step through, tapping the pill grows the same container upward into the section menu. */
(() => {
  const body = document.body;
  if (!body || !body.hasAttribute("data-case-dock")) return;
  const links = [...document.querySelectorAll(".case-chapter-nav a[href^='#']")];
  const strip = (t) => t.trim().replace(/^\d{1,2}(?!\d)\s*[\/·.:-]?\s*/, "");
  // Two-level mode: links carry data-group="Big section". Ungrouped links (the hero) stay top level.
  const grouped = links.some((a) => a.dataset.group);
  const groups = [];
  const items = links
    .map((a, i) => {
      const it = { id: a.getAttribute("href").slice(1), label: strip(a.textContent), num: String(i + 1).padStart(2, "0") };
      if (grouped) {
        const g = a.dataset.group;
        it.num = "";
        if (g) {
          let grp = groups.find((x) => x.name === g);
          if (!grp) groups.push((grp = { name: g, n: groups.length + 1, kids: [] }));
          it.group = grp;
          grp.kids.push(it);
        }
      }
      return it;
    })
    .filter((it) => document.getElementById(it.id));
  if (!items.length) return;
  if (grouped) buildGroups();

  // Page side: a big chapter opener before each group, and a clear black-pill tag on each sub-section.
  function buildGroups() {
    groups.forEach((grp) => {
      grp.kids = grp.kids.filter((k) => document.getElementById(k.id));
      if (!grp.kids.length) return;
      const solo = grp.kids.length === 1;
      grp.solo = solo;
      grp.id = `part-${grp.n}`;
      if (solo) grp.kids[0].label = grp.name;
      grp.kids.forEach((k, j) => (k.num = solo ? String(grp.n).padStart(2, "0") : `${grp.n}.${j + 1}`));
      const first = document.getElementById(grp.kids[0].id);
      const opener = document.createElement("header");
      opener.className = "case-part";
      opener.id = grp.id;
      opener.innerHTML = `<span class="case-part__num">${String(grp.n).padStart(2, "0")}</span><h2 class="case-part__title">${grp.name}</h2>${
        solo ? "" : `<ol class="case-part__kids">${grp.kids.map((k) => `<li><a class="case-part__kid" href="#${k.id}"><span>${k.num}</span><em>${k.label}</em><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M128 40v176M64 152l64 64 64-64" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`).join("")}</ol>`
      }`;
      first.before(opener);
      first.classList.add("case-part-first");
      grp.kids.forEach((k) => {
        const sec = document.getElementById(k.id);
        sec.classList.add("case-sub");
        const kicker = sec.querySelector(".cc-kicker, [class*=kicker], [class*=eyebrow]");
        if (kicker) kicker.classList.add("case-sub__old");
        if (solo) return;
        const tag = document.createElement("div");
        tag.className = "case-sub__tag";
        tag.innerHTML = `<span class="case-sub__num">${k.num}</span><span class="case-sub__group">${grp.name}</span><span class="case-sub__name">${k.label}</span>`;
        const head = kicker || sec.querySelector("h2");
        if (head) head.before(tag);
        else sec.prepend(tag);
      });
      // the first child starts where the opener starts, so the dock switches at the opener
      grp.kids[0].anchor = opener;
    });
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chev = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  function pill(it) {
    return `<li><a class="case-pill" href="#${it.id}" data-dock-id="${it.id}"><span class="case-pill__num">${it.num}</span><span class="case-pill__label">${it.label}</span></a></li>`;
  }
  function groupedMenu() {
    let html = "";
    items.forEach((it) => {
      if (!it.group) html += `<ol class="case-dock__top">${pill(it)}</ol>`;
      else if (it.group.kids[0] === it) {
        const g = it.group;
        html += g.solo
          ? `<ol class="case-dock__top">${pill(it)}</ol>`
          : `<div class="case-dock__grp"><a class="case-dock__gname" href="#${g.id}"><span>${String(g.n).padStart(2, "0")}</span>${g.name}</a><ol>${g.kids.map(pill).join("")}</ol></div>`;
      }
    });
    return html;
  }

  const back = document.createElement("a");
  back.className = "case-back case-glass";
  back.href = "/work.html";
  back.setAttribute("aria-label", "Back to Work");
  back.innerHTML = chev("M15 5l-7 7 7 7");

  const dock = document.createElement("nav");
  dock.className = "case-dock case-glass";
  dock.setAttribute("aria-label", "Sections");
  dock.innerHTML = `
    <div class="case-dock__menu" id="case-dock-menu"><div>${grouped ? groupedMenu() : `<ol>${items.map(pill).join("")}</ol>`}</div></div>
    <div class="case-dock__row">
      <button class="case-dock__step" type="button" data-step="-1" aria-label="Previous section">${chev("M15 5l-7 7 7 7")}</button>
      <button class="case-pill case-dock__current" type="button" aria-expanded="false" aria-controls="case-dock-menu">
        <span class="case-pill__num"></span><span class="case-pill__label"></span>
        <svg class="case-dock__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>
        ${grouped ? `<span class="case-dock__segs" aria-hidden="true">${groups.filter((g) => g.id).map(() => "<i><b></b></i>").join("")}</span>` : `<i class="case-dock__bar" aria-hidden="true"></i>`}
      </button>
      <button class="case-dock__step" type="button" data-step="1" aria-label="Next section">${chev("M9 5l7 7-7 7")}</button>
    </div>`;

  if (grouped) dock.setAttribute("data-grouped", "");
  // After an in-page jump, a round "return" button brings the reader back to where they were.
  const ret = document.createElement("button");
  ret.type = "button";
  ret.className = "case-return case-glass";
  ret.setAttribute("aria-label", "Back to where you were");
  ret.innerHTML = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M80 136 32 88l48-48M32 88h128a64 64 0 0 1 0 128H88" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  body.append(back, dock, ret);
  let returnTo = null;
  let returnAt = 0;
  const showReturn = (y) => { returnTo = y; returnAt = performance.now(); ret.classList.add("is-on"); };
  const hideReturn = () => { returnTo = null; ret.classList.remove("is-on"); };
  ret.addEventListener("click", () => {
    if (returnTo == null) return;
    scrollTo({ top: returnTo, behavior: reduced ? "auto" : "smooth" });
    hideReturn();
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".case-part__kid");
    if (!a) return;
    e.preventDefault();
    const y = scrollY;
    const id = a.getAttribute("href").slice(1);
    history.pushState(null, "", `#${id}`);
    document.getElementById(id).scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    showReturn(y);
  });

  const current = dock.querySelector(".case-dock__current");
  const numEl = current.querySelector(".case-pill__num");
  const labelEl = current.querySelector(".case-pill__label");
  const prev = dock.querySelector('[data-step="-1"]');
  const next = dock.querySelector('[data-step="1"]');
  const menuLinks = [...dock.querySelectorAll("a[data-dock-id]")];
  const groupLinks = [...dock.querySelectorAll(".case-dock__gname")];
  let index = -1;

  const isOpen = () => dock.classList.contains("is-open");
  const setOpen = (open) => {
    dock.classList.toggle("is-open", open);
    current.setAttribute("aria-expanded", String(open));
    [...menuLinks, ...groupLinks].forEach((a) => (a.tabIndex = open ? 0 : -1));
  };
  setOpen(false);

  const setIndex = (i) => {
    if (i === index) return;
    index = i;
    numEl.textContent = items[i].num;
    // Reuse the menu label so translated text (i18n) carries over.
    labelEl.textContent = menuLinks[i].querySelector(".case-pill__label").textContent;
    // Grouped pages: name only; the part shows as a segment in the line under it.
    numEl.hidden = grouped || !items[i].num;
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
    const ga = e.target.closest(".case-dock__gname");
    if (ga) {
      e.preventDefault();
      setOpen(false);
      const id = ga.getAttribute("href").slice(1);
      history.pushState(null, "", `#${id}`);
      document.getElementById(id).scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      return;
    }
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
      if ((it.anchor || document.getElementById(it.id)).getBoundingClientRect().top <= line) i = k;
    });
    setIndex(i);
    const max = document.documentElement.scrollHeight - innerHeight;
    dock.style.setProperty("--case-progress", `${max > 0 ? (scrollY / max) * 100 : 0}%`);
    if (grouped) {
      const parts = groups.filter((g) => g.id).map((g) => document.getElementById(g.id));
      const segs = dock.querySelectorAll(".case-dock__segs b");
      const pos = scrollY + line;
      const docEnd = document.documentElement.scrollHeight;
      parts.forEach((el, k) => {
        const a = el.getBoundingClientRect().top + scrollY;
        const b = k + 1 < parts.length ? parts[k + 1].getBoundingClientRect().top + scrollY : docEnd;
        const f = scrollY >= max - 2 ? 1 : Math.max(0, Math.min(1, (pos - a) / Math.max(1, b - a)));
        segs[k].style.transform = `scaleX(${f})`;
      });
    }
  };
  addEventListener("scroll", () => {
    if (returnTo != null && performance.now() - returnAt > 1200 && scrollY <= returnTo + 4) hideReturn();
    if (!frame) frame = requestAnimationFrame(sync);
  }, { passive: true });
  addEventListener("resize", sync);
  // i18n may rewrite labels after load; refresh the pill text when the language changes.
  new MutationObserver(() => { const i = index; index = -1; setIndex(i < 0 ? 0 : i); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-language"] });
  sync();
})();
