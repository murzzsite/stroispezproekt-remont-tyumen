const LEAD_ENDPOINT = 'https://lead-relay.leestygpt.workers.dev/lead/G7U2RF8X4H';
const TG_LINK = 'https://t.me/STROISPEZPROEKT';

(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = window.matchMedia('(hover:hover)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/[  ]/g, ' ');
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* smooth anchors */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.length <= 1) return;
    const t = $(href); if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ============ 3D stack ============ */
  const NS = 'http://www.w3.org/2000/svg';
  const TOPS = [
    /* черновые: бетон, штриховка */
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#6f6a5e" stroke-width=".7" fill="none"><path d="M0 22h100M0 48h100M0 74h100" opacity=".35"/><path d="M8 12l6 5M40 8l7 4M72 14l6 4M20 36l5 6M58 33l6 5M86 40l5 5M12 62l6 4M46 58l7 5M80 64l5 4M30 86l6 4M66 84l7 5" /></g><g fill="#8a8477"><circle cx="18" cy="30" r="1.2"/><circle cx="52" cy="22" r="1"/><circle cx="84" cy="30" r="1.3"/><circle cx="30" cy="54" r="1"/><circle cx="70" cy="52" r="1.2"/><circle cx="14" cy="78" r="1"/><circle cx="58" cy="76" r="1.3"/><circle cx="90" cy="82" r="1"/></g></svg>`,
    /* инженерия: трубы, провода, розетки */
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M6 20h46v28h40" stroke="#2F5563" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="M6 30h36v38h50" stroke="#C93F18" stroke-width="2" fill="none" stroke-dasharray="1 0"/><path d="M12 84h30v-8h46" stroke="#1A1D1B" stroke-width="1.6" fill="none"/><g fill="#FBFAF6" stroke="#1A1D1B" stroke-width="1.2"><rect x="78" y="12" width="12" height="12" rx="2"/><rect x="80" y="76" width="12" height="12" rx="2"/><circle cx="52" cy="48" r="4"/></g></svg>`,
    /* чистовая: доска пола */
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#8a6a3c" stroke-width=".9" fill="none"><path d="M0 20h100M0 40h100M0 60h100M0 80h100"/><path d="M30 0v20M70 20v20M15 40v20M55 40v20M40 60v20M80 60v20M25 80v20M65 80v20M90 0v20"/></g><g stroke="#B08B55" stroke-width=".6" opacity=".7"><path d="M6 8h18M36 12h26M74 6h14M8 30h30M80 28h14M22 50h24M62 52h28M10 70h26M50 72h30M34 90h24M72 92h20"/></g></svg>`,
    /* организация: лист-смета */
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#1A1D1B" stroke-width="1.2" fill="none"><path d="M10 18h50M10 30h74M10 42h62M10 54h70M10 66h44"/></g><g fill="none" stroke="#C93F18" stroke-width="1.8"><path d="M82 16l3 3 6-7"/><path d="M82 52l3 3 6-7"/></g><rect x="62" y="62" width="28" height="22" fill="none" stroke="#1A1D1B" stroke-width="1.4" stroke-dasharray="3 2"/></svg>`
  ];
  const LAYERS = [
    { n: 'Черновые', c: '#B8B2A4' },
    { n: 'Инженерия', c: '#8FB0BD' },
    { n: 'Чистовая', c: '#D9B98A' },
    { n: 'Организация', c: '#FBFAF6' }
  ];
  const SIDES = 7;

  function makeSlab(W, T, color, topHTML, label, mat) {
    const s = document.createElement('div');
    s.className = 'slab' + (mat ? ' slab--mat' : '');
    s.style.setProperty('--W', W + 'px');
    for (let k = 0; k < SIDES; k++) {
      const f = document.createElement('div');
      f.className = 'f s';
      f.style.setProperty('--t', (k * (T - 1) / SIDES) + 'px');
      f.style.setProperty('--c', color);
      f.style.setProperty('--k', k);
      s.appendChild(f);
    }
    const top = document.createElement('div');
    top.className = 'f top';
    top.style.setProperty('--t', T + 'px');
    top.style.setProperty('--c', color);
    top.innerHTML = (topHTML || '') + `<span class="lab">${label}</span>`;
    s.appendChild(top);
    return s;
  }

  function buildStack(host, W, T, withMat) {
    const rig = document.createElement('div');
    rig.className = 'rig';
    const sh = document.createElement('div'); sh.className = 'shadow'; sh.style.setProperty('--W', W + 'px');
    rig.appendChild(sh);
    const slabs = LAYERS.map((L, i) => {
      const s = makeSlab(W, T, L.c, TOPS[i], L.n, false);
      rig.appendChild(s);
      return s;
    });
    let mat = null;
    if (withMat) {
      mat = makeSlab(W, T, '#fff', '', 'Материалы: отдельно', true);
      mat.style.opacity = 0;
      rig.appendChild(mat);
    }
    host.appendChild(rig);
    const api = {
      rig, slabs, mat, W, T,
      layout(gap, lift, rx, rz, tx, matP) {
        slabs.forEach((s, i) => {
          const z = i * (T + gap) + (lift === i ? 14 : 0);
          s.style.setProperty('--z', z + 'px');
        });
        rig.style.setProperty('--rx', rx + 'deg');
        rig.style.setProperty('--rz', rz + 'deg');
        rig.style.transform = `translateX(${tx}px) rotateX(${rx}deg) rotateZ(${rz}deg)`;
        sh.style.transform = `translateZ(-4px) scale(${1.15 + gap / 140})`;
        sh.style.opacity = clamp(1 - gap / 140, .35, 1);
        if (mat) {
          const m = ease(clamp(matP || 0));
          mat.style.opacity = m;
          mat.style.transform = `translateX(${(W * 1.28) + (1 - m) * W * .9}px) translateZ(0)`;
        }
      }
    };
    return api;
  }

  /* hero stack */
  const heroHost = $('#heroStack');
  if (heroHost) {
    const W = Math.min(210, Math.max(150, heroHost.clientWidth * .42));
    const hs = buildStack(heroHost, W, 14, false);
    let tgtGap = 8, gap = reduce ? 44 : 8, rx = 58, rz = -38, tRx = 58, tRz = -38, over = false, vis = true, raf = 0;
    if (!hover) { const t = $('.m2tag span'); if (t) t.textContent = 'слои метра'; }
    const frame = t => {
      if (!vis) { raf = 0; return; }
      if (hover) tgtGap = over ? 70 : 12;
      else tgtGap = 14 + (Math.sin(t / 1100) + 1) * 26;
      gap += (tgtGap - gap) * .08; rx += (tRx - rx) * .08; rz += (tRz - rz) * .08;
      hs.layout(gap, -1, rx, rz + Math.sin(t / 3000) * 3, 0);
      raf = requestAnimationFrame(frame);
    };
    if (reduce) hs.layout(44, -1, 58, -38, 0);
    else {
      raf = requestAnimationFrame(frame);
      new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); }).observe(heroHost);
      if (hover) {
        const fig = $('#heroFig');
        fig.addEventListener('pointerenter', () => { over = true; });
        fig.addEventListener('pointermove', e => {
          const r = fig.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
          tRz = -38 + px * 34; tRx = 58 - py * 12;
        });
        fig.addEventListener('pointerleave', () => { over = false; tRx = 58; tRz = -38; });
      }
    }
  }

  /* pinned scene */
  const scene = $('#layers');
  const sceneHost = $('#sceneStack');
  if (scene && sceneHost) {
    const W = Math.min(230, Math.max(130, Math.min(sceneHost.clientWidth * .34, sceneHost.clientHeight * .5)));
    const ss = buildStack(sceneHost, W, 14, true);
    const steps = $$('.st', scene);
    const rdK = $('#rdK'), rdV = $('#rdV'), bar = $('#sceneBar'), hint = $('#sceneHint');
    const NAMES = ['Черновые работы', 'Инженерия', 'Чистовая отделка', 'Организация', 'Материалы: отдельно'];
    let curStep = -2;
    const mobile = () => window.innerWidth <= 980;
    const update = () => {
      const r = scene.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = clamp(-r.top / total);
      const exp = ease(clamp((p - .02) / .16));
      const gapV = reduce ? 54 : 4 + exp * (mobile() ? 30 : 60);
      const s = p < .12 ? -1 : Math.min(4, Math.floor((p - .12) / .176));
      const matP = s >= 4 ? clamp((p - .12 - .176 * 4) / .1 + .2) : 0;
      const tx = -ease(matP) * W * .62;
      ss.layout(gapV, s >= 0 && s < 4 ? s : -1, 58 - exp * 4, -38 + p * 16, tx, matP);
      if (s !== curStep) {
        curStep = s;
        steps.forEach((st, i) => st.classList.toggle('on', i === Math.max(0, s)));
        ss.slabs.forEach((sl, i) => { sl.classList.toggle('on', i === s); sl.classList.toggle('dim', s >= 0 && i !== s); });
        rdK.textContent = s < 0 ? 'один квадратный метр' : (s < 4 ? 'слой ' + (s + 1) + ' из 4' : 'в цену за м² не входит');
        rdV.textContent = s < 0 ? '1 м²' : NAMES[s];
      }
      bar.style.transform = `scaleX(${p})`;
      hint.style.opacity = p > .08 ? 0 : 1;
    };
    let tick = false;
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; update(); }); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* stairs + count */
  const stairs = $('#stairs');
  const runCount = () => $$('[data-count]', stairs).forEach(el => {
    const to = +el.dataset.count;
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const f = n => { const p = clamp((n - t0) / 1200); el.textContent = fmt(to * ease(p)); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target === stairs) runCount();
    io.unobserve(e.target);
  }), { threshold: .3 });
  stairs && io.observe(stairs);
  $('#gap') && io.observe($('#gap'));

  /* ============ calculator ============ */
  const PRICE = { s: 8500, c: 14000, p: 22000 };
  const inS = $('#aS'), inC = $('#aC'), inP = $('#aP');
  const totEl = $('#tot');
  let shownTotal = 0, rafT = 0;
  const calc = () => {
    const a = { s: +inS.value, c: +inC.value, p: +inP.value };
    $('#oS').textContent = a.s + ' м²'; $('#oC').textContent = a.c + ' м²'; $('#oP').textContent = a.p + ' м²';
    const cost = { s: a.s * PRICE.s, c: a.c * PRICE.c, p: a.p * PRICE.p };
    const total = cost.s + cost.c + cost.p, area = a.s + a.c + a.p;
    cancelAnimationFrame(rafT);
    const from = shownTotal, t0 = performance.now();
    const f = n => {
      const p = reduce ? 1 : clamp((n - t0) / 450);
      shownTotal = from + (total - from) * ease(p);
      totEl.textContent = fmt(shownTotal) + ' ₽';
      if (p < 1) rafT = requestAnimationFrame(f);
    };
    rafT = requestAnimationFrame(f);
    ['s', 'c', 'p'].forEach(k => { $(`#split [data-l=${k}]`).style.width = total ? (cost[k] / total * 100) + '%' : '0%'; });
    $('#areaTxt').textContent = 'Площадь: ' + area + ' м²';
    $('#avgTxt').textContent = area ? 'в среднем ' + fmt(total / area) + ' ₽ за м²' : 'задайте площадь';
    return { a, cost, total, area };
  };
  [inS, inC, inP].forEach(i => i.addEventListener('input', () => { $$('.presets button').forEach(b => b.classList.remove('on')); calc(); }));
  $$('.presets button').forEach(b => b.addEventListener('click', () => {
    const [s, c, p] = b.dataset.p.split(',').map(Number);
    inS.value = s; inC.value = c; inP.value = p;
    $$('.presets button').forEach(x => x.classList.toggle('on', x === b));
    calc();
  }));
  calc();

  $('#sendCalc')?.addEventListener('click', () => {
    const r = calc();
    const parts = [];
    if (r.a.s) parts.push(r.a.s + ' м² Стандарт');
    if (r.a.c) parts.push(r.a.c + ' м² Комфорт');
    if (r.a.p) parts.push(r.a.p + ' м² Премиум');
    $('#cmt').value = r.area
      ? 'Расчёт на сайте: ' + parts.join(', ') + '. Работы ориентировочно ' + fmt(r.total) + ' ₽, материалы отдельно.'
      : '';
    $('#svc').value = 'Расчёт работ по уровням';
    window.scrollTo({ top: $('#form').getBoundingClientRect().top + window.scrollY - 60, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => $('#leadForm [name=name]').focus({ preventScroll: true }), reduce ? 0 : 700);
  });

  /* ============ checklist ============ */
  const boxes = $$('#checkList input');
  const ringC = $('#ringC'), ringN = $('#ringN'), done = $('#checkDone');
  const upd = () => {
    const n = boxes.filter(b => b.checked).length;
    ringC.style.strokeDashoffset = 113.1 * (1 - n / boxes.length);
    ringN.textContent = n + '/' + boxes.length;
    done.hidden = n !== boxes.length;
  };
  boxes.forEach(b => b.addEventListener('change', upd));

  /* ============ form ============ */
  const form = $('#leadForm');
  form && form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]'), orig = btn.textContent, msg = $('#msg');
    const payload = {}; new FormData(form).forEach((v, k) => { payload[k] = v; });
    if (payload._gotcha) return;
    msg.textContent = '';
    if (!payload.name.trim() || !payload.contact.trim()) { msg.textContent = 'Укажите имя и телефон или Telegram.'; return; }
    if (!form.consent.checked) { msg.textContent = 'Отметьте согласие на обработку персональных данных.'; return; }
    payload.phone = payload.contact;
    payload.comment = 'Нужно: ' + payload.service + (payload.comment ? '. ' + payload.comment : '');
    delete payload.consent;
    const tgText = 'Заявка с сайта. Имя: ' + payload.name + '. Контакт: ' + payload.contact + '. ' + payload.comment;
    const tgLink = TG_LINK + '?text=' + encodeURIComponent(tgText);
    btn.disabled = true; btn.textContent = 'Отправляем...';
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      msg.textContent = 'Заявка отправлена. Скоро свяжусь.'; form.reset();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Заявка не ушла автоматически. Отправьте её одним касанием в Telegram: ';
      const a = document.createElement('a'); a.href = tgLink; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'отправить в Telegram';
      msg.append(a, '. Текст уже готов, останется нажать «Отправить».');
    } finally {
      clearTimeout(timer); btn.disabled = false; btn.textContent = orig;
    }
  });
})();
