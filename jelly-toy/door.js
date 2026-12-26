/* About > Off the clock, on the page: a picture of the gate and nothing else. The 3D world is only loaded when the jelly
   is poked, and it stops again when the guide is back. */
const stage = document.querySelector('.jt-stage'), zh = () => document.documentElement.dataset.language === 'zh', T = { poke: ['Poke the jelly', '戳一下果冻'], wait: ['Opening…', '正在打开…'], sorry: ['Could not open. Try again', '没打开，再戳一次'] };
if (stage) {
  const door = document.createElement('button'), hint = document.createElement('span'), toy = new URL('toy.js?v=20251225h', import.meta.url).href; let say = 'poke', busy = false, ahead = false, ears = null;
  door.type = 'button'; door.className = 'jt-door'; hint.className = 'jt-door-hint'; door.append(hint); stage.append(door);
  const words = () => { const t = T[say][zh() ? 1 : 0]; hint.textContent = t; door.setAttribute('aria-label', t); door.dataset.cursorLabel = t; if (door.matches(':hover')) for (const l of document.querySelectorAll('.portfolio-cursor span')) l.textContent = t; };
  const set = k => { say = k; words(); stage.classList.toggle('is-opening', k === 'wait'); }; set('poke'); new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language', 'lang'] });
  // download quietly once somebody shows interest; run nothing yet
  const fetchAhead = () => { if (ahead) return; ahead = true; for (const href of [toy, new URL('parts.glb', import.meta.url).href]) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = href; document.head.append(l); } }; for (const n of ['pointerenter', 'focus', 'touchstart']) door.addEventListener(n, fetchAhead, { passive: true });
  // sound may only begin inside the click itself, so the first soft plop is made here
  const listen = () => { try { ears ||= new (window.AudioContext || window.webkitAudioContext)(); ears.resume(); if (localStorage.getItem('jt-sound') === 'off') return; const t = ears.currentTime + .01, o = ears.createOscillator(), g = ears.createGain(); o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(640, t + .12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(ears.destination); o.start(t); o.stop(t + .2); } catch { /* no sound here; the game still plays */ } };
  door.addEventListener('click', async () => { if (busy) return; busy = true; set('wait'); listen(); try { const m = await import(toy); await m.enter(() => { busy = false; set('poke'); door.focus({ preventScroll: true }); }, ears); set('poke'); } catch (e) { console.warn('jelly', e); busy = false; set('sorry'); } });
}
