/* ==========================================================
   Groove afro-house généré en direct (Web Audio API)
   Aucune piste audio : grosse caisse, congas, shaker, cloche,
   basse, nappes et kalimba sont synthétisés dans le navigateur.
   Chaque temps envoie l'événement "maf:beat" aux visuels.
   ========================================================== */
(function () {
  'use strict';

  const N = { A1: 55, F1: 43.65, C2: 65.41, G1: 49, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880 };
  const ACCORDS = [
    { basse: N.A1, notes: [220, 261.63, 329.63] },   // la mineur
    { basse: N.F1, notes: [174.61, 220, 261.63] },   // fa majeur
    { basse: N.C2, notes: [196, 261.63, 329.63] },   // do majeur
    { basse: N.G1, notes: [196, 246.94, 293.66] }    // sol majeur
  ];
  const KALIMBA = [
    { 0: N.E5, 3: N.G5, 6: N.A5, 8: N.E5, 10: N.D5, 13: N.C5 },
    { 0: N.E5, 3: N.D5, 6: N.C5, 8: N.A4, 11: N.C5, 14: N.D5 }
  ];
  const CONGAS = { 2: 330, 3: 330, 6: 220, 10: 330, 11: 220, 14: 294 };
  const CLOCHE = [0, 3, 6, 10, 12];
  const BASSE = { 2: 1, 7: 1, 10: 1.5, 14: 2 };

  class Groove {
    constructor() {
      this.ctx = null;
      this.playing = false;
      this.bpm = 118;
      this.step = 0;
      this.bar = 0;
      this.timer = null;
      this.stopTimer = null;
    }

    _init() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = this.ctx = new AC();

      this.master = ctx.createGain();
      this.master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .18;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      // écho doux pour la kalimba et la cloche
      this.fx = ctx.createGain();
      const delay = ctx.createDelay(1);
      delay.delayTime.value = (60 / this.bpm) * .75;
      const fb = ctx.createGain(); fb.gain.value = .3;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      const wet = ctx.createGain(); wet.gain.value = .25;
      this.fx.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(this.master);

      const len = ctx.sampleRate;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.bruit = buf;
      return true;
    }

    get enMarche() { return this.playing; }

    start() {
      if (!this.ctx && !this._init()) return false;
      clearTimeout(this.stopTimer);
      this.ctx.resume();
      const now = this.ctx.currentTime;
      const g = this.master.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(.75, now + 1.4);
      if (!this.playing) {
        this.playing = true;
        this.step = 0; this.bar = 0;
        this.next = now + .06;
        clearInterval(this.timer);
        this.timer = setInterval(() => this._tick(), 25);
      }
      return true;
    }

    stop() {
      if (!this.ctx || !this.playing) return;
      this.playing = false;
      const now = this.ctx.currentTime;
      const g = this.master.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(0, now + .45);
      this.stopTimer = setTimeout(() => { clearInterval(this.timer); this.ctx.suspend(); }, 520);
    }

    _tick() {
      const pas = 60 / this.bpm / 4;
      while (this.next < this.ctx.currentTime + .12) {
        const swing = this.step % 2 ? pas * .12 : 0;
        this._jouer(this.step, this.bar, this.next + swing, pas);
        this.next += pas;
        if (++this.step === 16) { this.step = 0; this.bar++; }
      }
    }

    _jouer(s, bar, t, pas) {
      const acc = ACCORDS[bar % 4];
      const intro = bar < 1;

      if (s % 4 === 0) { this._kick(t); this._beat(t, s === 0); }
      if (!intro && (s === 4 || s === 12)) this._clap(t);
      this._shaker(t, s % 4 === 2 ? .16 : (s % 2 ? .06 : .1));
      if (CONGAS[s]) this._conga(t, CONGAS[s]);
      if (CLOCHE.includes(s)) this._cloche(t);
      if (!intro && BASSE[s]) this._basse(t, acc.basse * BASSE[s], pas * 1.7);
      if (s === 0) this._nappe(t, acc.notes, pas * 16);
      if (bar >= 2) {
        const k = KALIMBA[Math.floor(bar / 2) % 2][s];
        if (k) this._kalimba(t, k);
      }
    }

    _beat(t, down) {
      const ms = Math.max(0, (t - this.ctx.currentTime) * 1000);
      setTimeout(() => window.dispatchEvent(new CustomEvent('maf:beat', { detail: { down } })), ms);
    }

    _env(gain, t, pic, attaque, chute) {
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(pic, t + attaque);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + attaque + chute);
    }

    _kick(t) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(150, t);
      o.frequency.exponentialRampToValueAtTime(44, t + .12);
      this._env(g, t, 1, .003, .42);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + .5);
    }

    _bruit(t, type, freq, q, pic, chute, dest = this.master) {
      const c = this.ctx, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = this.bruit;
      f.type = type; f.frequency.value = freq; f.Q.value = q;
      this._env(g, t, pic, .002, chute);
      src.connect(f); f.connect(g); g.connect(dest);
      src.start(t, Math.random() * .6, chute + .05);
    }

    _clap(t) {
      for (let k = 0; k < 3; k++) this._bruit(t + k * .011, 'bandpass', 1400, .8, .35, .03);
      this._bruit(t + .033, 'bandpass', 1300, .7, .28, .16);
    }

    _shaker(t, v) { this._bruit(t, 'highpass', 6800, .6, v, .045); }

    _conga(t, f) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f * 1.3, t);
      o.frequency.exponentialRampToValueAtTime(f, t + .025);
      this._env(g, t, .42, .002, .2);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + .25);
    }

    _cloche(t) {
      const c = this.ctx;
      [1046.5, 1568].forEach((f, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f;
        this._env(g, t, i ? .025 : .05, .002, .16);
        o.connect(g); g.connect(this.master); g.connect(this.fx);
        o.start(t); o.stop(t + .2);
      });
    }

    _basse(t, f, duree) {
      const c = this.ctx, o = c.createOscillator(), o2 = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.value = f;
      o2.type = 'sine'; o2.frequency.value = f;
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(600, t); lp.frequency.exponentialRampToValueAtTime(160, t + duree); lp.Q.value = 4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(.28, t + .01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(this.master);
      o.start(t); o2.start(t); o.stop(t + duree + .05); o2.stop(t + duree + .05);
    }

    _nappe(t, notes, duree) {
      const c = this.ctx, lp = c.createBiquadFilter(), g = c.createGain();
      lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(.032, t + .7);
      g.gain.setValueAtTime(.032, t + duree - .3);
      g.gain.linearRampToValueAtTime(0.0001, t + duree + .6);
      lp.connect(g); g.connect(this.master);
      notes.forEach(f => [-7, 7].forEach(cents => {
        const o = c.createOscillator();
        o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cents;
        o.connect(lp); o.start(t); o.stop(t + duree + .7);
      }));
    }

    _kalimba(t, f) {
      const c = this.ctx;
      [[1, .16, .7], [4.02, .035, .07], [2, .03, .25]].forEach(([r, v, chute]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f * r;
        this._env(g, t, v, .003, chute);
        o.connect(g); g.connect(this.master); g.connect(this.fx);
        o.start(t); o.stop(t + chute + .05);
      });
    }
  }

  const groove = new Groove();
  document.addEventListener('visibilitychange', () => {
    if (!groove.ctx) return;
    if (document.hidden) groove.ctx.suspend();
    else if (groove.playing) groove.ctx.resume();
  });
  window.MAFSon = groove;
})();
