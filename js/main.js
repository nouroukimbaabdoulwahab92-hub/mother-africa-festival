/* ==========================================================
   Mother Africa Festival 2026 · interactions
   Le contenu modifiable (artistes, pass, salons, FAQ) est
   regroupé dans les tableaux juste en dessous.
   ========================================================== */
'use strict';

const FESTIVAL_DEBUT = new Date('2026-12-27T12:00:00Z'); // dimanche 27 déc. 12h, Abidjan = UTC+0
// Page billets officielle du festival sur Tikerama (section des pass)
const BILLETTERIE_URL = 'https://tikerama.com/fr/evenements/mother-africa-festival-2026#ticket-section';

/* ---------- Données ---------- */
// tier : 1 = plus gros nom sur l'affiche ... 4 = plus petit
const ARTISTES = [
  { id: 'davido', nom: 'Davido', img: 'davido.jpg', tier: 1, star: true, txt: 'From Lagos to Abidjan. L\'OBO pose ses valises au Mother Africa Festival pour fêter la 5e édition avec Abidjan.' },
  { id: 'quavo', nom: 'Quavo', img: 'quavo.jpg', tier: 1, star: true, txt: '« Bad and Boujee », « Walk It Talk It », « Stir Fry »... La légende des Migos débarque à Abidjan.' },
  { id: 'niska', nom: 'Niska', img: 'niska.jpg', tier: 2, star: true, txt: 'Charo est dans la place. « Réseaux », « Salé », « Adriano »... Mr Sal arrive à Abidjan.' },
  { id: 'theodora', nom: 'Theodora', img: 'theodora.jpg', tier: 2, star: true, txt: 'Miss Kitoko à Abidjan. 4 Victoires de la Musique en 2026, dont l\'Album de l\'année avec MEGA BBL.' },
  { id: 'victony', nom: 'Victony', img: 'victony.jpg', tier: 2, txt: 'Victony débarque au Mother Africa Festival.' },
  { id: 'emmaa', nom: 'Emma\'a', img: 'emmaa.jpg', tier: 3, txt: 'La reine du gouminn revient. Sacrée meilleure artiste féminine d\'Afrique.' },
  { id: 'l2b', nom: 'L2B', img: 'l2b.jpg', tier: 3, txt: 'Ils sont nés pour briller et ont une Fast Life. Ils reviennent pour tout casser.' },
  { id: 'la-mano', nom: 'La Mano 1.9', img: 'la-mano.jpg', tier: 3, txt: 'Back to back ! La Mano 1.9 revient sur la scène du Mother Africa Festival.' },
  { id: 'triangle', nom: 'Triangle des Bermudes', img: 'triangle.jpg', tier: 3, txt: 'Prépare tes lunettes. Après une année historique, ils sont de retour.' },
  { id: 'heaven-sam', nom: 'Heaven Sam', img: 'heaven-sam.jpg', tier: 3, txt: 'Mr. Afro Disco à Abidjan. Afrobeats, amapiano, percussions live : DJ Heaven Sam est prêt à faire monter la température au Mother Africa Festival 2026.' },
  { id: 'trk', nom: 'TRK', img: 'trk.jpg', tier: 4, txt: 'Le Golden Boy est de retour. N°1 en Côte d\'Ivoire avec « Jumanji ».' },
  { id: 'dopelym', nom: 'Dopelym', img: 'dopelym.jpg', tier: 4, txt: 'Il revient ! Après avoir fait briller Babi en 2024 et 2025, Dopelym et la Dope Family remettent ça.' },
  { id: 'la-b7', nom: 'La B7', img: 'la-b7.jpg', tier: 4, txt: 'La relève du rap ivoirien. Un jeune rappeur prêt à tout renverser.' },
  { id: 'miimii-kds', nom: 'Miimii KDS', img: 'miimii-kds.jpg', tier: 4, txt: 'Sé Miimii ki dèyè saaa ! La voix du bouyon arrive des Antilles pour enflammer le festival.' },
  { id: 'ntaba2london', nom: 'Ntaba2London', img: 'ntaba2london.jpg', tier: 4, txt: 'Ntaba2London rejoint le Mother Africa Festival 2026.' },
  { id: '1t1-theomaa', nom: '1T1 & Theomaa', img: '1t1-theomaa.jpg', tier: 4, txt: '1T1 et Theomaa rejoignent la line-up du Mother Africa Festival 2026.' }
];

// Prix normal + promo éventuelle : la promo s'affiche jusqu'à sa date de fin, puis le prix normal revient tout seul.
const PASSES = [
  { id: 'grand-public', nom: 'Grand public', sub: 'Pass 2 jours', prix: 40000, promo: { prix: 10000, badge: '-75 %', fin: '2026-12-04T00:00:00Z', texte: 'Promo jusqu\'au 4 déc. 00h' }, perks: ['Accès aux 2 jours', 'Village & food court', 'Tous les concerts'] },
  { id: 'vip-debout', nom: 'VIP debout', sub: 'Pass 2 jours', prix: 200000, vip: true, promo: { prix: 100000, badge: '-50 %', fin: '2026-12-04T00:00:00Z', texte: 'Promo jusqu\'au 4 déc. 00h' }, perks: ['Accès aux 2 jours', 'Zone VIP près de la scène', 'Entrée dédiée'] }
];

