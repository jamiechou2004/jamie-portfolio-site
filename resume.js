/* 中文 shows, opens and downloads the Chinese résumé; English the English one. */
(() => {
  const html = document.documentElement;
  const links = [...document.querySelectorAll(".resume-page a[data-zh-href]")].map((a) => ({ a, href: a.getAttribute("href"), name: a.getAttribute("download") }));
  const sync = () => {
    const zh = html.dataset.language === "zh";
    for (const { a, href, name } of links) {
      a.setAttribute("href", zh ? a.dataset.zhHref : href);
      if (name) a.setAttribute("download", zh ? a.dataset.zhDownload : name);
    }
  };
  sync();
  new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ["data-language"] });
  // Fetch the other language once the page has settled, so switching is instant.
  const warm = () => document.querySelectorAll(".rs-paper img").forEach((img) => { img.loading = "eager"; });
  if (document.readyState === "complete") warm(); else addEventListener("load", warm);
})();

(() => {
  const btn = document.querySelector("[data-copy-email]");
  if (!btn) return;
  const label = btn.querySelector("[data-rs-label]");
  const original = label.textContent;
  let t;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.copyEmail;
    try { await navigator.clipboard.writeText(email); label.textContent = "Copied"; }
    catch { location.href = "mailto:" + email; return; }
    btn.classList.add("is-done");
    clearTimeout(t);
    t = setTimeout(() => { label.textContent = original; btn.classList.remove("is-done"); }, 1600);
  });
})();

/* The Ask guide follows the part of the résumé being read and swaps in questions about it.
   Positions are fractions of the page image; update them when the résumé layout changes. */
(() => {
  const guide = document.querySelector(".rs-guide"), paper = document.querySelector(".rs-paper a");
  if (!guide || !guide.askGuide || !paper) return;
  const wide = matchMedia("(min-width: 1181px)");
  const SIDE = 0.64; // the right-hand column starts here
  const intro = { at: 0.055, suggest: [["Why should we hire Jamie?", "为什么要录用 Jamie？"], ["What makes him AI-native?", "他的 AI-native 体现在哪？"], ["Which project should I see first?", "我应该先看哪个项目？"]] };
  const school = { at: 0.17, suggest: [["What has he done beyond school?", "课堂之外他做过什么？"], ["Which project did he do solo?", "哪个项目是他独立完成的？"]] };
  const left = [
    [0.155, intro],
    [0.268, school],
    [0.495, { at: 0.3, suggest: [["How did he decide what the AI says first?", "他怎么决定 AI 先说什么？"], ["How did he build the photo agents?", "照片 agent 是怎么做出来的？"], ["How did he get people to come back?", "他怎么让用户愿意回来？"]] }],
    [0.617, { at: 0.5, suggest: [["What did the client add to its roadmap?", "客户把什么加进了路线图？"], ["What research was behind V-safe?", "V-safe 背后做了哪些研究？"]] }],
    [0.752, { at: 0.625, suggest: [["How did he find 100+ user needs?", "100 多个用户需求是怎么找到的？"], ["What did the L’Oréal testing change?", "L’Oréal 的测试带来了什么改变？"], ["How does research shape his designs?", "研究怎么影响他的设计？"]] }],
    [1.01, { at: 0.785, suggest: [["What did 27 restaurants teach him?", "走访 27 家餐厅学到了什么？"], ["What if Axel’s AI fails halfway?", "Axel 的 AI 执行到一半失败了怎么办？"], ["When does a human take over?", "什么时候交给人来处理？"]] }],
  ];
  const right = [
    [0.155, intro],
    [0.275, school],
    [0.465, { at: 0.3, suggest: [["How does he work with engineers?", "他怎么和工程师配合？"], ["How does he test his designs?", "他怎么测试自己的设计？"], ["Where did he build a design system?", "他在哪个项目做过设计系统？"]] }],
    [0.595, { at: 0.485, suggest: [["What has he built in code?", "他自己写代码做过什么？"], ["How does he use AI in his work?", "他工作中怎么用 AI？"]] }],
    [1.01, { at: 0.605, suggest: [["When can he start?", "他什么时候可以入职？"], ["What kind of team is he looking for?", "他想加入什么样的团队？"]] }],
  ];
  // The Chinese résumé is one column with its own order: same questions, different positions.
  const [chance, deloitte, ipsos, axel] = left.slice(2).map(([, part]) => part);
  const [craft, tools, next] = right.slice(2).map(([, part]) => part);
  const chinese = [
    [0.145, intro],
    [0.212, { ...school, at: 0.15 }],
    [0.363, { ...chance, at: 0.25 }],
    [0.438, { ...deloitte, at: 0.365 }],
    [0.53, { ...ipsos, at: 0.44 }],
    [0.655, { ...axel, at: 0.57 }],
    [0.795, { at: 0.7, suggest: [...tools.suggest, ...craft.suggest.slice(0, 1)] }],
    [1.01, { ...next, at: 0.84 }],
  ];
  const zh = () => document.documentElement.dataset.language === "zh";
  const pick = (x, y) => (zh() ? chinese : x > SIDE ? right : left).find(([end]) => y < end)[1];
  let current = null, wait = 0, hide = 0, move = 0;
  const go = (part) => {
    if (part === current) return;
    current = part;
    clearTimeout(move);
    const arrive = () => {
      guide.style.setProperty("--at", `${part.at * 100}%`);
      guide.askGuide.setTopic(part);
      delete guide.dataset.tuck;
    };
    if (guide.dataset.open === "true" || !guide.style.getPropertyValue("--at")) return arrive();
    guide.dataset.tuck = "true"; // slip behind the paper, come out at the new spot
    move = setTimeout(arrive, 230);
  };
  go(intro);

  // A short pause before following, so crossing the page on the way to the guide doesn't send it away.
  paper.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || !wide.matches) return;
    const r = paper.getBoundingClientRect();
    const part = pick((e.clientX - r.left) / r.width, Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    clearTimeout(hide);
    clearTimeout(wait);
    wait = setTimeout(() => { go(part); guide.dataset.near = "true"; }, 220);
  });
  paper.addEventListener("pointerleave", () => {
    clearTimeout(wait);
    clearTimeout(hide);
    hide = setTimeout(() => { delete guide.dataset.near; }, 1400);
  });

  // Scrolling without the pointer on the paper: keep the guide next to what's in the middle of the window.
  const reading = () => {
    const r = paper.getBoundingClientRect();
    return scrollY < 40 ? intro : pick(0, Math.min(1, Math.max(0, (innerHeight * 0.4 - r.top) / r.height)));
  };
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking || paper.matches(":hover") || guide.matches(":hover") || guide.dataset.open === "true") return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (wide.matches) go(reading());
    });
  }, { passive: true });
  new MutationObserver(() => { if (wide.matches) go(reading()); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-language"] });

  // Opening docks the guide near the top of the window; let it travel there instead of jumping.
  let last = 0;
  const top = () => guide.getBoundingClientRect().top / (document.documentElement.currentCSSZoom || 1);
  guide.addEventListener("click", () => { last = top(); }, true);
  new MutationObserver(() => {
    if (!wide.matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = last || top();
    last = 0;
    guide.animate([{ transform: `translateY(${from - top()}px)` }, { transform: "none" }], { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" });
  }).observe(guide, { attributes: true, attributeFilter: ["data-open"] });
})();
