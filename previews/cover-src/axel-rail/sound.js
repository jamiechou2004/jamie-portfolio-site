// Paper and rail, made on the spot. Silent unless the visitor has turned the site's speaker on.
let ac, noise; const on = () => { try { return localStorage.getItem(window.__clSoundKey || 'guide-voice') === 'on'; } catch { return false; } };
const hit = (f, q, v, d, rate = 1) => { if (!ac || !on()) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noise; s.playbackRate.value = rate; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(b).connect(g).connect(ac.destination); s.start(t, Math.random() * 0.5, d + 0.02); };
export const sound = {
  arm() { if (!on()) return; if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } ac.resume(); },
  paper(v) { hit(3800, 0.7, 0.05 * v, 0.16); hit(6200, 1.2, 0.04 * v, 0.09, 1.3); },
  tick() { hit(2600, 9, 0.12, 0.035); },
  snap() { hit(1900, 7, 0.22, 0.05); hit(5200, 0.8, 0.09, 0.2); },
};