const SALONS = [
  { nom: 'Salon Diamant', cap: 'VIP · 8 personnes', prix: 2500000, couleur: '#9fdcff', icone: '◆' },
  { nom: 'Salon Platine', cap: 'VIP · 8 personnes', prix: 2250000, couleur: '#e9e9e9', icone: '◇' },
  { nom: 'Salon Or', cap: 'VIP · 8 personnes', prix: 2000000, couleur: '#f2c14e', icone: '●' },
  { nom: 'Salon VVIP', cap: 'VVIP · 10 personnes', prix: 4500000, couleur: '#ec6a2c', icone: '★', out: true }
];

const FAQ = [
  { q: 'Où et quand se déroule le festival ?', r: 'Le Mother Africa Festival 2026 a lieu le dimanche 27 et le lundi 28 décembre 2026 à Marcory Zone 4, Abidjan, Côte d\'Ivoire. Début le dimanche à 12h.' },
  { q: 'Comment acheter mon pass ?', r: 'Clique sur « Acheter » sous ton pass : tu arrives sur la page billets officielle du festival sur Tikerama. Choisis le même pass et la quantité, puis paie par Mobile Money ou par carte. Ton billet électronique arrive directement sur ton téléphone.' },
  { q: 'Mon pass est-il valable les deux jours ?', r: 'Oui. Les pass Grand public et VIP debout donnent accès aux deux jours du festival.' },
  { q: 'Comment réserver un salon VIP ou VVIP ?', r: 'Appelle ou écris sur WhatsApp au {tel-salons}. Les salons sont prévus pour 8 personnes (VIP) ou 10 personnes (VVIP). Les VVIP sont sold out.' },
  { q: 'Je veux tenir un stand, qui contacter ?', r: 'Artisan, marque de mode ou restaurateur : écris à {mail} ou appelle le {tel-stands}.' },
  { q: 'Y a-t-il une after party ?', r: 'Oui : Drift, l\'after party officielle, le 29 décembre 2026 de 23h à 06h au Muse Club, Abidjan. DJ set et showcase de Triangle des Bermudes avec un invité spécial.' },
  { q: 'Qu\'est-ce que Mother Africa Care ?', r: 'C\'est l\'engagement solidaire du festival. Le 8 octobre 2026, l\'équipe a remis un kit scolaire Mother Africa à chaque pensionnaire de l\'Orphelinat National de Filles de Grand-Bassam. Suis les actions sur Instagram : @motherafrica.care.' }
];

/* Coordonnées protégées contre les robots qui aspirent les e-mails et numéros :
   elles ne figurent jamais en clair dans le code et sont reconstituées dans le navigateur. */
const CONTACT = (() => {
  const r = s => [...s].reverse().join('');
  return {
    mail: r('lavitsefacirfarehtom') + String.fromCharCode(64) + r('moc.liamg'),
    'tel-salons': r('8132528050'),
    'tel-stands': r('0197928570')
  };
})();
const telJoli = n => '+225 ' + n.match(/../g).join(' ');
const avecContacts = txt => txt
  .replace('{mail}', CONTACT.mail)
  .replace('{tel-salons}', telJoli(CONTACT['tel-salons']))
  .replace('{tel-stands}', telJoli(CONTACT['tel-stands']));

// Affiches officielles HD disponibles (assets/affiches/<id>.jpg), montrées dans la fiche artiste
const AFFICHES = new Set(['davido', 'quavo', 'heaven-sam', 'niska', 'theodora', 'victony', 'emmaa', 'l2b', 'la-mano', 'triangle', 'trk', 'la-b7', 'miimii-kds', 'ntaba2london', '1t1-theomaa']);

// Vidéos de l'édition 2025 (assets/video/<src>.mp4 + <src>.jpg)
const REELS = [
  { src: 'highlights', titre: 'Le best-of', sous: 'MAF 2025 · 1 min' },
  { src: 'reel-1', titre: 'Asake', sous: 'What a performance' },
  { src: 'reel-3', titre: 'Feu sur scène', sous: 'Flammes & étincelles' },
  { src: 'reel-2', titre: 'Le show', sous: 'Live · MAF 2025' },
  { src: 'reel-6', titre: 'La foule', sous: 'Abidjan répond' },
  { src: 'reel-4', titre: 'Les looks', sous: 'Live · MAF 2025' },
  { src: 'reel-5', titre: 'Les coulisses', sous: 'Backstage & DJ set' }
];

// Photos de la conférence de presse (assets/presse/conference-<n>.jpg)
const PRESSE = [
  'Les organisateurs et partenaires devant le mur 1xBet et KT7',
  'Une intervenante au micro pendant la conférence',
  'Un intervenant à la table de presse',
  'Remise d\'un certificat sur scène',
  'Deux statues aux couleurs du festival et la pancarte 5e édition anniversary',
  'La salle de la conférence de presse',
  'Un intervenant debout au micro dans la salle'
];

/* ---------- Utilitaires ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fcfa = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' FCFA';
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fin = matchMedia('(hover: hover) and (pointer: fine)').matches;
const parId = id => ARTISTES.find(a => a.id === id);
const html = document.documentElement;

/* Boucle d'animation unique */
const taches = new Set();
(function boucle() { taches.forEach(f => f()); requestAnimationFrame(boucle); })();

function decouperLettres(el, cls, depart = 0) {
  const txt = el.textContent;
  el.textContent = '';
  [...txt].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = cls;
    s.style.setProperty('--i', depart + i);
    s.textContent = ch === ' ' ? ' ' : ch;
    el.appendChild(s);
  });
  return txt.length;
}

