/* The pointer is a drop of jelly. It stretches when it moves, splashes when it lands, and turns into what the moment needs. */
const el = (c, h = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; return e; };
export class Cursor {
  constructor(room, still) {
    this.room = room; this.still = still; this.root = el('jt-cur', '<i class="jt-cur-t"></i><i class="jt-cur-t"></i><i class="jt-cur-t"></i><div class="jt-cur-m"><i class="jt-cur-b"></i><i class="jt-cur-e"><i></i></i><i class="jt-cur-w"></i><svg class="jt-cur-r" viewBox="-50 -50 100 100"><circle r="40"/><circle class="is-cool" r="40" pathLength="100"/><path d="M0-49v13M0 49v-13M-49 0h13M49 0h-13"/></svg><i class="jt-cur-a"></i></div>'); this.root.setAttribute('aria-hidden', 'true'); room.append(this.root);
    this.m = this.root.querySelector('.jt-cur-m'); this.b = this.root.querySelector('.jt-cur-b'); this.cool = this.root.querySelector('.is-cool'); this.eye = this.root.querySelector('.jt-cur-e i'); this.tr = [...this.root.querySelectorAll('.jt-cur-t')].map(e => ({ e, x: 0, y: 0 }));
    this.x = this.y = 0; this.lx = this.ly = 0; this.sx = this.sy = 0; this.vx = this.vy = 0; this.sq = 0; this.sv = 0; this.k = ''; this.on = false;
  }
  at(e) { const r = this.room.getBoundingClientRect(), k = this.room.clientWidth / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
  show(on) { if (on === this.on) return; this.on = on; this.root.classList.toggle('is-on', on); document.documentElement.classList.toggle('jt-cur-on', on); }
  move(e) { this.mouse = e.pointerType === 'mouse'; if (!this.mouse) return this.show(false); [this.x, this.y] = this.at(e); if (this.page) return this.show(false); if (!this.on) { this.lx = this.x; this.ly = this.y; for (const t of this.tr) { t.x = this.x; t.y = this.y; } } this.show(true); const o = e.target.closest?.('button'); this.over = o && !o.classList.contains('jt-hit') && !o.classList.contains('jt-pick') ? 'btn' : ''; this.put(); }
  leave() { this.mouse = false; this.show(false); }
  put() { this.m.style.transform = `translate3d(${this.x}px,${this.y}px,0)`; }
  press(e) {
    if (e.pointerType !== 'mouse' || this.page) return; this.sv = -9; if (this.still.matches) return;
    for (let i = 0; i < 7; i++) { const d = el('jt-cur-s'), a = i / 7 * 6.283 + Math.random() * .7, r = 26 + Math.random() * 34, s = 5 + Math.random() * 9; d.style.cssText = `left:${this.x}px;top:${this.y}px;width:${s}px;height:${s}px`; this.root.append(d); d.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px)) scale(.9)`, offset: .55 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r + 26}px)) scale(0)` }], { duration: 460 + Math.random() * 160, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => d.remove(); }
  }
  /* what the game is doing decides what the drop becomes */
  set(mode, s) {
    // on the page the site's own black pointer speaks; the drop of jelly belongs to the world inside
    const page = mode === 'in'; if (page !== this.page) { this.page = page; if (page) this.show(false); else if (this.mouse) { this.lx = this.x; this.ly = this.y; for (const t of this.tr) { t.x = this.x; t.y = this.y; } this.put(); this.show(true); } } if (page) return;
    let k = 'drop'; if (this.over) k = 'btn'; else if (mode === 'hub') k = s.hot === 0 ? 'bread' : s.hot === 1 ? 'eye' : 'drop'; else if (mode === 'game') k = 'move'; else if (mode === 'tale' && (s.tale.act === 'fight' || s.tale.act === 'feed')) k = 'aim';
    if (k !== this.k) { this.k = k; this.root.dataset.k = k; this.sv += 7; }
    if (k === 'aim') { const lock = s.tale.openT > .12 && s.tale.openT < 1.25 && s.tale.act !== 'close', c = Math.max(0, Math.min(1, 1 - (s.tale.cool || 0) / .34)); if (lock !== this.lock) { this.lock = lock; this.root.classList.toggle('is-lock', lock); if (lock) this.sv += 8; } this.cool.style.strokeDashoffset = 100 - c * 100; }
  }
  tick(dt) {
    if (!this.on) return; const vx = (this.x - this.lx) / dt, vy = (this.y - this.ly) / dt, k = 1 - Math.exp(-dt * 16); this.lx = this.x; this.ly = this.y; this.vx += (vx - this.vx) * k; this.vy += (vy - this.vy) * k; this.sv += (-this.sq * 320 - this.sv * 15) * dt; this.sq += this.sv * dt;
    const v = Math.hypot(this.vx, this.vy), calm = this.still.matches, st = calm ? 0 : Math.min(this.k === 'drop' ? .75 : .10, v / (this.k === 'drop' ? 1900 : 9000)), a = Math.atan2(this.vy, this.vx), q = calm ? 0 : Math.max(-.35, Math.min(.35, this.sq));
    this.m.style.setProperty('--s', 1 + q); this.b.style.transform = `translate(-50%,-50%) rotate(${this.k === 'drop' ? a : 0}rad) scale(${(1 + st) * (1 + q)},${(1 - st * .42) * (1 - q * .6)})`; if (this.k === 'eye') this.eye.style.transform = `translate(${Math.max(-1, Math.min(1, this.vx / 500)) * 7}px,${Math.max(-1, Math.min(1, this.vy / 500)) * 5}px)`;
    let X = this.x, Y = this.y; this.tr.forEach((t, i) => { const g = 1 - Math.exp(-dt * (26 - i * 6)); t.x += (X - t.x) * g; t.y += (Y - t.y) * g; X = t.x; Y = t.y; t.e.style.transform = `translate3d(${t.x}px,${t.y}px,0) translate(-50%,-50%) scale(${calm ? 0 : 1})`; });
  }
}
