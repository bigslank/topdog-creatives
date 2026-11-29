/* All sound is synthesized in the browser with Web Audio. There are no recordings, no licensed
 * music and no voice clips; the "woo" and the laugh are formant-filtered synth tones.
 * Nothing plays until the player has interacted (Audio.unlock is called from a click handler). */
window.S65 = window.S65 || {};

(function () {
  let ctx = null, master = null, noiseBuf = null;
  const enabled = () => S65.Store.state.settings.sound;

  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = S65.Store.state.settings.volume;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < data.length; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; data[i] = w * 0.5 + b * 2; }
  }

  function ready() { return ctx && enabled(); }
  const t0 = () => ctx.currentTime + 0.01;

  function env(g, start, a, peak, d, end = 0.0001) {
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + a);
    g.gain.exponentialRampToValueAtTime(end, start + a + d);
  }

  function tone(freq, start, dur, type = 'sine', peak = 0.3, dest = master) {
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, start);
    env(g, start, 0.005, peak, dur);
    o.connect(g); g.connect(dest); o.start(start); o.stop(start + dur + 0.05);
    return o;
  }

  function noise(start, dur, { type = 'bandpass', freq = 1000, q = 1, peak = 0.3, attack = 0.01 } = {}) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); env(g, start, attack, peak, dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(start); src.stop(start + attack + dur + 0.05);
    return { src, f, g };
  }

  const SFX = {
    bell(times = 3) { // boxing/wrestling ring bell
      const s = t0();
      for (let k = 0; k < times; k++) {
        const t = s + k * 0.32;
        [1, 1.51, 2.07, 2.88, 3.76].forEach((r, i) => tone(720 * r, t, 1.4 - i * 0.2, 'sine', 0.22 / (i + 1)));
        noise(t, 0.04, { type: 'highpass', freq: 3000, peak: 0.15 });
      }
    },
    cash() { // cash register: drawer rattle + "ka-ching"
      const s = t0();
      noise(s, 0.08, { type: 'bandpass', freq: 2500, q: 2, peak: 0.25 });
      noise(s + 0.07, 0.12, { type: 'bandpass', freq: 1200, q: 3, peak: 0.12 });
      [2093, 2637, 3136].forEach((f, i) => tone(f, s + 0.14 + i * 0.015, 0.7, 'triangle', 0.12));
      tone(4186, s + 0.15, 0.5, 'sine', 0.06);
    },
    coin() { const s = t0(); tone(1568, s, 0.08, 'square', 0.08); tone(2093, s + 0.07, 0.25, 'square', 0.08); },
    correct() { const s = t0(); tone(660, s, 0.12, 'square', 0.1); tone(990, s + 0.09, 0.22, 'square', 0.1); },
    wrong() { const s = t0(); const o = tone(160, s, 0.45, 'sawtooth', 0.14); o.frequency.linearRampToValueAtTime(90, s + 0.45); },
    tick() { tone(1800, t0(), 0.03, 'square', 0.05); },
    thud() { const s = t0(); const o = tone(120, s, 0.3, 'sine', 0.5); o.frequency.exponentialRampToValueAtTime(40, s + 0.3); noise(s, 0.12, { type: 'lowpass', freq: 400, peak: 0.4 }); },
    crowd(dur = 2.5) { // swelling arena crowd
      const s = t0();
      const n = noise(s, dur, { type: 'bandpass', freq: 900, q: 0.6, peak: 0.35, attack: 0.5 });
      n.f.frequency.linearRampToValueAtTime(1400, s + dur);
      for (let i = 0; i < 4; i++) { // whistles
        const t = s + 0.3 + Math.random() * dur * 0.7;
        const o = tone(2200 + Math.random() * 800, t, 0.35, 'sine', 0.04);
        o.frequency.linearRampToValueAtTime(3000 + Math.random() * 600, t + 0.3);
      }
    },
    woo() { // synthesized "WOOO!" — sawtooth through a vowel formant, rising glide with vibrato
      const s = t0(); const d = 1.3;
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(260, s); o.frequency.exponentialRampToValueAtTime(620, s + 0.25); o.frequency.setValueAtTime(620, s + d * 0.7); o.frequency.exponentialRampToValueAtTime(480, s + d);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 7; const lg = ctx.createGain(); lg.gain.value = 18; lfo.connect(lg); lg.connect(o.frequency);
      const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 400; f1.Q.value = 5; // "oo" formant
      const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 900; f2.Q.value = 6;
      const g = ctx.createGain(); env(g, s, 0.06, 0.6, d);
      o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(master);
      o.start(s); lfo.start(s); o.stop(s + d + 0.1); lfo.stop(s + d + 0.1);
      SFX.crowd(1.6);
    },
    laugh() { // original villain laugh: "heh heh heh HAH-HAH" from formant-filtered pulses
      const s = t0();
      const pulses = [[0, 0.11, 150], [0.2, 0.11, 145], [0.4, 0.11, 140], [0.62, 0.2, 170], [0.92, 0.32, 130]];
      for (const [off, dur, f0] of pulses) {
        const t = s + off;
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * 0.8, t + dur);
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 750; f.Q.value = 4;
        const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 1200; f2.Q.value = 5;
        const g = ctx.createGain(); env(g, t, 0.01, 0.7, dur);
        o.connect(f); o.connect(f2); f.connect(g); f2.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
        noise(t, 0.04, { type: 'highpass', freq: 2500, peak: 0.08 }); // breathy "h"
      }
    },
    boss() { // dramatic entrance: low gong, drone and timpani
      const s = t0();
      [55, 82.4, 110].forEach((f, i) => tone(f, s, 4 - i * 0.6, 'sine', 0.3 / (i + 1)));
      [138, 207, 311, 415].forEach((f, i) => tone(f, s, 3 - i * 0.5, 'triangle', 0.06));
      noise(s, 2.5, { type: 'lowpass', freq: 300, peak: 0.25, attack: 0.02 });
      [1.6, 2.1, 2.6].forEach((o) => { const x = tone(90, s + o, 0.5, 'sine', 0.4); x.frequency.exponentialRampToValueAtTime(50, s + o + 0.5); });
    },
    fanfare() { // original victory fanfare (simple triad figure)
      const s = t0();
      const n = [[523, 0, 0.15], [659, 0.15, 0.15], [784, 0.3, 0.15], [1047, 0.45, 0.45], [784, 0.95, 0.15], [1047, 1.1, 0.7]];
      n.forEach(([f, o, d]) => { tone(f, s + o, d, 'square', 0.08); tone(f / 2, s + o, d, 'triangle', 0.1); });
      [262, 330, 392].forEach((f) => tone(f, s + 1.1, 0.9, 'sawtooth', 0.04));
    },
    elimination() { SFX.thud(); setTimeout(() => ready() && SFX.crowd(0.8), 120); },
  };

  function play(name, ...args) {
    if (!ready() || !SFX[name]) return;
    try { SFX[name](...args); } catch (e) { /* ignore audio errors */ }
  }

  function setVolume(v) { if (master) master.gain.value = v; }

  S65.Audio = { unlock, play, setVolume, names: Object.keys(SFX) };
})();