/* ==========================================================
   SON
   ========================================================== */
const sonBtn = $('#son-toggle');
function activerSon(on) {
  if (!window.MAFSon) return;
  let actif = false;
  if (on) actif = MAFSon.start();
  else MAFSon.stop();
  html.classList.toggle('son-on', actif);
  sonBtn.setAttribute('aria-pressed', String(actif));
  sonBtn.setAttribute('aria-label', actif ? 'Couper la musique' : 'Activer la musique');
  $('.son__txt', sonBtn).textContent = actif ? 'Son on' : 'Son off';
  sonBtn.classList.remove('is-hint');
}
sonBtn.addEventListener('click', () => activerSon(!(window.MAFSon && MAFSon.playing)));
let beatT;
addEventListener('maf:beat', () => {
  html.classList.add('beat');
  clearTimeout(beatT);
  beatT = setTimeout(() => html.classList.remove('beat'), 110);
});

/* ==========================================================
   HERO : lettres + vagues WebGL
   ========================================================== */
let n = 0;
$$('[data-letters]').forEach(el => { n += decouperLettres(el, 'l', n); });
$$('.hero__word .l').forEach(l => l.addEventListener('mouseenter', () => {
  l.classList.add('is-up');
  setTimeout(() => l.classList.remove('is-up'), 320);
}));

if (window.MAFStripes) {
  new MAFStripes($('#stripes-hero'), { boxes: () => [$('#hero-frame'), $('#hero-bar')], period: 46 });
  new MAFStripes($('#stripes-footer'), { boxes: () => [$('#footer-box'), $('#footer-cta')], period: 40, pad: 22 });
}

/* Compte à rebours */
(() => {
  const el = { j: $('[data-cd="j"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = v => String(v).padStart(2, '0');
  const maj = (k, v) => {
    if (el[k].textContent === v) return;
    el[k].textContent = v;
    el[k].classList.remove('tick'); void el[k].offsetWidth; el[k].classList.add('tick');
  };
  const tick = () => {
    let d = Math.max(0, FESTIVAL_DEBUT - Date.now()) / 1000;
    const j = Math.floor(d / 86400); d -= j * 86400;
    const h = Math.floor(d / 3600); d -= h * 3600;
    const m = Math.floor(d / 60);
    maj('j', pad(j)); maj('h', pad(h)); maj('m', pad(m)); maj('s', pad(Math.floor(d - m * 60)));
  };
  tick(); setInterval(tick, 1000);
})();

/* ==========================================================
   INTRO
   ========================================================== */
let entre = false;
function entrer(avecSon) {
  if (entre) return;
  entre = true;
  try { sessionStorage.setItem('maf-entre', '1'); } catch (e) { /* navigation privée */ }
  if (avecSon) activerSon(true);
  // invite discrète à activer la musique
  if (!html.classList.contains('deja-entre')) {
    setTimeout(() => { if (!(window.MAFSon && MAFSon.playing)) sonBtn.classList.add('is-hint'); }, 1400);
    setTimeout(() => sonBtn.classList.remove('is-hint'), 9000);
  }
  const intro = $('#intro');
  if (intro) { intro.classList.add('is-out'); setTimeout(() => intro.remove(), 1100); }
  document.body.classList.remove('is-locked');
  requestAnimationFrame(() => document.body.classList.add('is-entered'));
}

(() => {
  const intro = $('#intro');
  if (!intro || html.classList.contains('deja-entre')) { entrer(false); return; }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  // un clic n'importe où passe l'intro
  intro.addEventListener('click', () => entrer(false));
  let k = 0;
  $$('.intro__w', intro).forEach(w => { k += decouperLettres(w, '', k); });

  const pret = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);
  const charge = new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));

  pret.then(() => {
    const f = $('#hero-frame').getBoundingClientRect();
    const frame = $('#intro-frame');
    Object.assign(frame.style, { left: f.left + 'px', top: f.top + 'px', width: f.width + 'px', height: f.height + 'px' });
    // boutons d'entrée juste sous le cadre (sans le chevaucher)
    const bas = $('.intro__bottom', intro);
    if (innerHeight - f.bottom > 190) { bas.style.top = (f.bottom + 34) + 'px'; bas.style.bottom = 'auto'; }
    dessinerAnneaux(f);

    if (reduit) { intro.classList.add('is-drawing', 'is-title'); charge.then(() => entrer(false)); return; }
    requestAnimationFrame(() => intro.classList.add('is-drawing'));
    setTimeout(() => intro.classList.add('is-title'), 650);

    const pct = $('#intro-pct'), t0 = performance.now(), duree = 1900;
    const compte = now => {
      const p = clamp((now - t0) / duree, 0, 1);
      pct.textContent = String(Math.round(p * 100)).padStart(2, '0');
      if (p < 1) requestAnimationFrame(compte);
      else charge.then(() => setTimeout(() => entrer(false), 250));
    };
    requestAnimationFrame(compte);
  });

  function dessinerAnneaux(f) {
    const svg = $('#intro-svg');
    const W = innerWidth, H = innerHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cx = f.left + f.width / 2, cy = f.top + f.height / 2;
    const hw = f.width / 2 + 30, hh = f.height / 2 + 30;
    const gap = W < 700 ? 30 : 44;
    const maxO = Math.hypot(W, H) * .62;
    const p = 6, N = 200;
    let d = '', ring = 0;
    const paths = [];
    for (let o = gap * .55; o < maxO; o += gap, ring++) {
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const th = (i / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
        const wob = Math.sin(th * 3 + ring * .7) * gap * .38 + Math.sin(th * 7 - ring * 1.3) * gap * .14;
        const rx = hw + o + wob, ry = hh + o + wob;
        pts.push([cx + Math.sign(c) * Math.pow(Math.abs(c), 2 / p) * rx, cy + Math.sign(s) * Math.pow(Math.abs(s), 2 / p) * ry]);
      }
      // coupures irrégulières, comme sur le logo
      const coupes = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
      let seg = [];
      pts.forEach((pt, i) => {
        const coupe = coupes.some(cp => i >= cp && i < cp + 10 + (ring % 3) * 4);
        if (coupe) { if (seg.length > 3) paths.push({ seg, ring }); seg = []; }
        else seg.push(pt);
      });
      if (seg.length > 3) paths.push({ seg, ring });
    }
    svg.innerHTML = paths.map(({ seg, ring }) =>
      `<path data-r="${ring}" stroke-width="${(gap * .42).toFixed(1)}" d="M${seg.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}"/>`).join('');
    if (reduit) return;
    $$('path', svg).forEach(el => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
      el.style.transition = `stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1) ${(+el.dataset.r) * 55}ms`;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => $$('path', svg).forEach(el => { el.style.strokeDashoffset = 0; })));
  }
})();

