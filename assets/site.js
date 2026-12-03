(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ok = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------- crediti foto ---------- */
  const CREDITI = [
    ['Măgura e il Piatra Craiului', 'Marek Ślusarczyk (Tupungato)', 'CC BY 3.0'],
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

  /* ---------- zaino ---------- */
  const CHIAVE = 'marghe60_zaino_v2';
  let salvato = {};
  try { salvato = JSON.parse(localStorage.getItem(CHIAVE) || '{}'); } catch (e) {}
  const caselle = $$('#lista input');
  const conta = $('#conta');
  let eraCompleto = false;
  function aggiorna(festeggia) {
    let n = 0;
    caselle.forEach(c => { if (c.checked) n++; salvato[c.dataset.id] = c.checked; });
    conta.textContent = n === caselle.length ? 'Tutto pronto, si parte.' : `${n} di ${caselle.length}`;
    try { localStorage.setItem(CHIAVE, JSON.stringify(salvato)); } catch (e) {}
    if (festeggia && n === caselle.length && !eraCompleto) coriandoli(90);
    eraCompleto = n === caselle.length;
  }
  caselle.forEach(c => { c.checked = !!salvato[c.dataset.id]; c.addEventListener('change', () => aggiorna(true)); });
  aggiorna(false);

  /* ---------- coriandoli ---------- */
  const tela = $('#festa');
  const ctx = tela.getContext('2d');
  let pezzi = [], gira = false;
  const COLORI = ['#e3c47a', '#a3202c', '#f5efe3', '#c9a24a', '#e46a70', '#6b4a7a'];
  function misura() { const d = Math.min(devicePixelRatio || 1, 2); tela.width = innerWidth * d; tela.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  misura(); addEventListener('resize', misura);
  function coriandoli(n = 160) {
    if (calmo) return;
    for (let i = 0; i < n; i++) {
      pezzi.push({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .62, vx: (Math.random() - .5) * 14, vy: -Math.random() * 16 - 7,
        r: Math.random() * Math.PI, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 6, h: 9 + Math.random() * 9, c: COLORI[i % COLORI.length], t: 0 });
    }
    if (!gira) { gira = true; requestAnimationFrame(passo); }
  }
  function passo() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pezzi.forEach(p => {
      p.t++; p.vy += .38; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.t * .12));
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    pezzi = pezzi.filter(p => p.y < innerHeight + 40);
    if (pezzi.length) requestAnimationFrame(passo); else { gira = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  $('#coriandoli').addEventListener('click', () => { coriandoli(180); if (navigator.vibrate) navigator.vibrate(30); });

  /* ---------- il pacco ---------- */
  const regalo = $('#regalo');
  function sblocca() {
    document.body.classList.remove('chiuso');
    regalo.style.display = 'none';
    if (ok) ScrollTrigger.refresh();
  }
  $('#apri').addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(15);
    if (!ok || calmo) {
      regalo.style.transition = 'opacity .6s'; regalo.style.opacity = '0';
      setTimeout(sblocca, 600); return;
    }
    const tl = gsap.timeline({ onComplete: sblocca });
    tl.to('.apri', { opacity: 0, y: 20, duration: .3 })
      .to('.cartellino', { y: 260, rotation: 40, opacity: 0, duration: .7, ease: 'power2.in' }, 0)
      .to('.fiocco', { scale: 1.25, opacity: 0, duration: .55, ease: 'back.in(2)' }, .1)
      .to('.nastro.h', { xPercent: 105, duration: .7, ease: 'power3.inOut' }, .35)
      .to('.nastro.v', { yPercent: -105, duration: .7, ease: 'power3.inOut' }, .45)
      .to('.carta.sx', { xPercent: -102, duration: 1.1, ease: 'power4.inOut' }, .8)
      .to('.carta.dx', { xPercent: 102, duration: 1.1, ease: 'power4.inOut' }, .8)
      .from('.hero .sfondo', { scale: 1.22, duration: 2.6, ease: 'power3.out' }, .8)
      .from('.hero h1 .riga > span', { yPercent: 115, duration: 1.2, stagger: .14, ease: 'power4.out' }, 1.4)
      .from('.hero .occhiello, .hero .sotto, .scorri', { opacity: 0, y: 20, duration: .9, stagger: .12 }, 1.8)
      .add(() => { document.body.classList.remove('chiuso'); }, 1.6);
  });

  if (!ok) { document.documentElement.classList.add('statico'); return; }

  /* ---------- animazioni allo scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // parole della lettera
  const par = $('#parole');
  par.innerHTML = par.textContent.trim().split(/\s+/).map(w => `<span class="p">${w}</span>`).join(' ');

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {

    // barra di avanzamento
    gsap.to('#barra', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

    // hero: la foto si sfoca e si avvicina mentre scendi
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .6 } })
      .to('.hero .sfocata', { opacity: 1, scale: 1.2, ease: 'none' }, 0)
      .to('.hero .nitida', { scale: 1.2, ease: 'none' }, 0)
      .to('.hero-testo', { y: -140, opacity: 0, ease: 'power1.in' }, 0)
      .to('.scorri', { opacity: 0, duration: .2 }, 0);

    // la lettera si accende parola per parola
    gsap.to('#parole .p', { opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: '.lettera', start: 'top 20%', end: 'bottom 90%', scrub: .5 } });

    // il volo
    const arco = $('#arcoPieno');
    const L = arco.getTotalLength();
    gsap.set(arco, { strokeDasharray: L, strokeDashoffset: L });
    const tlVolo = gsap.timeline({ scrollTrigger: { trigger: '.rotta', start: 'top 85%', end: 'bottom 35%', scrub: .8 } });
    tlVolo.to(arco, { strokeDashoffset: 0, ease: 'none' }, 0);
    if (window.MotionPathPlugin) {
      tlVolo.to('#aereo', { ease: 'none', motionPath: { path: '#arco', align: '#arco', alignOrigin: [.5, .5], autoRotate: true } }, 0);
      tlVolo.progress(.001).progress(0);
    }
    gsap.from('.volo h2, .volo .etichetta', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.volo', start: 'top 70%' } });
    gsap.from('.carta-imbarco', { rotationX: -70, y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', transformPerspective: 900,
      scrollTrigger: { trigger: '.carta-imbarco', start: 'top 88%' } });

    // i tre giorni: la foto resta ferma e si sfoca mentre le schede salgono
    $$('.giorno').forEach(g => {
      const schede = $('.schede', g);
      gsap.timeline({ scrollTrigger: { trigger: schede, start: 'top bottom', end: 'top 20%', scrub: .6 } })
        .to($('.sfocata', g), { opacity: 1, scale: 1.18, ease: 'none' }, 0)
        .to($('.nitida', g), { scale: 1.18, ease: 'none' }, 0)
        .to($('.giorno-titolo', g), { y: -90, opacity: 0, ease: 'power1.in' }, 0);
      gsap.from($$('.g-nome, h2', $('.giorno-titolo', g)), { y: 50, opacity: 0, duration: 1.1, stagger: .12, ease: 'power3.out',
        scrollTrigger: { trigger: g, start: 'top 55%' } });
      gsap.fromTo($('.nitida', g), { yPercent: -6 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'top top', scrub: true } });
      $$('.scheda', g).forEach((s, i) => {
        gsap.from(s, { y: 70, opacity: 0, rotation: i % 2 ? 2.5 : -2.5, scale: .94, duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: s, start: 'top 92%', toggleActions: 'play none none reverse' } });
      });
    });

    // il cammino
    gsap.fromTo('.cammino-sfondo', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.cammino', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.cammino h2, .cammino .etichetta', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.cammino', start: 'top 70%' } });
    $$('.numeri b').forEach(b => {
      const obj = { v: 0 };
      gsap.to(obj, { v: +b.dataset.n, duration: 1.8, ease: 'power2.out', onUpdate: () => { b.textContent = Math.round(obj.v).toLocaleString('it-IT'); },
        scrollTrigger: { trigger: '.numeri', start: 'top 85%' } });
    });
    const linea = $('#profiloLinea');
    const LP = linea.getTotalLength();
    gsap.set(linea, { strokeDasharray: LP, strokeDashoffset: LP });
    const tappe = $$('.profilo .tappa');
    gsap.set(tappe, { opacity: 0, y: 12 });
    const tlP = gsap.timeline({ scrollTrigger: { trigger: '.profilo', start: 'top 85%', end: 'bottom 45%', scrub: .7 } });
    tlP.to(linea, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
       .from('#profiloArea', { opacity: 0, ease: 'none', duration: 1 }, 0);
    [.05, .3, .55, .85].forEach((t, i) => tlP.to(tappe[i], { opacity: 1, y: 0, duration: .12 }, t));
    gsap.from('.cammino-nota', { opacity: 0, y: 20, duration: .9, scrollTrigger: { trigger: '.cammino-nota', start: 'top 92%' } });

    // la mappa: la strada si disegna
    const strada = $('#strada');
    const LS = strada.getTotalLength();
    gsap.set(strada, { strokeDasharray: LS, strokeDashoffset: LS });
    const pins = $$('.pin');
    gsap.set(pins, { opacity: 0, scale: 0, transformOrigin: 'center center' });
    const tlM = gsap.timeline({ scrollTrigger: { trigger: '.mappa-quadro', start: 'top 80%', end: 'bottom 40%', scrub: .7 } });
    tlM.to(pins[0], { opacity: 1, scale: 1, duration: .08 }, 0)
       .to(strada, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
       .to(pins[1], { opacity: 1, scale: 1, duration: .08 }, .42)
       .to(pins[2], { opacity: 1, scale: 1, duration: .08 }, .78)
       .to(pins[3], { opacity: 1, scale: 1, duration: .08 }, .97);
    gsap.from('.mappa h2, .mappa .etichetta', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.mappa', start: 'top 70%' } });
    ScrollTrigger.batch('.tappe li', { start: 'top 92%', onEnter: els => gsap.from(els, { x: -30, opacity: 0, stagger: .1, duration: .7, ease: 'power3.out' }) });

    // galleria a ventaglio
    gsap.from('.galleria h2, .galleria .etichetta, .suggerimento', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.galleria', start: 'top 70%' } });
    gsap.from('.pol', { x: 160, y: 40, rotation: 12, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.striscia', start: 'top 80%' } });

    // zaino
    gsap.from('.zaino h2, .zaino .etichetta, .zaino-intro', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.zaino', start: 'top 70%' } });
    ScrollTrigger.batch('.lista li', { start: 'top 94%', onEnter: els => gsap.from(els, { y: 24, opacity: 0, stagger: .08, duration: .6, ease: 'power2.out' }) });

    // finale: qui la foto fa il contrario, da sfocata torna nitida
    gsap.timeline({ scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'top top', scrub: .6 } })
      .fromTo('.finale .sfocata', { opacity: 1 }, { opacity: 0, ease: 'none' }, 0)
      .fromTo('.finale .nitida', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0);
    gsap.from('.finale h2 .riga > span', { yPercent: 115, duration: 1.3, stagger: .16, ease: 'power4.out', scrollTrigger: { trigger: '.finale', start: 'top 25%' } });
    gsap.from('.firma, .coriandoli', { opacity: 0, y: 24, duration: 1, stagger: .15, delay: .5, scrollTrigger: { trigger: '.finale', start: 'top 25%' } });
    ScrollTrigger.create({ trigger: '.finale', start: 'top 10%', once: true, onEnter: () => setTimeout(() => coriandoli(140), 900) });
  });

  mm.add('(prefers-reduced-motion: reduce)', () => { document.documentElement.classList.add('statico'); });

  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
