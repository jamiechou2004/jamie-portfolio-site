/* Reflection copy for the Skin Care project (overrides the internship-wide set) + persona dots. */
window.CHANCE_REFLECTION = [
  { k: 'Signal', t: 'Start from what people already use.', b: 'We picked Skin Care because it was the most-used feature, not because it was fun to design. Making it a daily habit was the shortest path to more daily users, and that gave every later decision a clear test.' },
  { k: 'Loop', t: 'An answer ends a visit. A next step starts one.', b: 'The old result was the last screen. Turning it into Today\u2019s Care and a Skin Diary gave people a reason to open the app again tomorrow. In our team test, most people could finally say what to do next.' },
  { k: 'Reins', t: 'Shape the AI answer before styling it.', b: 'Raw answers were long and unordered. Fixing the order first, care priority, then why, then the next action, did more for clarity than any visual polish.' },
  { k: 'Next', t: 'Watch day seven, not day one.', b: 'So far the proof is an internal test. Next I\u2019d watch check-in completion across the first week, and whether people who open their Skin Diary come back more often.' },
];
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
    const lines = ty.dataset.lines.split('|'); let li = 0, ci = 0, dir = 1;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ty.textContent = lines[0]; }
    else (function step() {
      const l = lines[li]; ci += dir; ty.textContent = l.slice(0, ci);
      if (dir > 0 && ci >= l.length) { dir = -1; return setTimeout(step, 1800); }
      if (dir < 0 && ci <= 0) { dir = 1; li = (li + 1) % lines.length; return setTimeout(step, 400); }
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