/* ==========================================================
   EN-TÊTE, MENU, PROGRESSION, BARRE MOBILE
   ========================================================== */
(() => {
  const header = $('#header'), burger = $('#burger'), nav = $('#nav'), mobilebar = $('#mobilebar'), bar = $('#progress-bar');
  let dernierY = 0;
  const onScroll = () => {
    const y = scrollY;
    const ouvert = nav.classList.contains('is-open');
    header.classList.toggle('is-hidden', !ouvert && y > 500 && y > dernierY + 2);
    if (y < dernierY - 2) header.classList.remove('is-hidden');
    dernierY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const billets = $('#billetterie').getBoundingClientRect();
    const footer = $('#footer').getBoundingClientRect();
    mobilebar.classList.toggle('is-visible', y > innerHeight * .8 && !(billets.top < innerHeight && billets.bottom > 0) && footer.top > innerHeight);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const fermer = () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); };
  burger.addEventListener('click', () => {
    const o = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(o));
    burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  $$('a', nav).forEach(a => a.addEventListener('click', fermer));
  addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });

  const liens = $$('a', nav);
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) liens.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  liens.forEach(l => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
})();

/* ==========================================================
   CURSEUR + BOUTONS MAGNÉTIQUES
   ========================================================== */
let curseurActif = false;
if (fin && !reduit) {
  curseurActif = true;
  html.classList.add('has-cursor');
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    cur.classList.remove('is-hidden');
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
  taches.add(() => {
    rx = lerp(rx, mx, .2); ry = lerp(ry, my, .2);
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
  });
  document.addEventListener('pointerover', e => {
    if (e.target.closest('iframe, .map')) { cur.classList.add('is-hidden'); return; }
    const t = e.target.closest('[data-cursor], a, button, summary');
    if (!t) { cur.classList.remove('is-hover', 'is-label'); return; }
    const lab = t.getAttribute('data-cursor');
    if (lab) { label.textContent = lab; cur.classList.add('is-label'); cur.classList.remove('is-hover'); }
    else { cur.classList.add('is-hover'); cur.classList.remove('is-label'); }
  });
}

