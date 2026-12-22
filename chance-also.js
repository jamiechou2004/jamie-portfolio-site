/* Also at Chance: persona lanes, typed prompt, row arrows. (Reflection uses the internship set in chance-preview-v2.js.) */
document.addEventListener('DOMContentLoaded', () => {
  // persona accounts drifting by (illustrative handles, 50 in total)
  const names = ['glowwithlena','mira.skin','dewydays','noah.routine','skinbysol','ivy.morning','calm.cleanse','spf.everyday','tess.glow','juno.care','barefaced.kai','rin.rituals','oat.and.honey','lumi.notes','sage.skin','aria.daily','kiki.dew','milo.mask','nora.serum','pia.selfcare'];
  const bios = ['oily · T-zone','dry winters','acne journey','minimal routine','SPF nerd','sensitive skin','night owl','10-step fan'];
  const tones = [['#f6c9a6','#e7925f'],['#d6c6f0','#9a7fd1'],['#c8e0bd','#4f8a69'],['#f1e3c5','#c9a46b'],['#cbdcf2','#6f93c9'],['#2b2b2b','#111']];
  const chip = n => { const t = tones[n % tones.length]; return `<div class="ca-p"><i style="background:radial-gradient(circle at 50% 38%,rgba(255,255,255,.55) 0 7px,transparent 8px),linear-gradient(135deg,${t[0]},${t[1]})"></i><span>@${names[n % names.length]}<small>${bios[(n * 3) % bios.length]}</small></span></div>`; };
  document.querySelectorAll('.ca-lane').forEach((lane, k) => {
    const set = Array.from({ length: 6 }, (_, n) => chip(n * 3 + k * 7)).join('');
    lane.innerHTML = set + set; // doubled so the loop is seamless
  });
  // typed prompt in the agents card
  const ty = document.querySelector('.ca-type');
  if (ty) {
    const linesFor = () => (document.documentElement.lang === 'zh-CN' ? ty.dataset.linesZh || ty.dataset.lines : ty.dataset.lines).split('|');
    let lines = linesFor(), li = 0, ci = 0, dir = 1;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ty.textContent = lines[0]; }
    else (function step() {
      const l = lines[li % lines.length]; ci += dir; ty.textContent = l.slice(0, ci);
      if (dir > 0 && ci >= l.length) { dir = -1; return setTimeout(step, 1800); }
      if (dir < 0 && ci <= 0) { dir = 1; lines = linesFor(); li = (li + 1) % lines.length; return setTimeout(step, 400); }
      setTimeout(step, dir > 0 ? 55 : 22);
    })();
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const row = document.querySelector('.ca-row'); if (!row) return;
  const [prev, next] = document.querySelectorAll('.ca-arrow');
  const step = () => { const c = row.querySelector('.ca-card'); return c ? c.getBoundingClientRect().width + 20 : 340; };
  const sync = () => {
    prev.disabled = row.scrollLeft < 4;
    next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 4;
  };
  prev.addEventListener('click', () => row.scrollBy({ left: -step() }));
  next.addEventListener('click', () => row.scrollBy({ left: step() }));
  row.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync); sync();
});
