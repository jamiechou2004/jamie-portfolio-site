/* The guide says some of its lines out loud (Dec 2026), in Jamie's own voice.
   Off until the visitor turns it on with the round button beside the language ball; the choice is remembered for every page.
   Each line is heard once per page and never over another one. It is a bonus: everything a visitor needs is on screen as well.

   guideVoice.say(name)   speak a line (does nothing while the voice is off)
   guideVoice.on          is the voice on?
   guideVoice.context()   the page's AudioContext, null until a click has allowed sound
   document "guidevoice"  fired when the visitor turns the voice on or off

   All lines are in one file, assets/guide/voice/lines.mp3; LINES says where each one starts and how long it is, in seconds.
   The button only appears on pages that load this file. Styles: guide-voice.css. */
(() => {
  'use strict';
  const LINES = {
    hi: [.1, 1.84],          // Hi! Where should we start?
    tickle: [2.29, 2.471],   // Hehe, that tickles!
    space: [5.111, 2.278],   // Um… a little space?
    okay: [7.738, 2.175],    // Okay, okay.
    psst: [10.263, 1.727],   // Psst. Let me out!
    free: [12.341, 1.826],   // Whoa! I’m free!
    next: [14.517, 1.303],   // I’d open this next.
    building: [16.171, 2.106], // Not yet. Still building!
  };
  const FILE = new URL('assets/guide/voice/lines.mp3?v=1', document.currentScript.src).href, KEY = 'guide-voice';
  const zh = () => document.documentElement.dataset.language === 'zh', L = pair => pair[zh() ? 1 : 0];
  let on = false, ctx = null, file = null, now = null, ball = null, nudged = false;
  try { on = localStorage.getItem(KEY) === 'on'; } catch { /* private window: off */ }
  const said = new Set();

  const load = () => file ||= fetch(FILE).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => ctx.decodeAudioData(b)).catch(e => { file = null; throw e; });
  // Browsers only allow sound after a click or a key press, so the audio wakes up on the first one.
  const unlock = () => {
    if (!on) return;
    try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    load().catch(() => {});
  };
  const hush = () => {
    if (!now) return;
    const { source, gain } = now, t = ctx.currentTime; now = null;
    gain.gain.setTargetAtTime(0, t, .02); source.stop(t + .12);
  };
  // The TV on /about has a sound of its own; the guide does not talk over it.
  const tvTalking = () => {
    const ear = document.querySelector('.tv-ear:not(.is-off)'), r = ear && ear.closest('.ab-tv')?.getBoundingClientRect();
    return !!r && r.bottom > 0 && r.top < innerHeight;
  };

  // The Christmas guide on the homepage couch says its own hello (home-xmas.js): one voice at a time.
  const couchTalking = () => !!document.querySelector('.hx.is-speaking');

  // over: this line answers a click, so it may cut off the one being said. Lines that answer a hover wait their turn.
  async function say(name, { over = false, again = false } = {} /* again: may be heard more than once */) {
    if (!on) { nudge(); return; }
    if (!LINES[name] || (said.has(name) && !again) || document.hidden || tvTalking() || couchTalking() || (now && !over)) return;
    if (over) unlock();
    if (!ctx) return;
    const asked = performance.now();
    let buffer;
    try { buffer = await load(); if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 300))]); } catch { return; }
    // Too late is worse than silent: by then the guide is doing something else.
    if (!on || ctx.state !== 'running' || performance.now() - asked > 1200 || (now && !over)) return;
    hush(); if (!again) said.add(name);
    const source = ctx.createBufferSource(), gain = ctx.createGain(), [from, length] = LINES[name];
    source.buffer = buffer; source.connect(gain).connect(ctx.destination);
    source.start(0, from, length);
    const mine = now = { source, gain, name };
    ball?.classList.add('is-talking');
    source.onended = () => { if (now === mine) now = null; if (!now) ball?.classList.remove('is-talking'); };
  }

  /* ---------- the button ---------- */
  const words = () => {
    if (!ball) return;
    ball.setAttribute('aria-pressed', String(on));
    ball.setAttribute('aria-label', L(['Guide’s voice', '小向导的声音']));
    ball.querySelector('.gv-tip').textContent = L(on ? ['Mute the guide', '让小向导安静'] : ['Hear the guide', '听小向导说话']);
  };
  // The first time the guide would have spoken, the button moves once, so people can find it.
  function nudge() { if (nudged || !ball) return; nudged = true; ball.classList.add('is-nudge'); }
  function build() {
    const bar = document.querySelector('.language-switch');
    if (!bar) return;
    ball = document.createElement('button');
    ball.type = 'button'; ball.className = 'language-ball gv-ball';
    // Phosphor SpeakerHigh / SpeakerSlash, drawn as lines to match the globe beside it
    ball.innerHTML = '<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M80 168H32a8 8 0 0 1-8-8V96a8 8 0 0 1 8-8h48l72-56v192Z"/><g class="gv-waves"><path d="M192 106.85a32 32 0 0 1 0 42.3"/><path d="M221.67 80a72 72 0 0 1 0 96"/></g><path class="gv-off" d="m240 104-48 48m48 0-48-48"/></svg><span class="language-tip gv-tip" aria-hidden="true"></span>';
    bar.prepend(ball);
    ball.addEventListener('click', () => {
      on = !on;
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* lasts for this page only */ }
      ball.classList.remove('is-nudge');
      words();
      if (on) { said.clear(); say('tickle', { over: true, again: true }); } else { if (ctx) hush(); document.querySelector('.hx.is-speaking')?.click(); } // a tap on the couch stops its hello
      document.dispatchEvent(new CustomEvent('guidevoice', { detail: { on } }));
    });
    words();
    new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  }

  /* ---------- lines that belong to something on the page ----------
     The home capsule and More work call guideVoice.say() themselves, in hero-flow.js and more-work.js. */
  function listen() {
    // Projects that are still being built: a tap gets an answer.
    document.addEventListener('click', e => { if (e.target.closest('.hp-cover[aria-disabled="true"]')) say('building', { over: true, again: true }); });
    // The jelly gate on /about: he whispers from inside when you come close, and cheers when he bursts out.
    const stage = document.querySelector('.jt-stage');
    if (!stage) return;
    let wait = 0;
    stage.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch' && !stage.classList.contains('is-live')) wait = setTimeout(() => say('psst'), 250); });
    stage.addEventListener('pointerleave', () => clearTimeout(wait));
    new MutationObserver(() => { if (stage.dataset.mode === 'burst') { clearTimeout(wait); say('free', { over: true }); } }).observe(stage, { attributes: true, attributeFilter: ['data-mode'] });
  }

  addEventListener('pointerdown', unlock, { capture: true, passive: true });
  addEventListener('click', e => { if (ctx && e.target.closest('.hx')) hush(); }, { capture: true });
  addEventListener('keydown', unlock, { capture: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden && ctx) hush(); });
  // Another tab changed it.
  addEventListener('storage', e => { if (e.key !== KEY) return; on = e.newValue === 'on'; if (!on && ctx) hush(); words(); });
  window.guideVoice = { say, get on() { return on; }, context: () => ctx };

  const start = () => { build(); listen(); };
  // After i18n.js has made the language ball, which it does on DOMContentLoaded (this file is deferred, so that is still to come).
  if (document.readyState === 'complete') start(); else document.addEventListener('DOMContentLoaded', start);
})();