function magnetiser(root = document) {
  if (!fin || reduit) return;
  $$('.magnetic', root).forEach(el => {
    if (el.dataset.mag) return;
    el.dataset.mag = '1';
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .32}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}
magnetiser();

/* ==========================================================
   BANDEAUX CROISÉS (vitesse liée au scroll)
   ========================================================== */
(() => {
  const textes = {
    '1': ARTISTES.map(a => a.nom),
    '-1': ['27 & 28 décembre 2026', 'Abidjan', 'Meilleur Event Concept · Primud', '5e édition', 'Marcory Zone 4', 'Mother Africa Festival', 'Côte d\'Ivoire']
  };
  const bandes = $$('[data-band]').map(el => {
    const set = textes[el.dataset.band].map(t => `<span>${esc(t)}</span>`).join('');
    el.innerHTML = set + set + set + set;
    return { el, dir: +el.dataset.band, x: 0, w: 0 };
  });
  let vel = 0, dernier = scrollY, visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe($('.bands'));
  addEventListener('resize', () => bandes.forEach(b => { b.w = 0; }));
  taches.add(() => {
    const y = scrollY, dy = y - dernier;
    dernier = y;
    vel = lerp(vel, dy, .12);
    if (!visible || reduit) return;
    bandes.forEach(b => {
      if (!b.w) b.w = b.el.scrollWidth / 2;
      const v = (1.1 + Math.min(Math.abs(vel) * .35, 18)) * (vel < -.3 ? -1 : 1) * b.dir;
      b.x -= v;
      if (b.x <= -b.w) b.x += b.w;
      if (b.x > 0) b.x -= b.w;
      b.el.style.transform = `translate3d(${b.x}px,0,0)`;
    });
  });
})();

/* ==========================================================
   MANIFESTE : les mots s'allument au scroll
   ========================================================== */
(() => {
  const sec = $('#manifeste'), txt = $('[data-words]');
  const mots = txt.textContent.trim().split(/\s+/);
  txt.innerHTML = mots.map(m => `<span class="mw${m.includes('*') ? ' mw--o' : ''}">${esc(m.replace(/\*/g, ''))}</span>`).join(' ');
  const spans = $$('.mw', txt);
  const sticky = $('.manifeste__sticky');
  if (reduit) { spans.forEach(s => s.classList.add('is-lit')); return; }
  let dernierN = -1;
  taches.add(() => {
    const r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    const nb = Math.round(clamp(p * 1.2, 0, 1) * spans.length);
    if (nb === dernierN) return;
    dernierN = nb;
    spans.forEach((s, i) => s.classList.toggle('is-lit', i < nb));
    sticky.style.setProperty('--glow', (1 + p * .6).toFixed(3));
  });
})();

/* ==========================================================
   TÊTES D'AFFICHE : défilement horizontal épinglé
   ========================================================== */
(() => {
  const hpin = $('.hpin'), track = $('#hpin-track'), barre = $('#hpin-bar');
  const stars = ARTISTES.filter(a => a.star);
  track.insertAdjacentHTML('beforeend', stars.map((a, i) => `
    <article class="hpanel hpanel--artist">
      <p class="hpanel__ghost" aria-hidden="true">${esc(a.nom)}</p>
      <figure class="hpanel__media" data-cursor="Voir" data-open="${a.id}">
        <div class="hpanel__card"><img src="assets/artistes/${a.img}" alt="${esc(a.nom)}" loading="lazy"></div>
      </figure>
      <div class="hpanel__info">
        <span class="hpanel__num">0${i + 1} / 0${stars.length} · Tête d'affiche</span>
        <h3 class="hpanel__name">${esc(a.nom)}</h3>
        <p class="hpanel__quote">${esc(a.txt)}</p>
        <button class="btn btn--ghost magnetic" data-open="${a.id}">Découvrir ${esc(a.nom)}</button>
      </div>
    </article>`).join('') + `
    <div class="hpanel hpanel--end">
      <p class="hpanel__big">+ ${ARTISTES.length - stars.length} <em>artistes</em> à découvrir</p>
      <a href="#lineup-complet" class="btn btn--orange btn--lg magnetic">Tout le line-up</a>
    </div>`);
  magnetiser(track);

  // inclinaison des portraits
  if (fin && !reduit) $$('.hpanel__media', track).forEach(m => {
    const card = $('.hpanel__card', m);
    m.addEventListener('pointermove', e => {
      const r = m.getBoundingClientRect();
      card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg');
      card.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 14 + 'deg');
      m.style.setProperty('--sc', 1.06);
    });
    m.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); m.style.removeProperty('--sc'); });
  });

  const ghosts = $$('.hpanel__ghost', track);
  let actif = false, dist = 0, courant = 0;
  const mise = () => {
    actif = innerWidth > 960 && !reduit;
    hpin.classList.toggle('is-static', !actif && innerWidth > 960);
    const hint = $('.hpanel__hint span', track);
    if (hint) hint.textContent = actif ? 'Continue de défiler' : 'Glisse pour les voir';
    if (!actif) { hpin.style.height = ''; track.style.transform = ''; return; }
    dist = Math.max(0, track.scrollWidth - innerWidth);
    hpin.style.height = (dist + innerHeight) + 'px';
  };
  addEventListener('resize', mise);
  addEventListener('load', mise);
  mise();

  taches.add(() => {
    if (!actif) return;
    const r = hpin.getBoundingClientRect();
    if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const p = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
    courant = lerp(courant, p * dist, .14);
    track.style.transform = `translate3d(${-courant}px,0,0)`;
    barre.style.transform = `scaleX(${p})`;
    ghosts.forEach(g => {
      const pr = g.parentElement.getBoundingClientRect();
      g.style.setProperty('--gx', (-(pr.left + pr.width / 2 - innerWidth / 2) * .3).toFixed(1) + 'px');
    });
  });
})();

/* ==========================================================
   LINE-UP AFFICHE + IMAGE QUI SUIT LE CURSEUR
   ========================================================== */
