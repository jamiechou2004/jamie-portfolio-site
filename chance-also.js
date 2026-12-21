/* Reflection copy for the Skin Care project (overrides the internship-wide set) + persona dots. */
window.CHANCE_REFLECTION = [
  { k: 'Signal', t: 'Start from what people already use.', b: 'We picked Skin Care because it was the most-used feature, not because it was fun to design. Making it a daily habit was the shortest path to more daily users, and that gave every later decision a clear test.' },
  { k: 'Loop', t: 'An answer ends a visit. A next step starts one.', b: 'The old result was the last screen. Turning it into Today\u2019s Care and a Skin Diary gave people a reason to open the app again tomorrow. In our team test, most people could finally say what to do next.' },
  { k: 'Reins', t: 'Shape the AI answer before styling it.', b: 'Raw answers were long and unordered. Fixing the order first, care priority, then why, then the next action, did more for clarity than any visual polish.' },
  { k: 'Next', t: 'Watch day seven, not day one.', b: 'So far the proof is an internal test. Next I\u2019d watch check-in completion across the first week, and whether people who open their Skin Diary come back more often.' },
];
document.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.ca-dots'); if (!box) return;
  const pick = n => (n % 7 === 3 ? 'a' : n % 5 === 0 ? 'k' : n % 3 === 1 ? 'm' : '');
  box.innerHTML = Array.from({ length: 50 }, (_, n) => `<i class="${pick(n)}"></i>`).join('');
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
