/* Bottom-center section dock for case pages (body[data-case-dock]).
   Reads chapters from the hidden .case-chapter-nav, shows the current one in a black pill,
   prev/next arrows step through, tapping the pill opens a glass sheet with every section. */
(() => {
  const body = document.body;
  if (!body || !body.hasAttribute("data-case-dock")) return;
  const links = [...document.querySelectorAll(".case-chapter-nav a[href^='#']")];
  const items = links
    .map((a, i) => ({ id: a.getAttribute("href").slice(1), label: a.textContent.trim(), num: String(i + 1).padStart(2, "0") }))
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
    <button class="case-dock__step" type="button" data-step="-1" aria-label="Previous section">${chev("M15 5l-7 7 7 7")}</button>
    <button class="case-dock__current" type="button" aria-expanded="false" aria-controls="case-sheet">
      <span class="case-dock__num"></span><span class="case-dock__label"></span>
      <svg class="case-dock__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>
      <i class="case-dock__bar" aria-hidden="true"></i>
    </button>
    <button class="case-dock__step" type="button" data-step="1" aria-label="Next section">${chev("M9 5l7 7-7 7")}</button>`;

  const sheet = document.createElement("div");
  sheet.className = "case-sheet case-glass";
  sheet.id = "case-sheet";
  sheet.innerHTML = `<ol>${items.map((it) => `<li><a href="#${it.id}" data-dock-id="${it.id}"><span>${it.num}</span>${it.label}</a></li>`).join("")}</ol>`;

  body.append(back, sheet, dock);

  const current = dock.querySelector(".case-dock__current");
  const numEl = dock.querySelector(".case-dock__num");
  const labelEl = dock.querySelector(".case-dock__label");
  const prev = dock.querySelector('[data-step="-1"]');
  const next = dock.querySelector('[data-step="1"]');
  const sheetLinks = [...sheet.querySelectorAll("a")];
  let index = -1;

  const setOpen = (open) => {
    dock.classList.toggle("is-open", open);
    sheet.classList.toggle("is-open", open);
    current.setAttribute("aria-expanded", String(open));
  };

  const setIndex = (i) => {
    if (i === index) return;
    index = i;
    const it = items[i];
    numEl.textContent = it.num;
    // Label from the sheet link so translated text (i18n) is reused.
    const link = sheetLinks[i];
    labelEl.textContent = link ? [...link.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join("").trim() : it.label;
    labelEl.classList.remove("is-swap");
    void labelEl.offsetWidth;
    labelEl.classList.add("is-swap");
    prev.disabled = i === 0;
    next.disabled = i === items.length - 1;
    sheetLinks.forEach((a, k) => {
      a.classList.toggle("is-current", k === i);
      if (k === i) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };

  const go = (i) => {
    const it = items[Math.max(0, Math.min(items.length - 1, i))];
    const el = document.getElementById(it.id);
    history.pushState(null, "", `#${it.id}`);
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    setIndex(items.indexOf(it));
  };

  current.addEventListener("click", () => setOpen(!sheet.classList.contains("is-open")));
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  sheet.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-dock-id]");
    if (!a) return;
    e.preventDefault();
    setOpen(false);
    go(sheetLinks.indexOf(a));
  });
  document.addEventListener("click", (e) => {
    if (sheet.classList.contains("is-open") && !e.target.closest(".case-sheet, .case-dock")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet.classList.contains("is-open")) {
      setOpen(false);
      current.focus();
    }
  });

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