(() => {
  const box = $('#poster-names');
  const rangs = [1, 2, 3, 4].map(t => ARTISTES.filter(a => a.tier === t));
  box.innerHTML = rangs.map((r, ri) => `<div class="prow prow--${ri + 1}">` + r.map((a, i) =>
    (i ? '<span class="psep" aria-hidden="true">✺</span>' : '') +
    `<button class="pname${(i + ri) % 2 ? ' pname--o' : ''}" data-open="${a.id}" data-cursor="Voir" style="--i:${i}">${esc(a.nom)}</button>`
  ).join('') + '</div>').join('');

  if (!fin) return;
  const fl = $('#floatimg'), img = $('img', fl), lab = $('span', fl);
  let tx = 0, ty = 0, x = 0, y = 0, on = false, vx = 0;
  box.addEventListener('pointerover', e => {
    const b = e.target.closest('.pname');
    if (!b) return;
    const a = parId(b.dataset.open);
    if (img.getAttribute('src') !== 'assets/artistes/' + a.img) img.src = 'assets/artistes/' + a.img;
    lab.textContent = a.nom;
    if (!on) { x = tx; y = ty; }
    on = true; fl.classList.add('is-on');
  });
  box.addEventListener('pointerout', e => {
    const b = e.target.closest('.pname');
    if (b && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.pname'))) { on = false; fl.classList.remove('is-on'); }
  });
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  taches.add(() => {
    if (!on && !fl.classList.contains('is-on')) return;
    const nx = lerp(x, tx, .14);
    vx = nx - x; x = nx; y = lerp(y, ty, .14);
    const dx = tx > innerWidth - 340 ? -310 : 40;
    fl.style.transform = `translate3d(${x + dx}px, ${y - 170}px, 0) rotate(${clamp(vx * .7, -16, 16)}deg)`;
  });
})();

/* ==========================================================
   FENÊTRE ARTISTE
   ========================================================== */
const modal = $('#modal');
function ouvrirArtiste(id) {
  const a = parId(id);
  if (!a) return;
  const affiche = AFFICHES.has(a.id);
  $('#modal-img').src = affiche ? `assets/affiches/${a.id}.jpg` : 'assets/artistes/' + a.img;
  $('#modal-img').alt = affiche ? `Affiche officielle : ${a.nom} au Mother Africa Festival 2026` : a.nom;
  modal.classList.toggle('is-affiche', affiche);
  $('#modal-name').textContent = a.nom;
  $('#modal-tag').textContent = a.star ? 'Tête d\'affiche · Line-up 2026' : 'Line-up 2026';
  $('#modal-txt').textContent = a.txt;
  $('#floatimg').classList.remove('is-on');
  if (curseurActif) html.classList.remove('has-cursor');
  if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
}
const fermerModal = () => { if (modal.close) modal.close(); else modal.removeAttribute('open'); };
modal.addEventListener('close', () => { if (curseurActif) html.classList.add('has-cursor'); });
$('#modal-close').addEventListener('click', fermerModal);
$('#modal-cta').addEventListener('click', fermerModal);
modal.addEventListener('click', e => { if (e.target === modal) fermerModal(); });
document.addEventListener('click', e => {
  if (e.target.closest('.is-dragged')) return; // un glisser n'est pas un clic
  const t = e.target.closest('[data-open]');
  if (t) { ouvrirArtiste(t.dataset.open); return; }
  const v = e.target.closest('[data-video]');
  if (v) { ouvrirMedia({ video: v.dataset.video }); return; }
  const im = e.target.closest('[data-image]');
  if (im) ouvrirMedia({ image: im.dataset.image, alt: ($('img', im) || {}).alt || '' });
});

/* ==========================================================
   VISIONNEUSE (vidéos avec le son, photos en grand)
   ========================================================== */
const lightbox = $('#lightbox'), lbVideo = $('#lb-video'), lbImg = $('#lb-img');
let sonAvantVideo = false;
function ouvrirMedia({ video, image, alt }) {
  lightbox.classList.toggle('is-video', !!video);
  lightbox.classList.toggle('is-image', !video);
  if (video) {
    // le groove se coupe pendant la vidéo, puis revient à la fermeture
    sonAvantVideo = !!(window.MAFSon && MAFSon.playing);
    if (sonAvantVideo) activerSon(false);
    lbVideo.poster = `assets/video/${video}.jpg`;
    lbVideo.src = `assets/video/${video}.mp4`;
    lbVideo.muted = false;
  } else {
    lbImg.src = image;
    lbImg.alt = alt;
  }
  if (curseurActif) html.classList.remove('has-cursor');
  if (typeof lightbox.showModal === 'function') lightbox.showModal(); else lightbox.setAttribute('open', '');
  if (video) lbVideo.play().catch(() => {});
}
const fermerMedia = () => { if (lightbox.close) lightbox.close(); else lightbox.removeAttribute('open'); };
lightbox.addEventListener('close', () => {
  lbVideo.pause();
  lbVideo.removeAttribute('src');
  lbVideo.load();
  if (sonAvantVideo) { activerSon(true); sonAvantVideo = false; }
  if (curseurActif) html.classList.add('has-cursor');
});
$('#lightbox-close').addEventListener('click', fermerMedia);
lightbox.addEventListener('click', e => { if (e.target === lightbox) fermerMedia(); });

/* ==========================================================
   VIDÉOS 2025 : film officiel + reels
   ========================================================== */
(() => {
  const zone = $('#reels');
  zone.innerHTML = REELS.map((r, i) => `
    <button class="reel${i === 0 ? ' reel--une' : ''}" data-video="${r.src}" data-cursor="Play" aria-label="Lire la vidéo : ${esc(r.titre)}">
      <img src="assets/video/${r.src}.jpg" alt="" loading="lazy">
      <video src="assets/video/${r.src}.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
      <span class="reel__icone" aria-hidden="true">▶</span>
      <span class="reel__info"><span class="reel__titre">${esc(r.titre)}</span><span class="reel__sous">${esc(r.sous)}</span></span>
    </button>`).join('');

  const jouer = (el, on) => {
    const v = $('video', el);
    if (!v || reduit) return;
    if (on) { v.play().then(() => el.classList.add('is-playing')).catch(() => {}); }
    else { v.pause(); el.classList.remove('is-playing'); }
  };
  const apercus = [...$$('.reel', zone), $('.phone')];
  if (fin) {
    apercus.forEach(el => {
      el.addEventListener('mouseenter', () => jouer(el, true));
      el.addEventListener('mouseleave', () => { if (!el.classList.contains('phone')) jouer(el, false); });
    });
  }
  // aperçu muet du film quand il est à l'écran, et des reels au centre sur mobile
  const io = new IntersectionObserver(es => es.forEach(en => {
    const el = en.target;
    if (el.classList.contains('phone') || !fin) jouer(el, en.intersectionRatio > .6);
    else if (!en.isIntersecting) jouer(el, false);
  }), { threshold: [0, .6] });
  apercus.forEach(el => io.observe(el));
})();

/* ==========================================================
   PRESSE
   ========================================================== */
$('#presse-strip').innerHTML = PRESSE.map((alt, i) =>
  `<figure data-image="assets/presse/conference-${i + 1}.jpg"><img src="assets/presse/conference-${i + 1}.jpg" alt="${esc(alt)}" loading="lazy" draggable="false"></figure>`).join('');

/* ==========================================================
   CONFETTIS
   ========================================================== */
const confettis = (() => {
  const c = $('#confetti'), ctx = c.getContext('2d');
  const couleurs = ['#ec6a2c', '#f4ecd3', '#0f5232', '#ff8040', '#f2c14e'];
  let parts = [], enCours = false;
  const taille = () => { c.width = innerWidth; c.height = innerHeight; };
  taille(); addEventListener('resize', taille);
  const pas = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    parts.forEach(p => {
      p.vy += .38; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.t++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.t * .25));
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    parts = parts.filter(p => p.y < innerHeight + 40 && p.t < 220);
    if (parts.length) requestAnimationFrame(pas); else { enCours = false; ctx.clearRect(0, 0, c.width, c.height); }
  };
  return (x, y, nb = 44) => {
    if (reduit) return;
    for (let i = 0; i < nb; i++) {
      parts.push({ x, y, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 6, h: 9 + Math.random() * 8, c: couleurs[i % couleurs.length], t: 0 });
    }
    if (!enCours) { enCours = true; requestAnimationFrame(pas); }
  };
})();

