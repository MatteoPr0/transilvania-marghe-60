(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ok = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------- CREDITI FOTO ---------- */
  const CREDITI = [
    ['Castello di Bran', 'Todor Bozhinov', 'CC BY-SA 4.0'],
    ['Peleș', 'TiberiuSahlean', 'CC BY-SA 3.0 ro'],
    ['Gole di Zărnești', 'Xulescu g', 'CC BY-SA 4.0'],
    ['Piatra Craiului', 'xulescu_g', 'CC BY-SA 2.0'],
    ['Brașov e il Tâmpa', 'Yair-haklai', 'CC BY-SA 4.0'],
    ['Măgura', 'Gundo Spinner', 'pubblico dominio'],
    ['Peleș', 'Nicubunu', 'CC BY-SA 3.0 ro'],
    ['Chiesa Nera', 'Firilacroco', 'CC BY-SA 3.0 ro'],
    ['Sentiero sopra Măgura', 'DimiTalen', 'CC0'],
    ['Cresta del Piatra Craiului', 'Petr Vodička', 'CC BY-SA 4.0'],
    ['Piața Sfatului', 'Yair-haklai', 'CC BY-SA 4.0'],
  ];
  $('#crediti').textContent = CREDITI.map(c => `${c[0]} (${c[1]}, ${c[2]})`).join(' · ');

  /* ---------- CORIANDOLI & STELLE DORATE SU CANVAS ---------- */
  const tela = $('#festa');
  const ctx = tela.getContext('2d');
  let pezzi = [], gira = false;
  const COLORI = ['#e3c47a', '#a3202c', '#f5efe3', '#c9a24a', '#e66e74', '#ffffff'];

  function misura() {
    const d = Math.min(devicePixelRatio || 1, 2);
    tela.width = innerWidth * d;
    tela.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  misura();
  addEventListener('resize', misura);

  function disegnaStella(cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const a2 = a1 + Math.PI / 5;
      ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
      ctx.lineTo(cx + Math.cos(a2) * r * 0.45, cy + Math.sin(a2) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
  }

  function coriandoli(n = 160, originX = innerWidth / 2, originY = innerHeight * 0.58) {
    if (calmo) return;
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const spd = 7 + Math.random() * 14;
      pezzi.push({
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 30,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 3,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        w: 6 + Math.random() * 6,
        h: 9 + Math.random() * 8,
        c: COLORI[i % COLORI.length],
        stella: i % 5 === 0,
        t: 0
      });
    }
    if (!gira) {
      gira = true;
      requestAnimationFrame(passo);
    }
  }

  function passo() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pezzi.forEach(p => {
      p.t++;
      p.vy += 0.34;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.scale(1, Math.cos(p.t * 0.11));
      ctx.fillStyle = p.c;
      if (p.stella) disegnaStella(0, 0, p.w * 0.72);
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    pezzi = pezzi.filter(p => p.y < innerHeight + 45);
    if (pezzi.length) requestAnimationFrame(passo);
    else { gira = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* ---------- IL PACCO REGALO (TOCCA O TIRA IL CARTELLINO!) ---------- */
  const regalo = $('#regalo');
  const cartellino = $('#cartellino');
  const fiocco = $('.fiocco');
  let aperto = false;

  function sblocca() {
    document.body.classList.remove('chiuso');
    regalo.style.display = 'none';
    if (ok) ScrollTrigger.refresh();
  }

  function apriRegalo() {
    if (aperto) return;
    aperto = true;
    if (navigator.vibrate) navigator.vibrate([15, 40, 25]);
    coriandoli(65, innerWidth / 2, innerHeight * 0.42);

    if (!ok || calmo) {
      regalo.style.transition = 'opacity .6s';
      regalo.style.opacity = '0';
      setTimeout(sblocca, 600);
      return;
    }

    const tl = gsap.timeline({ onComplete: sblocca });
    tl.to('.apri', { opacity: 0, y: 20, duration: .28 })
      .to('.cartellino', { y: 270, rotation: 38, opacity: 0, duration: .68, ease: 'power2.in' }, 0)
      .to('.fiocco', { scale: 1.28, opacity: 0, duration: .52, ease: 'back.in(2)' }, .08)
      .to('.nastro.h', { xPercent: 106, duration: .68, ease: 'power3.inOut' }, .32)
      .to('.nastro.v', { yPercent: -106, duration: .68, ease: 'power3.inOut' }, .42)
      .to('.carta.sx', { xPercent: -102, duration: 1.08, ease: 'power4.inOut' }, .76)
      .to('.carta.dx', { xPercent: 102, duration: 1.08, ease: 'power4.inOut' }, .76)
      .from('.hero .nitida', { scale: 1.12, duration: .95, ease: 'power3.out', overwrite: 'auto' }, .76)
      .from('.hero h1 .pre > span', { yPercent: 115, duration: 1.1, ease: 'power4.out' }, 1.3)
      .from('.hero h1 .grande .l', { yPercent: 120, rotation: 8, opacity: 0, duration: 1.1, stagger: .055, ease: 'power4.out' }, 1.45)
      .from('.hero .occhiello, .hero .sotto, .scorri', { opacity: 0, y: 20, duration: .9, stagger: .12 }, 1.75)
      .add(() => {
        document.body.classList.remove('chiuso');
        if (ok) ScrollTrigger.refresh();
      }, 1.55);
  }

  $('#apri').addEventListener('click', apriRegalo);

  // Interazione fisica: tira giù il cartellino o il fiocco!
  let dragStartY = null, dragged = false;
  function startPull(e) {
    if (aperto) return;
    dragStartY = e.clientY;
    dragged = false;
    cartellino.style.animation = 'none';
    if (e.target.setPointerCapture) {
      try { e.target.setPointerCapture(e.pointerId); } catch (_) {}
    }
  }
  function movePull(e) {
    if (dragStartY === null || aperto) return;
    const dy = Math.max(0, Math.min(130, e.clientY - dragStartY));
    if (dy > 8) dragged = true;
    const p = dy / 110;
    cartellino.style.transform = `translateX(-12%) translateY(${dy * 0.72}px) rotate(${7 - p * 12}deg)`;
    fiocco.style.transform = `translate(-50%, -29%) scale(${1 + p * 0.14})`;
    if (dy >= 78) {
      dragStartY = null;
      apriRegalo();
    }
  }
  function endPull() {
    if (dragStartY === null || aperto) return;
    dragStartY = null;
    if (!dragged) {
      apriRegalo();
    } else if (ok) {
      gsap.to(cartellino, { y: 0, rotation: 7, duration: .45, ease: 'elastic.out(1, 0.5)' });
      gsap.to(fiocco, { scale: 1, duration: .35, ease: 'power2.out' });
    }
  }
  [cartellino, fiocco].forEach(el => {
    el.addEventListener('pointerdown', startPull);
    el.addEventListener('pointermove', movePull);
    el.addEventListener('pointerup', endPull);
    el.addEventListener('pointercancel', endPull);
  });

  /* ---------- CARTA D'IMBARCO 3D + TALLONCINO DA STRAPPARE ---------- */
  const bp = $('#boardingPass');
  const stub = $('#ciStub');
  const stubCta = $('#ciStubCta');
  const BP_KEY = 'marghe60_imbarcata_v2';

  function marcaImbarcata(conEffetto) {
    bp.classList.add('validata');
    stubCta.textContent = 'Validata · Si parte davvero, Marghe!';
    try { localStorage.setItem(BP_KEY, '1'); } catch (_) {}
    if (conEffetto) {
      if (navigator.vibrate) navigator.vibrate([20, 30, 15]);
      const rect = bp.getBoundingClientRect();
      coriandoli(42, rect.left + rect.width / 2, rect.top + rect.height * 0.65);
    }
  }
  try {
    if (localStorage.getItem(BP_KEY) === '1') marcaImbarcata(false);
  } catch (_) {}

  stub.addEventListener('click', () => {
    if (!bp.classList.contains('validata')) marcaImbarcata(true);
  });

  // Inclinazione 3D + riflesso dorato al movimento puntatore (via GSAP, zero conflitto CSS)
  if (!calmo && ok) {
    bp.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = bp.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      bp.style.setProperty('--mx', `${px * 100}%`);
      bp.style.setProperty('--my', `${py * 100}%`);
      gsap.to(bp, { rotationX: (0.5 - py) * 8, rotationY: (px - 0.5) * 9, duration: .3, ease: 'power2.out', overwrite: 'auto' });
    });
    bp.addEventListener('pointerleave', () => {
      gsap.to(bp, { rotationX: 0, rotationY: 0, duration: .45, ease: 'power2.out', overwrite: 'auto' });
    });
  }

  /* ---------- PROFILO ALTIMETRICO INTERATTIVO ---------- */
  const TAPPE_TREK = [
    {
      x: 56, y: 128,
      titolo: 'Gole di Zărnești · 800 m',
      testo: "Si entra a piedi fra pareti verticali di calcare alte fino a 200 metri, seguendo il torrente fresco del parco nazionale: l'inizio più spettacolare della giornata."
    },
    {
      x: 182, y: 74,
      titolo: 'Rifugio Curmătura · 1.470 m',
      testo: 'Rifugio storico in legno circondato dai prati ai piedi della cresta. Sosta sacrosanta per una ciorbă calda, una zuppa di fagioli e un tè fumante al sole.'
    },
    {
      x: 305, y: 28,
      titolo: 'Piatra Mică · 1.816 m',
      testo: 'Il punto più alto del giro: panorama aperto sulla grande cresta calcarea bianca e sui Monti Bucegi. È facoltativo: chi preferisce resta al sole al rifugio.'
    },
    {
      x: 440, y: 102,
      titolo: 'Villaggio di Măgura · 1.000 m',
      testo: 'Discesa morbida fra pascoli fioriti, covoni di fieno e casette in legno con la luce dorata del pomeriggio su tutta la catena dei Carpazi.'
    }
  ];
  const profiloHalo = $('#profiloHalo');
  const piTitolo = $('#piTitolo');
  const piTesto = $('#piTesto');
  const trekPts = $$('.profilo .tappa');

  function selezionaTrek(idx) {
    const t = TAPPE_TREK[idx];
    if (!t) return;
    piTitolo.textContent = t.titolo;
    piTesto.textContent = t.testo;
    trekPts.forEach((g, i) => g.classList.toggle('attivo', i === idx));
    if (ok) gsap.to(profiloHalo, { attr: { cx: t.x, cy: t.y }, duration: .45, ease: 'power3.out' });
    else { profiloHalo.setAttribute('cx', t.x); profiloHalo.setAttribute('cy', t.y); }
  }
  trekPts.forEach(g => {
    const idx = Number(g.dataset.pt);
    g.addEventListener('click', () => selezionaTrek(idx));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selezionaTrek(idx); } });
  });

  /* ---------- MAPPA INTERATTIVA SINCRONIZZATA ---------- */
  const MAPPA_TAPPE = [
    { x: 279.9, y: 213.8, badge: 'Bucarest Otopeni (OTP) · Ritiro auto a nord della città' },
    { x: 213.1, y: 76.5, badge: 'Sinaia · 1h30 da OTP · Castello Reale di Peleș' },
    { x: 220.3, y: 24.2, badge: 'Brașov · La nostra base · 2 notti nel centro storico' },
    { x: 174.6, y: 47.6, badge: 'Zărnești · 35 min da Brașov · Parco Piatra Craiului' }
  ];
  const mappaHalo = $('#mappaHalo');
  const mappaBadge = $('#mappaBadge');
  const tappeLi = $$('#tappeLista li');
  const pinEls = $$('.mappa .pin');

  function selezionaMappa(idx) {
    const m = MAPPA_TAPPE[idx];
    if (!m) return;
    mappaBadge.textContent = m.badge;
    tappeLi.forEach((li, i) => li.classList.toggle('attiva', i === idx));
    if (ok) gsap.to(mappaHalo, { attr: { cx: m.x, cy: m.y }, duration: .45, ease: 'power3.out' });
    else { mappaHalo.setAttribute('cx', m.x); mappaHalo.setAttribute('cy', m.y); }
  }
  [...tappeLi, ...pinEls].forEach(el => {
    const idx = Number(el.dataset.i);
    el.addEventListener('click', () => selezionaMappa(idx));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selezionaMappa(idx); } });
  });

  /* ---------- CARTOLINE POLAROID 3D FLIP ---------- */
  $$('.pol-wrap').forEach(card => {
    const toggle = () => {
      card.classList.toggle('girata');
      if (navigator.vibrate) navigator.vibrate(10);
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  const striscia = $('#striscia');
  const prevBtn = $('#galPrev');
  const nextBtn = $('#galNext');
  if (prevBtn && nextBtn && striscia) {
    prevBtn.addEventListener('click', () => striscia.scrollBy({ left: -330, behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => striscia.scrollBy({ left: 330, behavior: 'smooth' }));
  }

  /* ---------- ZAINO CON BARRA PROGRESSO ---------- */
  const CHIAVE = 'marghe60_zaino_v2';
  let salvato = {};
  try { salvato = JSON.parse(localStorage.getItem(CHIAVE) || '{}'); } catch (e) {}
  const caselle = $$('#lista input');
  const conta = $('#conta');
  const zainoFill = $('#zainoFill');
  let eraCompleto = false;

  function aggiorna(festeggia) {
    let n = 0;
    caselle.forEach(c => { if (c.checked) n++; salvato[c.dataset.id] = c.checked; });
    conta.textContent = n === caselle.length ? 'Tutto pronto, si parte!' : `${n} di ${caselle.length}`;
    if (zainoFill) zainoFill.style.width = `${(n / caselle.length) * 100}%`;
    try { localStorage.setItem(CHIAVE, JSON.stringify(salvato)); } catch (e) {}
    if (festeggia && n === caselle.length && !eraCompleto) {
      coriandoli(110);
    }
    eraCompleto = n === caselle.length;
  }
  caselle.forEach(c => {
    c.checked = !!salvato[c.dataset.id];
    c.addEventListener('change', () => aggiorna(true));
  });
  aggiorna(false);

  /* ---------- GRAN FINALE: SPEGNI LA CANDELINA + DESIDERIO ---------- */
  const candelina = $('#candelina');
  const desiderioHint = $('#desiderioHint');
  const btnCoriandoli = $('#coriandoli');
  let desiderioEspresso = false;

  function esprimiDesiderio() {
    if (!desiderioEspresso) {
      desiderioEspresso = true;
      candelina.classList.add('spenta');
      desiderioHint.textContent = 'Desiderio espresso · Ci vediamo in Transilvania!';
      btnCoriandoli.textContent = 'Festeggia ancora';
      if (navigator.vibrate) navigator.vibrate([25, 40, 35]);
      coriandoli(200, innerWidth / 2, innerHeight * 0.48);
      setTimeout(() => coriandoli(90, innerWidth * 0.25, innerHeight * 0.52), 280);
      setTimeout(() => coriandoli(90, innerWidth * 0.75, innerHeight * 0.52), 460);
    } else {
      if (navigator.vibrate) navigator.vibrate(25);
      coriandoli(160, innerWidth / 2, innerHeight * 0.52);
    }
  }
  candelina.addEventListener('click', esprimiDesiderio);
  btnCoriandoli.addEventListener('click', esprimiDesiderio);

  /* ---------- GSAP SCROLLYTELLING ---------- */
  if (!ok) {
    document.documentElement.classList.add('statico');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Parole della lettera con accenti caldi sulle parole affettive
  const par = $('#parole');
  const paroleCalde = new Set(['Marti,', 'Marco', 'Matte,', 'Carpazi', 'tutto', 'per', 'te.']);
  par.innerHTML = par.textContent.trim().split(/\s+/).map(w =>
    `<span class="p${paroleCalde.has(w) ? ' caldo' : ''}">${w}</span>`
  ).join(' ');

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {

    // Barra di avanzamento
    gsap.to('#barra', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

    // Hero: la foto si sfoca e si avvicina mentre scendi
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .6 } })
      .to('.hero .sfocata', { opacity: 1, scale: 1.2, ease: 'none' }, 0)
      .to('.hero .nitida', { scale: 1.2, ease: 'none' }, 0)
      .to('.hero-testo', { y: -140, opacity: 0, ease: 'power1.in' }, 0)
      .to('.scorri', { opacity: 0, duration: .2 }, 0);

    // La lettera si accende parola per parola + cresta montana si disegna sotto
    const cresta = $('#crestaTratto');
    const LC = cresta.getTotalLength();
    gsap.set(cresta, { strokeDasharray: LC, strokeDashoffset: LC });
    const tlLet = gsap.timeline({
      scrollTrigger: { trigger: '.lettera', start: 'top 38%', end: 'bottom 95%', scrub: .4 }
    });
    tlLet.to('#parole .p', { opacity: 1, ease: 'none', stagger: .09 }, 0)
         .to(cresta, { strokeDashoffset: 0, ease: 'none', duration: .9 }, '>-0.4');

    // Il volo
    const arco = $('#arcoPieno');
    const L = arco.getTotalLength();
    gsap.set(arco, { strokeDasharray: L, strokeDashoffset: L });
    const tlVolo = gsap.timeline({ scrollTrigger: { trigger: '.rotta', start: 'top 85%', end: 'bottom 35%', scrub: .5 } });
    tlVolo.to(arco, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
    if (window.MotionPathPlugin) {
      tlVolo.to('#aereo', { ease: 'none', motionPath: { path: '#arco', align: '#arco', alignOrigin: [.5, .5], autoRotate: true } }, 0);
      tlVolo.progress(.001).progress(0);
    }
    gsap.from('.volo h2, .volo .etichetta', { y: 36, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.volo', start: 'top 76%', once: true } });
    gsap.from('.carta-imbarco', { rotationX: -32, y: 44, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.bp-stage', start: 'top 88%', once: true } });

    // I tre giorni (singolo timeline pulito per evitare conflitti di transform)
    $$('.giorno').forEach(g => {
      const schede = $('.schede', g);
      gsap.timeline({ scrollTrigger: { trigger: schede, start: 'top bottom', end: 'top 18%', scrub: .45 } })
        .to($('.sfocata', g), { opacity: 1, scale: 1.14, ease: 'none' }, 0)
        .to($('.nitida', g), { scale: 1.14, ease: 'none' }, 0)
        .to($('.giorno-titolo', g), { y: -80, opacity: 0, ease: 'power1.in' }, 0);
      gsap.from($$('.g-nome, h2', $('.giorno-titolo', g)), {
        y: 44, opacity: 0, duration: .95, stagger: .1, ease: 'power3.out',
        scrollTrigger: { trigger: g, start: 'top 62%', once: true }
      });
      $$('.scheda', g).forEach((s, i) => {
        gsap.from(s, {
          y: 48, opacity: 0, rotation: i % 2 ? 1.8 : -1.8, scale: .97, duration: .75, ease: 'power3.out',
          scrollTrigger: { trigger: s, start: 'top 92%', once: true }
        });
      });
    });

    // Il cammino
    gsap.fromTo('.cammino-sfondo', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.cammino', start: 'top bottom', end: 'bottom top', scrub: .4 } });
    gsap.from('.cammino h2, .cammino .etichetta', { y: 36, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.cammino', start: 'top 75%', once: true } });
    $$('.numeri b').forEach(b => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: +b.dataset.n, duration: 1.5, ease: 'power2.out',
        onUpdate: () => { b.textContent = Math.round(obj.v).toLocaleString('it-IT'); },
        scrollTrigger: { trigger: '.numeri', start: 'top 86%', once: true }
      });
    });

    const linea = $('#profiloLinea');
    const LP = linea.getTotalLength();
    gsap.set(linea, { strokeDasharray: LP, strokeDashoffset: LP });
    const tappe = $$('.profilo .tappa');
    gsap.set(tappe, { opacity: 0, y: 12 });
    gsap.set(profiloHalo, { opacity: 0 });
    const tlP = gsap.timeline({ scrollTrigger: { trigger: '.profilo', start: 'top 85%', end: 'bottom 45%', scrub: .5 } });
    tlP.to(linea, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
       .from('#profiloArea', { opacity: 0, ease: 'none', duration: 1 }, 0);
    [.05, .3, .55, .85].forEach((t, i) => tlP.to(tappe[i], { opacity: 1, y: 0, duration: .12 }, t));
    tlP.to(profiloHalo, { opacity: 1, duration: .14 }, .55);
    gsap.from('.cammino-nota', { opacity: 0, y: 18, duration: .8, scrollTrigger: { trigger: '.cammino-nota', start: 'top 92%', once: true } });

    // La mappa: strada che si disegna
    const strada = $('#strada');
    const LS = strada.getTotalLength();
    gsap.set(strada, { strokeDasharray: LS, strokeDashoffset: LS });
    const pins = $$('.mappa .pin');
    gsap.set(pins, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    gsap.set(mappaHalo, { opacity: 0 });
    const tlM = gsap.timeline({ scrollTrigger: { trigger: '.mappa-quadro', start: 'top 84%', end: 'bottom 45%', scrub: .5 } });
    tlM.to(pins[0], { opacity: 1, scale: 1, duration: .08 }, 0)
       .to(strada, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
       .to(pins[1], { opacity: 1, scale: 1, duration: .08 }, .42)
       .to(pins[2], { opacity: 1, scale: 1, duration: .08 }, .78)
       .to(mappaHalo, { opacity: 1, duration: .12 }, .78)
       .to(pins[3], { opacity: 1, scale: 1, duration: .08 }, .95);
    gsap.from('.mappa h2, .mappa .etichetta', { y: 34, opacity: 0, duration: .85, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.mappa', start: 'top 82%', once: true } });
    gsap.set('.tappe li', { opacity: 0, x: -20 });
    ScrollTrigger.batch('.tappe li', { start: 'top 94%', once: true, onEnter: els => gsap.to(els, { x: 0, opacity: 1, stagger: .08, duration: .55, ease: 'power3.out' }) });

    // Galleria cartoline a ventaglio
    gsap.from('.galleria h2, .galleria .etichetta, .suggerimento', { y: 34, opacity: 0, duration: .85, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.galleria', start: 'top 84%', once: true } });
    gsap.from('.pol-wrap', { x: 90, y: 24, opacity: 0, duration: .8, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.striscia', start: 'top 90%', once: true } });

    // Zaino (pre-hidden per zero flash)
    gsap.from('.zaino h2, .zaino .etichetta, .zaino-intro', { y: 34, opacity: 0, duration: .85, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.zaino', start: 'top 82%', once: true } });
    gsap.set('.lista li', { opacity: 0, y: 16 });
    ScrollTrigger.batch('.lista li', { start: 'top 94%', once: true, onEnter: els => gsap.to(els, { y: 0, opacity: 1, stagger: .06, duration: .45, ease: 'power2.out' }) });

    // Finale: foto da sfocata torna nitida + candelina appare subito all'ingresso
    gsap.timeline({ scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'top top', scrub: .45 } })
      .fromTo('.finale .sfocata', { opacity: 1 }, { opacity: 0, ease: 'none' }, 0)
      .fromTo('.finale .nitida', { scale: 1.18 }, { scale: 1, ease: 'none' }, 0);
    gsap.from('.candelina, .desiderio-hint', { opacity: 0, y: 20, duration: .85, stagger: .1, scrollTrigger: { trigger: '.finale', start: 'top 65%', once: true } });
    gsap.from('.finale h2 .riga > span', { yPercent: 115, duration: 1.15, stagger: .14, ease: 'power4.out', scrollTrigger: { trigger: '.finale', start: 'top 60%', once: true } });
    gsap.from('.firma, .coriandoli', { opacity: 0, y: 22, duration: .9, stagger: .12, delay: .25, scrollTrigger: { trigger: '.finale', start: 'top 60%', once: true } });
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    document.documentElement.classList.add('statico');
  });

  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
