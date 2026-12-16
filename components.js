/* Portfolio component library behaviours (v1, 2026-12-16). Pairs with components.css. */
(() => {
  const ICON = {
    link: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/></svg>',
  };

  // Reveal card: whole card toggles; one open at a time inside a .jz-reveal-list.
  document.querySelectorAll(".jz-reveal__head").forEach((head, i) => {
    const body = head.nextElementSibling;
    if (body && !body.id) body.id = `jz-reveal-${i}`;
    head.setAttribute("aria-expanded", "false");
    if (body) head.setAttribute("aria-controls", body.id);
    head.addEventListener("click", () => {
      const open = head.getAttribute("aria-expanded") !== "true";
      const list = head.closest(".jz-reveal-list");
      if (list) list.querySelectorAll(".jz-reveal__head[aria-expanded='true']").forEach((h) => h.setAttribute("aria-expanded", "false"));
      head.setAttribute("aria-expanded", String(open));
    });
  });
  // Clicking anywhere on the card (not just the header row) toggles it too.
  document.querySelectorAll(".jz-reveal").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".jz-reveal__head")) return;
      card.querySelector(".jz-reveal__head")?.click();
    });
  });

  // Section heading: hover reveals a link icon that copies the section URL.
  document.querySelectorAll(".jz-heading[data-anchor]").forEach((h) => {
    const id = h.dataset.anchor;
    const a = document.createElement("a");
    a.className = "jz-heading__anchor";
    a.href = `#${id}`;
    a.setAttribute("aria-label", "Copy link to this section");
    a.innerHTML = ICON.link;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const url = `${location.origin}${location.pathname}#${id}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      history.replaceState(null, "", `#${id}`);
      a.style.color = "var(--ink)";
      setTimeout(() => (a.style.color = ""), 900);
    });
    h.prepend(a);
  });

  // Flow strip: circle arrows scroll the track one card at a time.
  document.querySelectorAll(".jz-strip").forEach((strip) => {
    const track = strip.querySelector(".jz-strip__track");
    const [prev, next] = strip.querySelectorAll(".jz-strip__nav .jz-icon-btn");
    if (!track || !prev || !next) return;
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 240) + 20;
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    const sync = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
      strip.querySelector(".jz-strip__nav").style.display = track.scrollWidth > track.clientWidth + 4 ? "" : "none";
    };
    track.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
  });

  // Scroll story: the step nearest the viewport centre becomes active and swaps the sticky screen.
  document.querySelectorAll(".jz-story").forEach((story) => {
    const steps = [...story.querySelectorAll(".jz-story__step")];
    const imgs = [...story.querySelectorAll(".jz-story__frame img")];
    const set = (i) => {
      steps.forEach((s, j) => s.classList.toggle("is-active", j === i));
      imgs.forEach((im, j) => im.classList.toggle("is-active", j === i));
    };
    set(0);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && set(steps.indexOf(en.target))),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    steps.forEach((s, i) => {
      io.observe(s);
      s.addEventListener("click", () => s.scrollIntoView({ behavior: "smooth", block: "center" }));
    });
  });
})();