/* ==========================================================
   BILLETTERIE
   ========================================================== */
(() => {
  const zone = $('#tickets');
  const enPromo = p => !!(p.promo && Date.now() < Date.parse(p.promo.fin));
  zone.innerHTML = PASSES.map(p => {
    const promo = enPromo(p);
    const prix = promo ? p.promo.prix : p.prix;
    return `
    <article class="ticket ${p.vip ? 'ticket--vip' : ''} reveal" data-id="${p.id}">
      <div class="ticket__main">
        <div class="ticket__top"><span class="pill">${promo ? esc(p.promo.badge + ' · ' + p.promo.texte) : 'Billetterie ouverte'}</span><span class="ticket__brand">MAF 2026 · 5e édition</span></div>
        <div class="ticket__row">
          <div><h3 class="ticket__name">${esc(p.nom)}</h3><p class="ticket__sub">${esc(p.sub)}</p></div>
          <div class="ticket__price">${promo ? `<s>${fcfa(p.prix)}</s>` : ''}<strong>${prix.toLocaleString('fr-FR')}</strong> <small>FCFA</small></div>
        </div>
        <ul class="ticket__perks">${p.perks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="ticket__barcode"><i aria-hidden="true"></i><span>Admit one · 27 &amp; 28.12</span></div>
      </div>
      <div class="ticket__stub">
        <span class="ticket__vert">Marcory Zone 4 · Abidjan</span>
        <a class="btn btn--orange ticket__cta" href="${BILLETTERIE_URL}" target="_blank" rel="noopener" data-cursor="Acheter" aria-label="Acheter le pass ${esc(p.nom)} sur Tikerama">Acheter</a>
      </div>
    </article>`;
  }).join('');

  // petite fête avant de partir sur Tikerama
  zone.addEventListener('click', e => {
    const b = e.target.closest('.ticket__cta');
    if (!b) return;
    const r = b.getBoundingClientRect();
    confettis(r.left + r.width / 2, r.top + r.height / 2);
  });

  if (fin && !reduit) $$('.ticket', zone).forEach(t => {
    t.addEventListener('pointermove', e => {
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.setProperty('--ry', (x - .5) * 10 + 'deg');
      t.style.setProperty('--rx', (.5 - y) * 10 + 'deg');
      t.style.setProperty('--mx', x * 100 + '%'); t.style.setProperty('--my', y * 100 + '%');
      t.style.setProperty('--hx', x * 100 + '%'); t.style.setProperty('--hy', y * 100 + '%');
    });
    t.addEventListener('pointerleave', () => { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
  });

  $('#panier-go').href = BILLETTERIE_URL;
})();

/* ==========================================================
   SALONS, FAQ, AGENDA
   ========================================================== */
$('#salons-grid').innerHTML = SALONS.map(s => `
  <article class="salon ${s.out ? 'salon--out' : ''} reveal" style="--c:${s.couleur}">
    ${s.out ? '<span class="salon__stamp">Sold out</span>' : ''}
    <div class="salon__gem" style="background:${s.couleur}22;color:${s.couleur}" aria-hidden="true">${s.icone}</div>
    <h3>${esc(s.nom)}</h3>
    <p class="salon__cap">${esc(s.cap)}</p>
    <p class="salon__price">${s.prix.toLocaleString('fr-FR')} <small>FCFA</small></p>
  </article>`).join('');

$('#faq').innerHTML = FAQ.map((f, i) => `<details class="reveal" ${i === 0 ? 'open' : ''}><summary>${esc(f.q)}</summary><p>${esc(avecContacts(f.r))}</p></details>`).join('');

/* Liens de contact reconstitués */
$$('[data-contact]').forEach(a => {
  const t = a.dataset.contact;
  if (t === 'mail' || t === 'mail-lien') {
    a.href = 'mailto:' + CONTACT.mail;
    if (t === 'mail') a.textContent = CONTACT.mail;
  } else if (t === 'tel-salons' || t === 'tel-stands') {
    a.href = 'tel:+225' + CONTACT[t];
    a.textContent = telJoli(CONTACT[t]);
  } else if (t === 'wa-salons') {
    a.href = 'https://wa.me/225' + CONTACT['tel-salons'];
    a.target = '_blank';
    a.rel = 'noopener';
  }
});
$$('#faq details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) $$('#faq details').forEach(o => { if (o !== d) o.open = false; });
}));

