/* Reading log for the A/B preview pages. Stores events in localStorage only (nothing is sent anywhere). */
(() => {
  const v = document.documentElement.dataset.ab || "?";
  const key = `ab-log-${v}`;
  const t0 = Date.now();
  let log = [];
  try { log = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  const session = Math.random().toString(36).slice(2, 7);
  const add = (type, detail) => {
    log.push({ s: session, t: Math.round((Date.now() - t0) / 100) / 10, type, detail });
    try { localStorage.setItem(key, JSON.stringify(log.slice(-800))); } catch {}
  };
  add("open", `${innerWidth}x${innerHeight}`);
  const describe = (el) => {
    const c = el.closest("a,button,[role=button],summary,.cv2-item,.sw-card,figure") || el;
    const txt = (c.getAttribute("aria-label") || c.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
    return `${c.tagName.toLowerCase()}.${String(c.className || "").split(" ")[0]} "${txt}"`;
  };
  document.addEventListener("click", (e) => add("click", describe(e.target)), true);
  let last = "";
  let maxDepth = 0;
  const watch = () => {
    const l = document.querySelector(".case-dock__current .case-pill__label");
    const name = l ? l.textContent.trim() : "";
    if (name && name !== last) { last = name; add("section", name); }
    const d = Math.round((scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100);
    if (d >= maxDepth + 10) { maxDepth = d - (d % 10); add("depth", `${maxDepth}%`); }
  };
  addEventListener("scroll", () => requestAnimationFrame(watch), { passive: true });
  addEventListener("pagehide", () => add("leave", `max ${maxDepth}%`));
})();
