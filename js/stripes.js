/* ==========================================================
   Vagues vivantes du Mother Africa Festival (WebGL)
   Les bandes orange du logo sont recalculées en temps réel :
   elles contournent les blocs de texte (comme sur les affiches),
   ondulent, s'écartent sous la souris et battent avec le son.
   Repli automatique en Canvas 2D si WebGL n'est pas disponible.
   ========================================================== */
(function () {
  'use strict';

  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

  const FRAG = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uS;
  uniform vec2 uMouse;
  uniform float uMouseAmt;
  uniform vec4 uB1;
  uniform vec4 uB2;
  uniform float uPulse;
  uniform float uPeriod;
  uniform float uWarp;
  uniform float uSoft;

  float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y);
  }
  float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return v; }
  float sdBox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
  float smin(float a, float b, float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }

  void main(){
    vec2 fc = gl_FragCoord.xy;
    vec2 px = fc / uS;                       /* coordonnées en pixels CSS */
    float d1 = sdBox(px - uB1.xy, uB1.zw, 20.);
    float d2 = uB2.z > 0. ? sdBox(px - uB2.xy, uB2.zw, 20.) : 1e5;
    float d = smin(d1, d2, 90.);

    vec2 q = px / 900.;
    float t = uTime;
    float n1 = fbm(q*1.6 + vec2(t*.035, -t*.025));
    float n2 = fbm(q*3.4 - vec2(t*.04, t*.02) + n1*1.3);
    float far = smoothstep(0., 520., d);
    float warp = (n1*170. + n2*50. - 110.) * (.18 + .82*far) * uWarp;

    vec2 m = px - uMouse;
    float md2 = dot(m,m);
    float bump = uMouseAmt * 85. * exp(-md2 / (2.*150.*150.));

    float dd = d + warp - bump;
    float v = dd / uPeriod - t*.16 - uPulse*.18;
    float f = fract(v);

    float rough = (noise(px*.33)-.5)*.11 + (noise(px*1.6)-.5)*.045;
    float w = .42 + uPulse*.07;
    float e = .035;
    float g = f + rough;
    float line = smoothstep(.5-w*.5-e, .5-w*.5, g) * (1. - smoothstep(.5+w*.5, .5+w*.5+e, g));
    float outside = smoothstep(2., uSoft, d);

    vec3 g1 = vec3(.028,.175,.10);
    vec3 g2 = vec3(.075,.335,.19);
    vec3 bg = mix(g1, g2, smoothstep(.15,.85,n1));
    vec3 org = vec3(.93,.42,.17);
    org *= .86 + .2*noise(px*.8);
    org += vec3(.06,.03,0.) * uPulse;
    vec3 col = mix(bg, org, line*outside);

    vec2 uv = fc / uRes;
    col *= .82 + .18*smoothstep(1.25,.25,length(uv-.5));
    col += (hash(fc + fract(t)*91.) - .5) * .055;
    gl_FragColor = vec4(col, 1.);
  }`;

  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class Stripes {
    /**
     * @param {HTMLCanvasElement} canvas
     * @param {{boxes?: () => Element[], period?: number, warp?: number, speed?: number, pad?: number}} opts
     */
    constructor(canvas, opts = {}) {
      this.c = canvas;
      this.o = Object.assign({ boxes: () => [], period: 46, warp: 1, speed: 1, pad: 26 }, opts);
      this.t = Math.random() * 40;
      this.pulse = 0;
      this.mouse = [-9999, -9999];
      this.mouseAmt = 0;
      this.mouseTarget = 0;
      this.visible = false;
      this.frameN = 0;
      this.b = [[0, 0, 0, 0], [0, 0, 0, 0]];

      const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
      if (!gl || !this._setup(gl)) { this._fallback(); return; }

      this._loop = this._loop.bind(this);
      new ResizeObserver(() => this.resize()).observe(canvas);
      new IntersectionObserver(([en]) => {
        this.visible = en.isIntersecting;
        if (this.visible) { this.last = performance.now(); cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(this._loop); }
      }).observe(canvas);

      window.addEventListener('pointermove', e => {
        const r = this.rect || canvas.getBoundingClientRect();
        this.mouse = [e.clientX - r.left, r.bottom - e.clientY];
        this.mouseTarget = (e.clientY > r.top && e.clientY < r.bottom) ? 1 : 0;
      }, { passive: true });
      document.addEventListener('pointerleave', () => { this.mouseTarget = 0; });
      window.addEventListener('maf:beat', e => { this.pulse = e.detail && e.detail.down ? 1 : .7; });
      window.addEventListener('scroll', () => { this.rect = null; }, { passive: true });
      this.resize();
    }

    _setup(gl) {
      const sh = (type, src) => {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
        return s;
      };
      const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return false;
      const p = gl.createProgram();
      gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
      gl.useProgram(p);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(p, 'a');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this.u = {};
      ['uRes', 'uTime', 'uS', 'uMouse', 'uMouseAmt', 'uB1', 'uB2', 'uPulse', 'uPeriod', 'uWarp', 'uSoft']
        .forEach(n => { this.u[n] = gl.getUniformLocation(p, n); });
      this.gl = gl;
      return true;
    }

    resize() {
      if (!this.gl) return;
      const r = this.c.getBoundingClientRect();
      const petit = innerWidth < 760;
      let s = Math.min(window.devicePixelRatio || 1, petit ? 1 : 1.25);
      if (r.width * r.height * s * s > 2.4e6) s *= .75;
      this.s = s;
      this.c.width = Math.max(1, Math.round(r.width * s));
      this.c.height = Math.max(1, Math.round(r.height * s));
      this.gl.viewport(0, 0, this.c.width, this.c.height);
      this.rect = null;
      this.measure();
      this._draw();
    }

    measure() {
      const r = this.c.getBoundingClientRect();
      this.rect = r;
      const els = this.o.boxes();
      for (let i = 0; i < 2; i++) {
        const el = els[i];
        if (!el) { this.b[i] = [0, 0, 0, 0]; continue; }
        const b = el.getBoundingClientRect();
        const petit = innerWidth < 760;
        const pad = petit ? 6 : this.o.pad;
        this.b[i] = [
          b.left + b.width / 2 - r.left,
          r.bottom - (b.top + b.height / 2),
          b.width / 2 + pad,
          b.height / 2 + pad
        ];
      }
    }

    _draw() {
      const gl = this.gl, u = this.u;
      if (!gl) return;
      const per = innerWidth < 760 ? this.o.period * .72 : this.o.period;
      gl.uniform2f(u.uRes, this.c.width, this.c.height);
      gl.uniform1f(u.uTime, this.t);
      gl.uniform1f(u.uS, this.s);
      gl.uniform2f(u.uMouse, this.mouse[0], this.mouse[1]);
      gl.uniform1f(u.uMouseAmt, this.mouseAmt);
      gl.uniform4fv(u.uB1, this.b[0]);
      gl.uniform4fv(u.uB2, this.b[1]);
      gl.uniform1f(u.uPulse, this.pulse);
      gl.uniform1f(u.uPeriod, per);
      gl.uniform1f(u.uWarp, this.o.warp);
      gl.uniform1f(u.uSoft, innerWidth < 760 ? 12 : 34);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    _loop(now) {
      const dt = Math.min(.05, (now - (this.last || now)) / 1000);
      this.last = now;
      if (!reduit) this.t += dt * this.o.speed;
      this.pulse *= .9;
      this.mouseAmt += (this.mouseTarget - this.mouseAmt) * .05;
      if (++this.frameN % 12 === 0 || !this.rect) this.measure();
      this._draw();
      if (this.visible && !reduit) this.raf = requestAnimationFrame(this._loop);
    }

    /* Repli Canvas 2D : vagues horizontales simples */
    _fallback() {
      const c = this.c, ctx = c.getContext('2d');
      if (!ctx) return;
      const draw = () => {
        const w = c.clientWidth, h = c.clientHeight;
        c.width = w; c.height = h;
        ctx.fillStyle = '#0b3d24'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#ec6a2c'; ctx.lineWidth = 14; ctx.lineCap = 'round';
        for (let y = -40; y < h + 40; y += 40) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 10) ctx.lineTo(x, y + Math.sin(x * .006 + y * .02) * 22);
          ctx.stroke();
        }
      };
      draw();
      new ResizeObserver(draw).observe(c);
    }
  }

  window.MAFStripes = Stripes;
})();