$('#add-cal').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mother Africa Festival//FR', 'BEGIN:VEVENT',
    'UID:maf-2026@motherafricafestival', 'DTSTAMP:20261101T000000Z',
    'DTSTART;VALUE=DATE:20261227', 'DTEND;VALUE=DATE:20261229',
    'SUMMARY:Mother Africa Festival 2026 (5e édition)',
    'LOCATION:Marcory Zone 4\\, Abidjan\\, Côte d\'Ivoire',
    'DESCRIPTION:Billetterie : ' + BILLETTERIE_URL,
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'mother-africa-festival-2026.ics' });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

/* ==========================================================
   GALERIE : glisser avec inertie + parallaxe
   ========================================================== */
(() => {
  const g = $('#galerie'), figs = $$('figure', g);
  const parallaxe = () => {
    const gr = g.getBoundingClientRect(), c = gr.left + gr.width / 2;
    figs.forEach(f => {
      const r = f.getBoundingClientRect();
      $('img', f).style.setProperty('--px', (-(r.left + r.width / 2 - c) / gr.width * 50).toFixed(1) + 'px');
    });
  };
  g.addEventListener('scroll', parallaxe, { passive: true });
  addEventListener('resize', parallaxe);
  parallaxe();

})();

/* Glisser à la souris (avec inertie) sur toutes les bandes horizontales */
$$('.galerie, .reels, .presse__strip').forEach(g => {
  let bas = false, sx = 0, sl = 0, v = 0, dernierX = 0, bouge = false;
  g.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    bas = true; bouge = false; sx = dernierX = e.clientX; sl = g.scrollLeft; v = 0;
  });
  g.addEventListener('pointermove', e => {
    if (!bas) return;
    const dx = e.clientX - sx;
    if (!bouge && Math.abs(dx) > 6) { bouge = true; g.classList.add('is-dragged'); g.setPointerCapture(e.pointerId); }
    if (!bouge) return;
    g.scrollLeft = sl - dx;
    v = e.clientX - dernierX; dernierX = e.clientX;
  });
  const lacher = () => {
    if (!bas) return;
    bas = false;
    setTimeout(() => g.classList.remove('is-dragged'), 0);
    if (!bouge) return;
    const glisse = () => { if (Math.abs(v) < .4) return; g.scrollLeft -= v; v *= .94; requestAnimationFrame(glisse); };
    requestAnimationFrame(glisse);
  };
  g.addEventListener('pointerup', lacher);
  g.addEventListener('pointercancel', lacher);
});

/* ==========================================================
   FOOTER : lettres qui réagissent à la souris
   ========================================================== */
(() => {
  const big = $('#footer-big');
  // lettres regroupées par mot pour que les mots ne se coupent jamais
  const mots = big.textContent.trim().split(' ');
  big.innerHTML = mots.map(m => `<span class="fw">${[...m].map(c => `<span class="fl">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</span>`).join(' ');
  if (!fin || reduit) return;
  const lettres = $$('.fl', big), footer = $('#footer');
  footer.addEventListener('pointermove', e => {
    lettres.forEach(l => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      l.style.setProperty('--f', Math.max(0, 1 - d / 240).toFixed(3));
    });
  });
  footer.addEventListener('pointerleave', () => lettres.forEach(l => l.style.setProperty('--f', 0)));
})();

/* ==========================================================
   TITRES DÉCOUPÉS, APPARITIONS, COMPTEURS
   ========================================================== */
$$('[data-split]').forEach(el => {
  const mots = el.textContent.trim().split(/\s+/);
  el.innerHTML = mots.map((m, i) => `<span class="w"><span style="--i:${i}">${esc(m)}</span></span>`).join(' ');
});

const compter = el => {
  const cible = +el.dataset.count, suff = el.dataset.suffix || '';
  if (reduit) { el.textContent = cible + suff; return; }
  const t0 = performance.now();
  const pas = now => {
    const p = Math.min(1, (now - t0) / 1500);
    el.textContent = Math.round(cible * (1 - Math.pow(1 - p, 3))) + suff;
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
};

(() => {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    if (el.classList.contains('reveal')) {
      const freres = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      el.style.transitionDelay = Math.min(freres.indexOf(el), 6) * 80 + 'ms';
    }
    el.classList.add('is-in');
    // une fois apparu, on rend la main aux transitions propres à l'élément (inclinaison, survol)
    if (el.classList.contains('reveal')) setTimeout(() => { el.classList.remove('reveal'); el.style.transitionDelay = ''; }, 1500);
    const c = el.querySelector('[data-count]');
    if (c) compter(c);
    io.unobserve(el);
  }), { threshold: .15 });
  $$('.reveal, [data-split], .prow').forEach(el => io.observe(el));
})();
