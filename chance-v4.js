/* v4: highlight the chapter tab for the section in view. That's all the script does. */
(() => {
  const tabs = [...document.querySelectorAll(".v-tabs a")];
  const secs = tabs.map((a) => document.querySelector(a.getAttribute("href")));
  let raf = 0;
  const sync = () => {
    raf = 0;
    const line = innerHeight * 0.3;
    let i = 0;
    secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top <= line) i = k; });
    tabs.forEach((a, k) => a.classList.toggle("is-on", k === i));
    const on = tabs[i];
    const bar = on.closest("ol");
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: on.offsetLeft - 20, behavior: "smooth" });
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
  sync();
})();
