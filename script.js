/* ==========================================================
   Ресурс поруч — спільний скрипт
   Шапка, меню, пошук, анімації банерів, завантаження фото
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Сторінки сайту (єдине джерело правди) ---------- */
  const PAGES = [
    { key: 'home',          href: 'index.html',          title: 'Головна',                         kw: 'ресурс поруч підтримка викладач студент' },
    { key: 'basic',         href: 'basic-ph.html',       title: 'Про модель BASIC Ph',             kw: 'модель lahad leykin шість сфер ментальне здоров’я' },
    { key: 'physical',      href: 'physical.html',       title: 'Physiology — Тіло',                 kw: 'тіло сон харчування рух спорт', group: 'basic', icon: 'dumbbell', short: 'Тіло' },
    { key: 'belief',        href: 'belief-values.html',  title: 'Belief & Values — Віра і цінності', kw: 'віра цінності духовність місія', group: 'basic', icon: 'lotus', short: 'Віра і цінності' },
    { key: 'affect',        href: 'affect.html',         title: 'Affect — Емоції та почуття',      kw: 'емоції почуття баланс', group: 'basic', icon: 'heart', short: 'Емоції та почуття' },
    { key: 'socialization', href: 'socialization.html',  title: 'Socialization — Соціальні зв’язки', kw: 'соціальні зв’язки підтримка друзі', group: 'basic', icon: 'people', short: 'Соціальні зв’язки' },
    { key: 'imagination',   href: 'imagination.html',    title: 'Imagination — Уява',              kw: 'уява творчість мистецтво хобі', group: 'basic', icon: 'star', short: 'Уява' },
    { key: 'cognition',     href: 'cognition.html',      title: 'Cognition — Розум і пізнання',    kw: 'розум пізнання знання навчання', group: 'basic', icon: 'brain', short: 'Розум і пізнання' },
    { key: 'publications',  href: 'publications.html',   title: 'Публікації',                      kw: 'статті поради матеріали конференції' },
    { key: 'authors',       href: 'authors.html',        title: 'Про авторів',                     kw: 'автори команда контакти пошта телефон зв’язок' }
  ];

  /* ---------- Іконки (stroke, viewBox 24) ---------- */
  const ICONS = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    lotus: '<path d="M12 20c-3.2-1-5.2-3.8-5.2-7 2.2 0 4.2 1.1 5.2 3 1-1.9 3-3 5.2-3 0 3.2-2 6-5.2 7z"/><path d="M12 16c-1.6-2.2-1.6-5.4 0-9.5 1.6 4.1 1.6 7.3 0 9.5z"/>',
    brain: '<path d="M9.5 4.5A2.8 2.8 0 0 0 6.8 7 3 3 0 0 0 5 12a3 3 0 0 0 1.5 4.6 2.8 2.8 0 0 0 5.5.9V5.2a2.8 2.8 0 0 0-2.5-.7z"/><path d="M14.5 4.5A2.8 2.8 0 0 1 17.2 7 3 3 0 0 1 19 12a3 3 0 0 1-1.5 4.6 2.8 2.8 0 0 1-5.5.9"/><path d="M9 10h1.5M13.5 10H15M9 14h1.5M13.5 14H15"/>',
    people: '<path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-3 2.7-5 6-5s6 2 6 5M16.5 11a2.5 2.5 0 1 0 0-5M17.5 14c2.2.3 3.5 2 3.5 4"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19c3-5 6-8 10-10"/>',
    puzzle: '<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a4 4 0 0 0 4-4c0-5-4.5-10-9-10z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    smile: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><path d="M8.5 14c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2M9 9.5h.01M15 9.5h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    model: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7"/>',
    news: '<path d="M5 4h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 8h6M9 12h6M9 16h3"/>'
  };
  const svg = (name, cls = '') =>
    `<svg viewBox="0 0 24 24" ${cls ? `class="${cls}"` : ''} aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------- Фото для банерів ----------
     Скрипт пробує адреси по черзі: спочатку ваш локальний файл у папці images/,
     потім віддалений. Якщо нічого не завантажилось — показується запасна ілюстрація.
     Щоб замінити фото — покладіть файл у images/ з цією ж назвою або додайте URL у масив. */
  const PX = (id, w = 1500) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const PHOTOS = {
    home:          ['images/home.jpg'],
    physical:      ['images/physical.jpg'],
    belief:        ['images/belief-values.jpg', PX(3114925)],
    affect:        ['images/affect.jpg'],
    socialization: ['images/socialization.jpg'],
    imagination:   ['images/imagination.jpg', PX(3922244)],
    cognition:     ['images/cognition.jpg'],
    publications:  ['images/publications.jpg', PX(32426695)],
    authors:       ['images/contacts.jpg', PX(32426694)]
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pageKey = document.body.dataset.page || 'home';
  const group = (PAGES.find(p => p.key === pageKey) || {}).group;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Шапка, пошук, меню ---------- */
  function buildHeader() {
    const existing = $('.topbar');
    if (existing) { wireHeader(existing, $('#drawer')); return; }
    const isActive = k => k === pageKey;
    const sub = PAGES.filter(p => p.group === 'basic').map(p =>
      `<a href="${p.href}" class="${isActive(p.key) ? 'is-active' : ''}">${svg(p.icon)}<span>${p.title.split(' — ')[0]}<small>${p.short}</small></span></a>`
    ).join('');

    const header = document.createElement('header');
    header.className = 'topbar';
    header.innerHTML = `
      <div class="topbar__inner">
        <a class="brand" href="index.html" aria-label="Ресурс поруч — на головну">
          <svg class="brand__logo" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g class="pulse"><path d="M24 41C10 32 5 22 9 14.500c3-5.500 10.500-5.500 15 .5 4.500-6 12-6 15-.5C43 22 38 32 24 41z"/></g>
            <path d="M24 35V23"/><path d="M24 29c-4.500-.5-6.500-3.500-6.500-7 4.500 0 6.500 3 6.500 7zM24 26c3.500-.5 5.500-2.800 5.500-6-3.500 0-5.500 2.400-5.500 6z"/>
          </svg>
          <span class="brand__text"><strong>Ресурс поруч</strong><small>Кейс психологічної підтримки викладача і студента</small></span>
        </a>
        <nav class="mainnav" aria-label="Основна навігація">
          <a class="navlink ${isActive('home') ? 'is-active' : ''}" href="index.html">Головна</a>
          <a class="navlink ${isActive('basic') ? 'is-active' : ''}" href="basic-ph.html">Про модель</a>
          <div class="has-sub">
            <button class="navlink ${group ? 'is-active' : ''}" type="button" aria-haspopup="true" aria-expanded="false">BASIC Ph
              <svg viewBox="0 0 12 12"><path d="m2 4 4 4 4-4"/></svg></button>
            <div class="sub">${sub}</div>
          </div>
          <a class="navlink ${isActive('publications') ? 'is-active' : ''}" href="publications.html">Публікації</a>
          <a class="navlink ${isActive('authors') ? 'is-active' : ''}" href="authors.html">Про авторів</a>
        </nav>
        <div class="topbar__actions">
          <button class="icon-btn" type="button" data-action="search" aria-label="Пошук" aria-expanded="false">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></svg>
          </button>
          <button class="icon-btn" type="button" data-action="menu" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer">
            <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
      <div class="search-panel" id="search-panel">
        <div class="search-box">
          <input type="search" placeholder="Пошук по сайту…" aria-label="Пошук по сайту" autocomplete="off">
          <ul></ul>
        </div>
      </div>`;

    const drawer = document.createElement('div');
    drawer.className = 'drawer';
    drawer.id = 'drawer';
    drawer.setAttribute('aria-hidden', 'true');
    let n = 0;
    const link = p => `<a href="${p.href}" style="--n:${n++}" class="${isActive(p.key) ? 'is-active' : ''}">${svg(p.icon || (p.key === 'home' ? 'home' : p.key === 'basic' ? 'model' : p.key === 'publications' ? 'news' : 'mail'))}${p.title}</a>`;
    drawer.innerHTML = `
      <div class="drawer__overlay" data-close></div>
      <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню">
        <div class="drawer__head"><span>Меню</span>
          <button class="icon-btn" type="button" data-close aria-label="Закрити меню"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <h3>Сайт</h3>
        <nav>${PAGES.filter(p => ['home', 'basic'].includes(p.key)).map(link).join('')}</nav>
        <h3>Шість сфер BASIC Ph</h3>
        <nav>${PAGES.filter(p => p.group === 'basic').map(link).join('')}</nav>
        <h3>Ще</h3>
        <nav>${PAGES.filter(p => ['publications', 'authors'].includes(p.key)).map(link).join('')}</nav>
      </aside>`;

    document.body.prepend(drawer);
    document.body.prepend(header);
    wireHeader(header, drawer);
  }

  function wireHeader(header, drawer) {
    // Підсвітка шапки при прокрутці
    const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    // Випадаюче меню BASIC Ph
    const sub = $('.has-sub', header);
    const subBtn = $('button', sub);
    subBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = sub.classList.toggle('open');
      subBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', e => {
      if (!sub.contains(e.target)) { sub.classList.remove('open'); subBtn.setAttribute('aria-expanded', 'false'); }
    });

    // Пошук
    const panel = $('#search-panel', header);
    const searchBtn = $('[data-action="search"]', header);
    const input = $('input', panel);
    const list = $('ul', panel);
    const render = q => {
      q = q.trim().toLowerCase();
      const found = PAGES.filter(p => !q || (p.title + ' ' + p.kw).toLowerCase().includes(q));
      list.innerHTML = found.length
        ? found.map(p => `<li><a href="${p.href}">${p.title}</a></li>`).join('')
        : '<li class="muted">Нічого не знайдено</li>';
    };
    render('');
    input.addEventListener('input', () => render(input.value));
    searchBtn.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      searchBtn.setAttribute('aria-expanded', open);
      if (open) setTimeout(() => input.focus(), 250);
    });

    // Бокове меню
    const menuBtn = $('[data-action="menu"]', header);
    const setDrawer = open => {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', !open);
      menuBtn.setAttribute('aria-expanded', open);
      document.body.classList.toggle('menu-open', open);
    };
    menuBtn.addEventListener('click', () => setDrawer(true));
    $$('[data-close]', drawer).forEach(el => el.addEventListener('click', () => setDrawer(false)));
    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      setDrawer(false);
      panel.classList.remove('open');
      sub.classList.remove('open');
    });
  }

  /* ---------- Заголовок: поява по словах ---------- */
  function splitWords(el) {
    const label = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', label);
    const frag = document.createDocumentFragment();
    let i = 0;
    [...el.childNodes].forEach(node => {
      if (node.nodeType !== 3) { frag.append(node.cloneNode(true)); return; }
      node.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(' '); return; }
        const w = document.createElement('span');
        w.className = 'w';
        w.setAttribute('aria-hidden', 'true');
        const s = document.createElement('span');
        s.textContent = t;
        s.style.setProperty('--i', i++);
        w.append(s);
        frag.append(w);
      });
    });
    el.textContent = '';
    el.append(frag);
  }

  /* ---------- Запасна ілюстрація й декор ---------- */
  const LEAF = `
    <svg viewBox="0 0 200 240" aria-hidden="true">
      <path class="stem" d="M100 240C100 180 104 120 96 40"/>
      <path class="l3" d="M98 150C60 150 34 124 30 88c38 0 66 24 68 62z"/>
      <path class="l1" d="M100 120c40-2 66-28 70-64-40 0-68 26-70 64z"/>
      <path class="l2" d="M98 190c-34 8-62-6-76-36 34-8 62 4 76 36z"/>
      <path class="l1" d="M102 88c-30-6-48-30-46-62 30 6 48 28 46 62z"/>
      <path class="l2" d="M104 176c32-4 54-24 60-54-32 2-54 20-60 54z"/>
    </svg>`;

  function decorate(hero) {
    // Іконка у запасній ілюстрації
    const art = $('.hero__art', hero);
    if (art && art.dataset.icon) art.insertAdjacentHTML('beforeend', svg(art.dataset.icon));

    // Листя
    const l = document.createElement('div');
    l.className = 'deco-leaf';
    l.innerHTML = LEAF;
    hero.append(l);
    if (hero.dataset.leaves !== 'single') {
      const l2 = document.createElement('div');
      l2.className = 'deco-leaf deco-leaf--left';
      l2.innerHTML = LEAF;
      hero.append(l2);
    }

    // Бульбашки
    if (!reduce) {
      for (let i = 0; i < 7; i++) {
        const b = document.createElement('span');
        const s = 8 + Math.random() * 22;
        b.className = 'bubble';
        b.style.cssText = `width:${s}px;height:${s}px;left:${8 + Math.random() * 84}%;bottom:${10 + Math.random() * 40}%;--dur:${11 + Math.random() * 9}s;--delay:${-Math.random() * 14}s`;
        hero.append(b);
      }
    }
  }

  /* ---------- Завантаження фото ---------- */
  function loadFirst(urls) {
    return new Promise(resolve => {
      let i = 0;
      const next = () => {
        if (i >= urls.length) return resolve(null);
        const url = urls[i++];
        const img = new Image();
        img.referrerPolicy = 'no-referrer';
        img.onload = () => resolve(url);
        img.onerror = next;
        img.src = url;
      };
      next();
    });
  }

  async function initPhoto(hero) {
    const media = $('.hero__media', hero);
    const photo = $('.hero__photo', hero);
    const urls = PHOTOS[pageKey];
    if (!media || !photo) return;
    const found = urls ? await loadFirst(urls) : null;
    if (!found) { media.classList.add('no-photo'); return; }
    photo.style.backgroundImage = `url("${found}")`;
    requestAnimationFrame(() => {
      photo.classList.add('is-loaded');
      media.classList.add('has-photo');
    });
  }

  /* ---------- Паралакс і рух мишки ---------- */
  function initMotion(hero) {
    if (reduce) return;
    const media = $('.hero__media', hero);
    let ticking = false;
    const update = () => {
      const y = Math.min(scrollY, hero.offsetHeight + 200);
      if (media) media.style.setProperty('--sy', y);
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });

  }

  /* ---------- Блоки моделі BASIC Ph ---------- */
  function initBlocks() {
    $$('.block').forEach(b => {
      if (b.dataset.icon) b.insertAdjacentHTML('afterbegin', svg(b.dataset.icon));
      b.addEventListener('click', () => {
        b.classList.remove('wiggle');
        void b.offsetWidth;
        b.classList.add('wiggle');
        const href = b.dataset.href;
        if (href) setTimeout(() => { document.body.classList.add('leaving'); setTimeout(() => (location.href = href), 260); }, 520);
      });
    });
  }

  /* ---------- Ефект хвилі на кнопках ---------- */
  function initRipple() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const d = Math.max(r.width, r.height);
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      btn.append(s);
      setTimeout(() => s.remove(), 700);
    });
  }

  /* ---------- Плавні переходи між сторінками ---------- */
  function initTransitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.protocol !== location.protocol || u.host !== location.host) return;
      if (u.pathname === location.pathname && u.hash) return;
      e.preventDefault();
      if (u.href === location.href) return;
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = a.href; }, 280);
    });
    addEventListener('pageshow', () => document.body.classList.remove('leaving'));
  }


  /* ---------- Сторінка «Про модель»: іконки, поява, саморефлексія ---------- */
  function initAbout() {
    if (pageKey !== 'basic') return;

    $$('.wood[data-icon]').forEach(w => w.insertAdjacentHTML('afterbegin', svg(w.dataset.icon)));

    const apps = $$('.appear');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: .12 });
      apps.forEach(el => io.observe(el));
    } else apps.forEach(el => el.classList.add('in'));

    const KEYS = ['B', 'A', 'S', 'I', 'C', 'Ph'];
    const NAMES = {
      B: ['Belief', 'Віра та сенси', 'Згадайте, що для вас справді важливо, і запитайте себе: «Заради чого я це проходжу?»'],
      A: ['Affect', 'Емоції та почуття', 'Назвіть свою емоцію вголос або запишіть кілька речень про те, що ви зараз відчуваєте.'],
      S: ['Social', 'Соціум і підтримка', 'Напишіть людині, якій довіряєте, або проведіть хвилину у спілкуванні з близьким.'],
      I: ['Imagination', 'Уява та творчість', 'Перемкніться на музику, малювання, гумор або мрії про майбутнє.'],
      C: ['Cognition', 'Розум і логіка', 'Випишіть 3 найближчі кроки, на які ви реально впливаєте, і розставте пріоритети.'],
      Ph: ['Physiology', 'Тіло та рух', 'Зробіть кілька повільних вдихів і видихів, пройдіться або розімніть плечі.']
    };
    // Початково оцінок немає; «Скинути оцінки» повертає цей стан
    const EXAMPLE = { B: 0, A: 0, S: 0, I: 0, C: 0, Ph: 0 };
    const val = { ...EXAMPLE };

    const rows = $$('.rate');
    const bars = $$('.bar');
    const score = $('#score');
    const advice = $('#advice');

    function render() {
      rows.forEach(r => {
        const v = val[r.dataset.key];
        $$('.rate__btn', r).forEach(b => {
          const on = +b.dataset.v <= v;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', +b.dataset.v === v);
        });
      });

      const total = KEYS.reduce((s, k) => s + val[k], 0);
      score.textContent = `${total} / 30`;

      const rated = KEYS.filter(k => val[k] > 0);
      const order = [...KEYS].sort((a, b) => val[b] - val[a] || KEYS.indexOf(a) - KEYS.indexOf(b));
      const top = rated.length ? order.slice(0, 2).filter(k => val[k] > 0) : [];
      bars.forEach(b => {
        const k = b.dataset.key;
        $('i', b).style.height = Math.max(4, val[k] / 5 * 100) + '%';
        b.classList.toggle('top', top.includes(k));
      });

      if (!rated.length) {
        advice.innerHTML = '<span>Оцініть кожен канал — і тут з’явиться ваш баланс та підказка, який ключ варто розбудити.</span>';
        return;
      }
      const low = order.filter(k => !top.includes(k)).pop();
      const mx = Math.max(...KEYS.map(k => val[k])), mn = Math.min(...KEYS.map(k => val[k]));
      if (mx === mn) {
        advice.innerHTML = 'Усі канали зараз підтримують вас майже однаково. Оберіть той, що найближчий вам сьогодні, і спробуйте його міні-практику.';
        return;
      }
      advice.innerHTML = `Ваші провідні опори зараз: <strong>${top.join(', ')}</strong>. Сьогодні варто м’яко розбудити канал <strong>${NAMES[low][0]} (${NAMES[low][1]})</strong>: ${NAMES[low][2]}`;
    }

    rows.forEach(r => $$('.rate__btn', r).forEach(b =>
      b.addEventListener('click', () => { val[r.dataset.key] = +b.dataset.v; render(); })));
    $('#self-reset').addEventListener('click', () => { KEYS.forEach(k => (val[k] = 0)); render(); });
    render();
  }

  /* ---------- Тести: стресодолання (модальне вікно) і «Життя в балансі» ---------- */
  const STRESS = {
    title: 'Тест BASIC Ph. Модель стресодолання',
    stem: 'Коли я перебуваю у кризі чи переживаю сильний стрес…',
    opts: ['Ніколи', 'Рідко', 'Іноді', 'Періодично', 'Часто', 'Майже завжди', 'Завжди'],
    source: 'Джерело: Основи реабілітаційної психології: подолання наслідків кризи. Навчальний посібник. Том 2.',
    // Питання йдуть по колу B, A, S, I, C, Ph (по 6 тверджень на канал)
    q: [
      'Я здаюся і покладаюсь на вищі сили чи частку у вирішенні проблеми.',
      'Я не говорю про свої емоції прямо, але виражаю їх опосередковано; наприклад, плачу, коли думаю про себе.',
      'Я шукаю підтримки інших людей.',
      'Я фантазую і даю волю своїй уяві, наприклад, уявляю себе у спокійному, безтурботному місці.',
      'Я збираю інформацію, щоб бути певним (-ною) у тому, що обираю найкращий варіант вирішення проблеми.',
      'Я їм або сплю менше, ніж звичайно, або ж, навпаки, я їм та сплю більше, аніж зазвичай.',
      'Я вірю у свої власні сили і свою здатність долати перешкоди.',
      'Я висловлюю почуття у власний завуальований спосіб — через натяки, сарказм або навіть флірт.',
      'Я розмовляю з друзями по телефону.',
      'Я згадую свої улюблені історії, байки, притчі або ж казки як спосіб пошуку вирішення проблеми.',
      'Я аналізую проблеми, намагаючись знайти їх вирішення.',
      'Я постійно займаюся фізичним трудом, наприклад, прибиранням, приготуванням їжі, роботою з деревом, ремонтом автомобіля чи навіть створенням моделі літака.',
      'Моє кредо: «Я зможу пережити це, незважаючи ні на що».',
      'Я звільняюсь від почуттів через плач, сміх або крик і не тримаю все це всередині.',
      'Я намагаюся знайти підтримку в друга або членів моєї сім’ї.',
      'Слухаючи музику, я даю волю своїй уяві.',
      'Я створюю спеціальний план і дію згідно з ним крок за кроком.',
      'Я використовую вправи для розслаблення.',
      'Я прошу допомоги у Бога в молитві.',
      'Я накручую себе емоційно, щоб посилити свою мотивацію.',
      'Я глибоко занурююсь у стосунки з членами моєї громади або організації, до якої я належу.',
      'Я згадую час, коли мені було набагато краще, ніж зараз, або ж думаю про час, коли все зміниться на краще.',
      'Насамперед я намагаюся зрозуміти, що, власне, відбувається.',
      'Я розслабляюся, коли роблю щось: приймаю душ або ванну, йду на прогулянку або бігаю підтюпцем.',
      'Я опираюся на свої духовні переконання або на свою життєву філософію.',
      'Я розповідаю або слухаю жарти і смішні історії.',
      'Я шукаю людей, з якими можна провести час, нічим особливо не займаючись.',
      'Я переглядаю спортивні змагання, фільми або читаю книги, уявляючи себе на місці дійових осіб.',
      'Я зважую всі можливі варіанти вирішення проблеми і, якщо це можливо, обираю найкращий з них.',
      'Я намагаюся постійно займатись якоюсь фізичною діяльністю.',
      'Моє кредо: «Те, що не вбиває мене, робить мене сильнішим».',
      'Я даю вихід своїм емоціям.',
      'Я пишу листи та е-мейли до друзів, сподіваючись, що вони дадуть відповідь.',
      'Я мрію, думаю про кращі часи, уявляючи собі їх.',
      'Я намагаюся знайти вирішення проблеми у найкращий спосіб з тих, які знаю, обмірковуючи кожен з них.',
      'Я виходжу з дому або намагаюся бути активним (-ною) для того, щоб позбутися надлишку енергії.'
    ],
    // Порядок результатів — як у джерелі: B, A, I, Ph, C, S
    ch: [
      { k: 'B', name: 'віра, переконання, цінності', idx: 0, desc: 'Віра (belief) в контексті філософії життя, вірувань та моральних цінностей. Віра у Бога, ЗСУ, віра в людей чи в самого себе. Важливий сам факт наявності віри.' },
      { k: 'A', name: 'емоції, почуття', idx: 1, desc: 'Афекти (affect) в контексті вираження почуттів та емоцій. Якщо вам допомагає нити, скаржитися, бурхливо реагувати, кричати, махати руками, тупотіти ногами — робіть це.' },
      { k: 'I', name: 'уява, мрії, спогади', idx: 3, desc: 'Уява (imagination) в контексті творчості, гри, уяви, інтуїції. Тут все просто, сублімуйте, як умієте. Грайте, малюйте, пишіть вірші, співайте, шийте ляльок, в’яжіть шарфики.' },
      { k: 'Ph', name: 'тілесні ресурси, діяльність', idx: 5, desc: 'Тіло (physiology) в контексті фізіологічних ресурсів, чуттєвої модальності та фізичної діяльності. Спорт, танці, готування, їжа, будь-які кінестетичні задоволення (ванна, плед, масаж, потискати котика).' },
      { k: 'C', name: 'когнітивні стратегії', idx: 4, desc: 'Когнітивні стратегії (cognition) в контексті знання, логіки, реальності, пізнання та думок. Це для тих, кому, щоб заспокоїтись, потрібно в усьому розібратися, проаналізувати інформацію, спрогнозувати варіанти розвитку.' },
      { k: 'S', name: 'соціальні зв’язки, соціальна підтримка', idx: 2, desc: 'Соціальна підтримка (social) в контексті функціональності, приналежності, родинних зв’язків, друзів. Якщо вам, щоб упоратися з переживаннями, потрібно говорити з іншими, спілкуватися, взаємодіяти, допомагати, брати в чомусь участь — не відмовляйте собі в цьому.' }
    ],
    notes: [
      'Важливо пам’ятати, що немає правильного чи неправильного з вищеописаних каналів, кожен має свої переваги та недоліки.',
      'При цьому, щоб поновити та збільшити сили та ресурси в ситуаціях, коли людина «вибита з колії» та втратила ґрунт під ногами, варто осмислити вже ті частини наших ресурсів, що є в наявності та зосередитися на ефективному їх використанні.',
      'Якщо ж людина відчуває себе у «глухому куті», варто звернутися до тих частин, які поки що не проявлені чи дуже слабкі.',
      'Якщо у вас виникли труднощі з виявленням каналів, чи немає ідей, як і що робити практично, звертайтесь до психолога, який допоможе розробити ваш індивідуальний стиль долання стресу чи кризи.'
    ],
    sign: 'Будь ласка, бережіть себе, мої любі українки і українці! — Психолог Рада Целковська'
  };

  function initStressTest() {
    const openBtn = $('#stress-open');
    if (!openBtn) return;
    const N = STRESS.q.length, MAXC = 6 * 6;
    let cur = 0, answers = Array(N).fill(null), lastFocus = null;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal__overlay" data-close></div>
      <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="stress-modal-title">
        <div class="modal__head">
          <h2 class="modal__title" id="stress-modal-title">${STRESS.title}</h2>
          <button class="icon-btn" type="button" data-close aria-label="Закрити тест"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="modal__body" id="stress-body"></div>
        <div class="modal__foot" id="stress-foot"></div>
        <div class="modal__src">${STRESS.source}</div>
      </div>`;
    document.body.append(modal);
    const body = $('#stress-body', modal), foot = $('#stress-foot', modal), panel = $('.modal__panel', modal);

    function renderQuestion() {
      const opts = STRESS.opts.map((o, i) => `
        <label class="opt${answers[cur] === i ? ' is-on' : ''}"><input type="radio" name="q${cur}" value="${i}"${answers[cur] === i ? ' checked' : ''}><span class="opt__dot"></span><span>${o}</span></label>`).join('');
      body.innerHTML = `
        <div class="progress"><span>${cur + 1} з ${N}</span><div class="progress__bar"><i style="width:${(cur / N) * 100}%"></i></div></div>
        <fieldset class="q">
          <legend><span class="q__stem">${STRESS.stem}</span>${STRESS.q[cur]}</legend>
          <div class="opts">${opts}</div>
        </fieldset>`;
      requestAnimationFrame(() => { const bar = $('.progress__bar i', body); if (bar) bar.style.width = ((cur + 1) / N) * 100 + '%'; });
      const last = cur === N - 1;
      foot.innerHTML = `
        <button type="button" class="btn-plain" id="st-prev"${cur === 0 ? ' disabled' : ''}>Назад</button>
        <button type="button" class="btn" id="st-next"${answers[cur] === null ? ' disabled' : ''}>${last ? 'Завершити' : 'Далі'}</button>`;
      const next = $('#st-next', foot);
      $$('.opt', body).forEach(l => {
        const inp = $('input', l);
        inp.addEventListener('change', () => {
          answers[cur] = +inp.value;
          $$('.opt', body).forEach(x => x.classList.toggle('is-on', $('input', x).checked));
          next.disabled = false;
        });
        inp.addEventListener('focus', () => l.classList.add('is-focus'));
        inp.addEventListener('blur', () => l.classList.remove('is-focus'));
      });
      $('#st-prev', foot).addEventListener('click', () => { cur--; renderQuestion(); });
      next.addEventListener('click', () => { if (last) renderResult(); else { cur++; renderQuestion(); } });
      body.scrollTop = 0;
      const first = $('input:checked', body) || $('input', body);
      if (first) first.focus({ preventScroll: true });
    }

    function renderResult() {
      const scores = STRESS.ch.map(c => {
        let s = 0;
        for (let i = c.idx; i < N; i += 6) s += answers[i] || 0;
        return s;
      });
      const mx = Math.max(...scores), mn = Math.min(...scores);
      const rows = STRESS.ch.map((c, i) => {
        const top = scores[i] === mx && mx !== mn, low = scores[i] === mn && mx !== mn;
        return `
        <details class="res__row${top ? ' is-top' : ''}"${top || low ? ' open' : ''}>
          <summary>
            <span class="rate__tag">${c.k}</span>
            <span class="res__name">${c.k} — ${c.name}${top ? '<span class="res__badge">провідний</span>' : ''}${low ? '<span class="res__badge res__badge--low">можна розвивати</span>' : ''}</span>
            <span class="res__score">${scores[i]} / ${MAXC}</span>
            <span class="res__bar"><i data-w="${(scores[i] / MAXC) * 100}"></i></span>
          </summary>
          <p class="res__desc">${c.desc}</p>
        </details>`;
      }).join('');
      body.innerHTML = `
        <h3 class="res__title">Результат</h3>
        <p class="res__lead">Бали за кожним каналом — від 0 до ${MAXC}. Чим вищий бал, тим частіше ви звертаєтесь до цього способу подолання стресу. Тут немає «правильних» чи «неправильних» результатів.</p>
        <div class="res__list">${rows}</div>
        <div class="res__notes">${STRESS.notes.map(n => `<p>${n}</p>`).join('')}<p class="res__sign">${STRESS.sign}</p></div>`;
      foot.innerHTML = `
        <button type="button" class="btn-plain" id="st-again">Пройти ще раз</button>
        <button type="button" class="btn" id="st-close">Закрити</button>`;
      requestAnimationFrame(() => requestAnimationFrame(() => $$('.res__bar i', body).forEach(i => (i.style.width = i.dataset.w + '%'))));
      $('#st-again', foot).addEventListener('click', () => { answers = Array(N).fill(null); cur = 0; renderQuestion(); });
      $('#st-close', foot).addEventListener('click', close);
      body.scrollTop = 0;
      $('#st-close', foot).focus({ preventScroll: true });
    }

    function open() {
      lastFocus = document.activeElement;
      answers = Array(N).fill(null); cur = 0;
      renderQuestion();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }
    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    openBtn.addEventListener('click', open);
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', close));
    addEventListener('keydown', e => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        const f = $$('button:not(:disabled), input, summary, [href]', panel).filter(x => x.offsetParent !== null || x.type === 'radio');
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }

  /* ---------- Життя в балансі ---------- */
  const SPHERES = [
    { name: 'Особистісний розвиток', short: ['Особистісний', 'розвиток'], c: '#6f8f8c', d: 'Навчання, нові навички, книжки, зростання. Наскільки ви розвиваєтесь зараз?' },
    { name: 'Робота, бізнес', short: ['Робота,', 'бізнес'], c: '#c98765', d: 'Задоволеність справою, колективом, досягненнями та темпом навантаження.' },
    { name: 'Здоров’я, фізична активність', short: ['Здоров’я,', 'активність'], c: '#8fa59a', d: 'Самопочуття, сон, харчування, рух і турбота про своє тіло.' },
    { name: 'Сім’я, відносини', short: ['Сім’я,', 'відносини'], c: '#d3a58a', d: 'Близькість, підтримка і тепло у стосунках з рідними та партнером.' },
    { name: 'Фінанси', short: ['Фінанси'], c: '#b7a58f', d: 'Відчуття стабільності та спокою щодо грошей і планів на майбутнє.' },
    { name: 'Відпочинок, дозвілля', short: ['Відпочинок,', 'дозвілля'], c: '#7d9a9f', d: 'Чи вистачає часу на відновлення, хобі та приємні речі «для себе»?' },
    { name: 'Друзі, оточення', short: ['Друзі,', 'оточення'], c: '#e0b895', d: 'Якість дружніх зв’язків і спільноти, яка вас оточує.' },
    { name: 'Соціальні проекти', short: ['Соціальні', 'проекти'], c: '#9db0a6', d: 'Волонтерство, спільні ініціативи й справи, що виходять за межі власних потреб.' }
  ];

  function initWheel() {
    const list = $('#wheel-list');
    if (!list) return;
    const NS = 'http://www.w3.org/2000/svg';
    const n = SPHERES.length, vals = Array(n).fill(0);
    const CX = 280, CY = 260, R = 165, GAP = 1.6, step = 360 / n;
    const rad = a => (a * Math.PI) / 180;
    const pt = (r, a) => [CX + r * Math.cos(rad(a)), CY + r * Math.sin(rad(a))];
    const wedge = (r, i) => {
      const a0 = -90 + i * step + GAP / 2, a1 = -90 + (i + 1) * step - GAP / 2;
      if (r <= 0.5) return '';
      const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
      return `M${CX} ${CY}L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
    };

    // Повзунки
    list.innerHTML = SPHERES.map((s, i) => `
      <div class="acc${i === 0 ? ' open' : ''}" data-i="${i}">
        <button type="button" class="acc__head" aria-expanded="${i === 0}">
          <span class="acc__dot" style="background:${s.c}"></span>
          <span class="acc__label">${s.name} — <b data-v>0</b></span>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
        </button>
        <div class="acc__panel"><div class="acc__inner"><div class="acc__pad">
          <input class="range" type="range" min="0" max="10" step="1" value="0" style="--c:${s.c}" aria-label="${s.name}: оцінка від 0 до 10">
          <div class="range__scale"><span>0</span><span>5</span><span>10</span></div>
          <p class="acc__desc">${s.d}</p>
        </div></div></div>
      </div>`).join('');

    // Коло
    const svgEl = document.createElementNS(NS, 'svg');
    svgEl.setAttribute('viewBox', '0 0 560 520');
    svgEl.setAttribute('role', 'img');
    svgEl.setAttribute('aria-label', 'Колесо балансу життя');
    let html = '';
    for (let i = 0; i < n; i++) html += `<path d="${wedge(R, i)}" fill="#eceee9" stroke="#fff" stroke-width="0"/>`;
    html += `<circle cx="${CX}" cy="${CY}" r="${R / 2}" fill="none" stroke="#cfd6d1" stroke-dasharray="3 4"/>`;
    html += `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#cfd6d1"/>`;
    for (let i = 0; i < n; i++) { const [x, y] = pt(R, -90 + i * step); html += `<line x1="${CX}" y1="${CY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#fff" stroke-width="2"/>`; }
    SPHERES.forEach((s, i) => { html += `<path class="fill" data-i="${i}" d="" fill="${s.c}" fill-opacity=".92"/>`; });
    html += `<text class="tick" x="${CX + 5}" y="${CY - R / 2 + 4}">5</text><text class="tick" x="${CX + 5}" y="${CY - R + 12}">10</text>`;
    SPHERES.forEach((s, i) => {
      const a = -90 + (i + .5) * step, [x, y] = pt(R + 24, a), c = Math.cos(rad(a));
      const anchor = c > .3 ? 'start' : c < -.3 ? 'end' : 'middle';
      const lines = s.short.map((t, k) => `<tspan x="${x.toFixed(1)}" dy="${k ? 15 : (s.short.length > 1 ? -7 : 4)}">${t}</tspan>`).join('');
      html += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}">${lines}</text>`;
    });
    svgEl.innerHTML = html;
    $('#wheel-svg').append(svgEl);

    const fills = $$('.fill', svgEl), accs = $$('.acc', list), sum = $('#wheel-sum');
    function paint(i) {
      fills[i].setAttribute('d', wedge((vals[i] / 10) * R, i));
      const acc = accs[i];
      $('[data-v]', acc).textContent = vals[i];
      const r = $('.range', acc);
      r.value = vals[i];
      r.style.setProperty('--p', vals[i] * 10 + '%');
    }
    function summary() {
      const rated = vals.filter(v => v > 0).length;
      if (!rated) { sum.textContent = 'Пересувайте повзунки — і коло поступово заповниться. Так буде видно, які сфери життя зараз підтримують вас, а на які варто звернути увагу.'; return; }
      const total = vals.reduce((a, b) => a + b, 0), avg = (total / n).toFixed(1).replace('.', ',');
      const mx = Math.max(...vals), mn = Math.min(...vals);
      const hi = SPHERES.filter((_, i) => vals[i] === mx).map(s => s.name), lo = SPHERES.filter((_, i) => vals[i] === mn).map(s => s.name);
      let t = `Середня задоволеність: <strong>${avg} з 10</strong> (оцінено сфер: ${rated} з ${n}).`;
      if (mx !== mn) t += `<br>Найсильніше зараз: <strong>${hi.join('; ')}</strong> (${mx}).<br>Найбільше уваги потребує: <strong>${lo.join('; ')}</strong> (${mn}).`;
      sum.innerHTML = t;
    }
    accs.forEach((acc, i) => {
      $('.acc__head', acc).addEventListener('click', () => {
        const willOpen = !acc.classList.contains('open');
        accs.forEach(a => { a.classList.remove('open'); $('.acc__head', a).setAttribute('aria-expanded', 'false'); });
        if (willOpen) { acc.classList.add('open'); $('.acc__head', acc).setAttribute('aria-expanded', 'true'); }
      });
      $('.range', acc).addEventListener('input', e => { vals[i] = +e.target.value; paint(i); summary(); });
    });
    $('#wheel-reset').addEventListener('click', () => { vals.fill(0); vals.forEach((_, i) => paint(i)); summary(); });
    vals.forEach((_, i) => paint(i));
    summary();
  }


  /* ---------- Physiology: напрями практик, відео ---------- */
  function initCase() {
    const tabs = $$('.side__item');
    if (!tabs.length) return;
    // Відео підвантажуємо після того, як макет стабілізувався: так плеєр одразу отримує повний розмір вікна
    const loadVideos = root => $$('iframe[data-src]', root).forEach(f => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!f.dataset.src) return;
        f.src = f.dataset.src;
        f.removeAttribute('data-src');
      }));
    });
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Після перемикання напряму піднімаємо сторінку до заголовка h3 активної панелі
    const scrollToTitle = panel => {
      const title = panel && $('.panel__title', panel);
      if (!title) return;
      requestAnimationFrame(() => title.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }));
    };
    const activate = (tab, focus, scroll) => {
      memory.set('tab', tab.dataset.target);
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        const p = document.getElementById(t.dataset.target);
        if (p) { p.hidden = !on; p.classList.toggle('is-active', on); }
      });
      if (focus) tab.focus({ preventScroll: true });
      // На мобільних вкладки — горизонтальна стрічка: показуємо активну вкладку посередині
      const list = tab.parentElement;
      if (list && list.scrollWidth > list.clientWidth) {
        const left = list.scrollLeft + tab.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - tab.offsetWidth) / 2;
        list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
      const panel = document.getElementById(tab.dataset.target);
      // Відео вантажимо лише в розкритих блоках
      $$('details[open]', panel).forEach(loadVideos);
      if (scroll) scrollToTitle(panel);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => activate(t, false, true));
      t.addEventListener('keydown', e => {
        const k = e.key;
        if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(k)) return;
        e.preventDefault();
        const d = (k === 'ArrowDown' || k === 'ArrowRight') ? 1 : -1;
        activate(tabs[(i + d + tabs.length) % tabs.length], true, true);
      });
    });
    $$('.acc2').forEach(d => d.addEventListener('toggle', () => { if (d.open) loadVideos(d); }));
    const fromHash = tabs.find(t => '#' + t.dataset.target === location.hash);
    activate(fromHash || tabs.find(t => t.dataset.target === memory.get('tab')) || tabs[0]);
    // Без автоматичної прокрутки до блоку з текстом: прибираємо #якір з адреси й повертаємо сторінку нагору
    if (location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
      scrollTo(0, 0);
    }
  }

  /* ---------- Результати тестів у модальному вікні ---------- */
  // Готовий блок результату переноситься у вікно разом з усіма своїми обробниками.
  function resultModal(result, title) {
    const modal = document.createElement('div');
    modal.className = 'modal modal--result';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal__overlay" data-close></div>
      <div class="modal__panel" role="dialog" aria-modal="true">
        <div class="modal__head">
          <h2 class="modal__title"></h2>
          <button class="icon-btn" type="button" data-close aria-label="Закрити результат"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="modal__body panel is-active"></div>
      </div>`;
    const dialog = $('.modal__panel', modal);
    const body = $('.modal__body', modal);
    $('.modal__title', modal).textContent = title;
    dialog.setAttribute('aria-label', title);
    body.append(result);
    document.body.append(modal);
    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      result.hidden = false;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      body.scrollTop = 0;
      // вікно стає видимим із наступного кадру, тоді й ставимо фокус
      setTimeout(() => result.focus({ preventScroll: true }), 50);
    };
    const close = () => {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', close));
    // кнопки, що ведуть назад на сторінку, спершу закривають вікно
    body.addEventListener('click', e => {
      if (e.target.closest('[data-act="again"], [data-act="go"], [data-act="checklist"], [data-act="restart"]')) close();
    }, true);
    addEventListener('keydown', e => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      const f = $$('button:not(:disabled), a[href], summary', dialog).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === result)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    return { open, close };
  }

  /* ---------- Physiology: чек-лист «Тілесний мінімум» і міні-тест на саморефлексію ---------- */
  function initFocusTools() {
    initBodyChecklist();
    initSelfTest();
  }

  function initBodyChecklist() {
    const list = $('#body-minimum');
    if (!list) return;
    const status = $('#body-minimum-status');
    const boxes = $$('input[type="checkbox"]', list);
    const KEY = 'resurs-body-minimum';
    const today = new Date().toISOString().slice(0, 10);
    const read = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); return d && d.day === today ? d.done : []; } catch (e) { return []; } };
    const write = done => { try { localStorage.setItem(KEY, JSON.stringify({ day: today, done })); } catch (e) { /* сховище недоступне — працюємо без збереження */ } };
    const update = () => {
      const n = boxes.filter(b => b.checked).length;
      status.classList.toggle('is-done', n >= 3);
      status.textContent = n === 0
        ? 'Відмічайте пункти протягом дня — вони збережуться в цьому браузері до кінця доби.'
        : n < 3 ? `Відмічено ${n} з 5. Кожна галочка — це вже турбота про себе.`
        : n < 5 ? `Відмічено ${n} з 5 — це вже вагома турбота про себе!`
        : 'Усі 5 з 5 — чудовий тілесний мінімум на сьогодні. Не забудьте й про відпочинок.';
    };
    const done = read();
    boxes.forEach(b => { b.checked = done.includes(b.value); });
    update();
    list.addEventListener('change', () => { write(boxes.filter(b => b.checked).map(b => b.value)); update(); });
  }

  function initSelfTest() {
    const root = $('#selftest');
    if (!root) return;
    const steps = $$('.selftest__q', root);
    const nextBtn = $('[data-act="next"]', root);
    const backBtn = $('[data-act="back"]', root);
    const nav = $('.selftest__nav', root);
    const bar = $('.selftest__bar', root);
    const barFill = $('i', bar);
    const stepName = $('#selftest-stepname', root);
    const result = $('#selftest-result', root);
    const summary = $('#selftest-summary', root);
    const goBtn = $('[data-act="go"]', result);
    const copied = $('#selftest-copied', root);
    let cur = 0;
    let planText = '';
    const popup = resultModal(result, $('#selftest-title').textContent);

    const picked = i => $('input:checked', steps[i]);
    const show = i => {
      cur = i;
      steps.forEach((s, k) => { s.hidden = k !== i; });
      const chosen = picked(i);
      $$('.selftest__hint', steps[i]).forEach(h => { h.hidden = !chosen; });
      nextBtn.disabled = !chosen;
      nextBtn.textContent = i === steps.length - 1 ? 'Показати підказку' : 'Далі';
      backBtn.hidden = i === 0;
      stepName.textContent = `Крок ${i + 1} з ${steps.length}`;
      bar.setAttribute('aria-valuenow', i + 1);
      barFill.style.width = ((i + 1) / steps.length * 100) + '%';
    };

    steps.forEach((s, i) => s.addEventListener('change', () => {
      $('.selftest__hint', s).hidden = false;
      if (i === cur) nextBtn.disabled = false;
    }));

    const finish = () => {
      const a = steps.map((_, i) => picked(i));
      const l = a.map(x => x.dataset.label);
      const own = a.map(x => x.dataset.own === '1');
      const parts = [
        own[0] ? 'Ваш перший сигнал втоми — той, про який ви вирішили подумати наодинці. Це теж чесна відповідь: спробуйте сьогодні просто помічати, де саме тіло подає знак.'
               : `Ваш перший сигнал втоми — ${l[0]}. Помітити його вчасно — уже половина справи: дайте цій зоні 30 секунд уваги ще до того, як втома стане критичною.`,
        own[1] ? 'Власну «швидку кнопку» ви ще обираєте — і це нормально. Спостерігайте, що саме повертає вам бадьорість.'
               : `Ваша «швидка кнопка» — ${l[1]}. Тримайте її під рукою на випадок перевантаження між парами, лекціями чи задачами.`,
        own[2] ? 'Маленький крок на сьогодні ви оберете самі — достатньо одного реалістичного.'
               : `Ваш крок на сьогодні — ${l[2]}. Маленька регулярність працює надійніше за ідеальні обіцянки.`
      ];
      const go = a[0].dataset.go;
      const goName = a[0].dataset.goname;
      const start = go ? `З чого почати: загляньте в напрям «${goName}».` : 'З чого почати: поверніться до чек-листа «Тілесний мінімум на день» і відмітьте перший пункт.';
      summary.innerHTML = parts.map(t => `<p>${t}</p>`).join('') + `<p><strong>${start}</strong></p>`;
      planText = ['Моя тілесна підказка на сьогодні', '', ...parts, '', start, '', 'Тіло підказує — ми вчимося чути. (Ресурс поруч · Physiology)'].join('\n');
      if (go) { goBtn.hidden = false; goBtn.dataset.go = go; goBtn.textContent = `Перейти до напряму «${goName}»`; } else { goBtn.hidden = true; }
      copied.textContent = '';
      popup.open();
    };

    nextBtn.addEventListener('click', () => { if (cur < steps.length - 1) show(cur + 1); else finish(); });
    backBtn.addEventListener('click', () => { if (cur > 0) show(cur - 1); });

    const restart = () => {
      $$('input', root).forEach(i => { i.checked = false; });
      result.hidden = true;
      show(0);
      $('.selftest__lead', root).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    };

    goBtn.addEventListener('click', () => {
      const tab = $(`.side__item[data-target="${goBtn.dataset.go}"]`);
      if (tab) tab.click();
    });
    $('[data-act="checklist"]', result).addEventListener('click', () => {
      const list = $('#body-minimum');
      if (!list) return;
      const acc = list.closest('details');
      if (acc) acc.open = true;
      list.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    });
    $('[data-act="restart"]', result).addEventListener('click', restart);
    $('[data-act="copy"]', result).addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(planText); ok = true; } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = planText; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.append(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        ta.remove();
      }
      copied.textContent = ok ? 'Скопійовано — можна вставити в нотатки.' : 'Не вдалося скопіювати. Виділіть текст підказки вручну.';
    });

    show(0);
  }

  /* ---------- Старт ---------- */

  /* ---------- Футер (на кожній сторінці) ---------- */
  const COLLEGE_URL = 'https://tefc.in.ua/index.php/uk/';
  function buildFooter() {
    if ($('.footer')) return;
    const isActive = k => k === pageKey;
    const link = p => `<a href="${p.href}" class="${isActive(p.key) ? 'is-active' : ''}">${p.title}</a>`;
    const f = document.createElement('footer');
    f.className = 'footer';
    f.innerHTML = `
      <div class="footer__inner">
        <div class="footer__brand">
          <a class="footer__logo" href="index.html" aria-label="Ресурс поруч — на головну">
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 41C10 32 5 22 9 14.5c3-5.5 10.5-5.5 15 .5 4.5-6 12-6 15-.5C43 22 38 32 24 41z"/><path d="M24 35V23"/><path d="M24 29c-4.5-.5-6.5-3.5-6.5-7 4.5 0 6.5 3 6.5 7zM24 26c3.5-.5 5.5-2.8 5.5-6-3.5 0-5.5 2.4-5.5 6z"/></svg>
            <strong>Ресурс поруч</strong>
          </a>
          <p class="footer__about">Кейс психологічної підтримки викладача і студента. Піклуймось про ментальне здоров’я разом!</p>
          <a class="footer__college" href="${COLLEGE_URL}" target="_blank" rel="noopener">Сайт коледжу
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
          </a>
        </div>
        <nav aria-label="Навігація в футері">
          <h2>Сайт</h2>
          ${PAGES.filter(p => ['home', 'basic', 'publications', 'authors'].includes(p.key)).map(link).join('')}
        </nav>
        <nav aria-label="Шість сфер BASIC Ph">
          <h2>Шість сфер BASIC Ph</h2>
          ${PAGES.filter(p => p.group === 'basic').map(link).join('')}
        </nav>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Ресурс поруч</span>
        <span>ВСП «Технолого-економічний фаховий коледж Білоцерківського НАУ» · <a href="${COLLEGE_URL}" target="_blank" rel="noopener">tefc.in.ua</a></span>
      </div>`;
    document.body.append(f);
  }

  /* ---------- Ключові слова в заголовках (оранжевим) ---------- */
  // Порядок важливий: у заголовку виділяється перший збіг зі списку
  const HL_WORDS = ['стресодолання', 'поруч', '6 ключів', 'балансі', 'людину', 'саме зараз', 'рівноваги', 'кейс', 'на практиці', 'BASIC Ph'];
  function highlightHeadings() {
    $$('main h1, main h2').forEach(h => {
      const text = h.textContent.replace(/\s+/g, ' ');
      const key = HL_WORDS.find(k => text.includes(k));
      if (!key) return;
      const words = $$('.w', h);
      if (words.length) {
        // заголовок розбитий на слова (анімація) — позначаємо потрібні слова
        const target = key.split(' ');
        const clean = w => w.textContent.replace(/[^\p{L}\p{N}]/gu, '');
        for (let i = 0; i <= words.length - target.length; i++) {
          if (target.every((t, j) => clean(words[i + j]) === t.replace(/[^\p{L}\p{N}]/gu, ''))) {
            target.forEach((_, j) => words[i + j].classList.add('hl'));
            break;
          }
        }
        return;
      }
      const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const idx = n.textContent.indexOf(key);
        if (idx < 0) continue;
        const r = document.createRange();
        r.setStart(n, idx);
        r.setEnd(n, idx + key.length);
        const span = document.createElement('span');
        span.className = 'hl';
        r.surroundContents(span);
        break;
      }
    });
  }


  /* ---------- Друга лінія заголовка сфери («Тіло», «Віра і цінності»…) — акцентним кольором ---------- */
  function highlightSecondLine() {
    if (!group) return;
    $$('.hero h1').forEach(h => {
      const br = $('br', h);
      if (!br) return;
      let n = br.nextSibling;
      while (n) {
        if (n.nodeType === 1 && n.classList.contains('w')) n.classList.add('hl');
        n = n.nextSibling;
      }
    });
  }


  /* ---------- Belief & Values: картки цінностей ---------- */
  function initValues() {
    const grid = $('#values-grid');
    if (!grid) return;
    const D = 'images/values/';
    const sec = (title, text) => `<h4>${title}</h4><p>${text}</p>`;
    const VALUES = [
      { name: 'Справедливість', img: '01-spravedlyvist.jpg', body:
        `<p>Справедливість тримає внутрішній баланс між «я можу» і «я маю», допомагає не зраджувати власним принципам і зберігати чесність перед собою навіть тоді, коли зовнішні обставини тиснуть або плутають орієнтири. Це точка рівноваги, яка не дає скотитися ні в жорстку самокритику, ні в безпринципність.</p>
         ${sec('Чому це ресурс?', 'Коли людина спирається на справедливість, витрачається менше сил на приховану образу, відчуття несправедливості та внутрішній конфлікт. З’являється ясність: що в цій ситуації справді залежить від мене, де мої межі, а де — межі іншої людини.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у готовності визнати власну помилку без приниження себе та водночас не брати на себе чужу провину чи надмірний тягар.</li>
           <li><strong>У стосунках і команді:</strong> у чесній розмові, повазі до меж і прав іншого, у здатності почути різні позиції, не знецінюючи ні себе, ні співрозмовника.</li>
           <li><strong>У навчанні та справах:</strong> у прозорих домовленостях, відповідальному виконанні взятого на себе й умінні діяти по совісті навіть у дрібницях.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де цього тижня мені важливо відстояти чесність і рівновагу — у навчанні, справах чи стосунках?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> подивитися на складну ситуацію спокійно й не вимагати від себе неможливого.</p>` },
      { name: 'Пізнання', img: '02-piznannia.jpg', body:
        `<p>Пізнання тримає внутрішню відкритість до життя та допомагає не застигати в жорстких шаблонах або тривожних припущеннях. Коли замість «я маю все знати й встигнути» з’являється «мені цікаво розібратися», людина повертає собі роль дослідника, а не вічного екзаменованого.</p>
         ${sec('Чому це ресурс?', 'Цікавість м’яко переключає увагу з напруги та рутини на нові сенси й ідеї, даючи розуму ковток свіжого повітря. Навіть невелике відкриття здатне підняти внутрішній тонус, зняти відчуття тупика й допомогти побачити знайомі речі під іншим кутом.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у дозволі не знати одразу все, у спокійному запитуванні «а що стоїть за цією емоцією чи ситуацією?» та в умінні вчитися у власному ритмі.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у щирому інтересі до досвіду іншої людини, у вмінні слухати не щоб заперечити чи оцінити, а щоб зрозуміти.</li>
           <li><strong>У навчанні, творчості та справах:</strong> у допитливості до деталей, спробах поєднати різні ідеї, прочитати сторінку книги, подивитися на задачу інакше або перевірити гіпотезу на практиці.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> що нового чи цікавого я можу відкрити для себе цього тижня без відчуття «треба встигнути все»?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> обрати одну тему, запитання чи ідею й дослідити її з цікавістю.</p>` },
      { name: 'Підтримка', img: '03-pidtrymka.jpg', body:
        `<p>Підтримка нагадує, що сила не в тому, щоб витримувати все наодинці, а в живій взаємності. Вона тримає баланс між «я можу бути поруч для іншого» і «я маю право спертися, коли мені непросто», не дозволяючи замикатися в ізоляції чи виснажувати себе роллю рятівника.</p>
         ${sec('Чому це ресурс?', 'Теплий контакт і відчуття, що ти не сам у своїй історії, помітно знижують рівень внутрішньої напруги. Навіть короткий знак уваги — надіслане або отримане повідомлення, вчасна розмова чи прохання про допомогу — повертає відчуття зв’язку, безпеки й емоційного тепла.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у вмінні помітити власну втому, не знецінювати свої переживання й дозволити собі звернутися по допомогу без почуття провини.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у щирому «як ти?» без поспіху, в умінні вислухати без порад, якщо людині просто потрібна присутність поруч, а також у вдячності за турботу про себе.</li>
           <li><strong>У навчанні, команді та справах:</strong> у взаємовиручці, готовності підставити плече колезі чи одногрупнику й здатності розподіляти навантаження разом, замість тягнути все самотужки.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> кому я можу бути опорою цього тижня і хто може підтримати мене?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> написати тепле повідомлення близькій людині або вчасно попросити про допомогу.</p>` },
      { name: 'Спокій', img: '04-spokii.jpg', body:
        `<p>Спокій — це внутрішня точка тиші, де емоції й думки не перетворюються на суцільний шум. Він допомагає не приймати рішень на піку паніки чи роздратування, зберігати зв’язок із собою та не губити сенс, навіть коли навколо багато напруги або невизначеності.</p>
         ${sec('Чому це ресурс?', 'Коли всередині є хоча б трохи спокою, відновлюється ясність погляду й повертається здатність діяти, а не лише реагувати. Це економить душевну енергію, допомагає легше переводити подих між складними справами й дає відчуття ґрунту під ногами.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у вмінні зробити коротку паузу перед відповіддю чи дією, помітити напругу в тілі та дати собі кілька хвилин тиші або заземлення без докорів за «повільність».</li>
           <li><strong>У стосунках і спілкуванні:</strong> у здатності говорити спокійніше, не підсилювати чужу тривогу чи конфлікт, тримати м’які, але чіткі межі та залишатися присутнім у розмові.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у покроковому підході замість спроби вирішити все за одну мить, у впорядкуванні хоча б однієї дрібниці та вмінні повернутися до головного завдання.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де мені зараз бракує внутрішньої тиші й як я можу створити для себе невеликий острівець спокою цього тижня?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> зупинитися на хвилину, зробити кілька повільних вдихів-видихів або прибрати один зайвий подразник навколо себе.</p>` },
      { name: 'Гідність', img: '05-hidnist.jpg', body:
        `<p>Гідність — це внутрішній орієнтир, який не дозволяє людині принижувати себе чи інших, навіть коли ситуація складається складно або хтось поводиться нерівноправно. Вона тримає відчуття власної цінності незалежно від оцінок, статусів чи тимчасових невдач.</p>
         ${sec('Чому це ресурс?', 'Коли людина спирається на гідність, зникає потреба виправдовуватися за право бути собою або терпіти знецінення, щоб «заслужити» прийняття. З’являється спокійна внутрішня зібраність, повага до власних кордонів і здатність говорити «так» або «ні» без приниження іншого.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у самоповазі без гордині й самобичування, у вмінні визнати свою помилку як досвід, а не як вирок власній цінності.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у рівноправному діалозі, де поважаються межі, голос і людська цінність кожного — і співрозмовника, і твоя власна.</li>
           <li><strong>У навчанні, роботі та складних життєвих ситуаціях:</strong> у чесності з собою, готовності діяти згідно з принципами й умінні зберігати внутрішню гідність навіть тоді, коли доводиться приймати непрості рішення.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де мені зараз важливо зберегти внутрішню гідність і спокійну самоповагу — у спілкуванні, рішеннях чи ставленні до себе?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> помітити один момент, де ти звично поступаєшся собою чи знецінюєш власні зусилля, і підтримати себе спокійним, шанобливим словом.</p>` },
      { name: 'Відповідальність', img: '06-vidpovidalnist.jpg', body:
        `<p>Відповідальність повертає людині відчуття авторства у власному житті: замість безпорадного «зі мною так сталося» з’являється спокійне «що я можу обрати і зробити в межах своїх сил». Вона тримає внутрішню зібраність, чесність перед собою та чітке розмежування між тим, за що відповідаю я, і тим, що належить іншим.</p>
         ${sec('Чому це ресурс?', 'Коли відповідальність не перетворюється на гіперконтроль чи провину за весь світ, вона дає стійкість і передбачуваність. Виконана обіцянка, вчасно прийняте рішення або чесне визнання власних меж знижують тривогу від невизначеності й зміцнюють довіру до себе.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у турботі про власний стан, вчасному відпочинку та вмінні не брати на себе більше, ніж реально можна витримати без виснаження.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у триманні слова, прозорих домовленостях, готовності говорити прямо замість натяків і повазі до права іншої людини відповідати за свої рішення.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у доведенні обраного кроку до завершення, уважності до наслідків своїх дій і здатності вчасно скоригувати план, якщо обставини змінилися.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> за що в моєму житті зараз справді важливо взяти усвідомлену відповідальність, а що варто спокійно відпустити як зону інших людей чи обставин?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> обрати одну важливу домовленість або справу й довести її до завершення у спокійному, посильному темпі.</p>` },
      { name: 'Турбота', img: '07-turbota.jpg', body:
        `<p>Турбота утримує людяність у щоденних діях і не дає життю перетворитися на сухий перелік обов’язків. Вона допомагає помічати живе, вразливе й цінне — у собі, в інших людях і в навколишньому просторі — та діяти м’яко, а не через тиск чи жорсткість.</p>
         ${sec('Чому це ресурс?', 'Коли турбота спрямована не лише назовні, а й усередину, вона стає джерелом відновлення, а не вичерпання. Тепла увага до базових потреб, спокійний жест підтримки або дбайливе ставлення до свого стану знижують емоційну напругу й додають відчуття захищеності.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у помічанні власної втоми, голоду, потреби в теплі, тиші чи відпочинку ще до того, як організм подасть сигнал тривоги, та в м’якому тоні внутрішнього діалогу.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у чуйності до стану іншої людини, у повазі до її темпу й меж, у малих знаках уваги, які створюють відчуття безпеки без нав’язливості.</li>
           <li><strong>У навчанні, роботі та побуті:</strong> у створенні доброзичливої атмосфери, дбайливому ставленні до спільних справ і речей та в умінні берегти ресурс — свій і команди.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де мені зараз не вистачає бережної турботи — про себе, близьких чи робочий простір — і що могло б стати проявом тепла вже сьогодні?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> зробити одну просту дбайливу річ для свого стану сьогодні (випити теплого чаю в тиші, зігрітися, відкласти зайве) або проявити м’яку увагу до когось поруч.</p>` },
      { name: 'Свобода', img: '08-svoboda.jpg', body:
        `<p>Свобода — це внутрішній простір, у якому людина здатна спиратися на власні цінності й обирати, а не діяти лише за інерцією, страхом чи чужим тиском. Вона тримає відчуття внутрішньої живості та самостійності навіть тоді, коли зовнішні обставини обмежують або ставлять жорсткі рамки.</p>
         ${sec('Чому це ресурс?', 'Коли з’являється внутрішня свобода, зменшується відчуття пастки й безвиході: навіть у складній ситуації людина бачить хоча б кілька варіантів реакції чи кроку. Це повертає подих, ясність і відчуття, що твоє внутрішнє «я» не зводиться до зовнішнього тиску.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у праві на власні думки, почуття та темп, у здатності не прив’язувати свою цінність до чужих очікувань і дозволяти собі живий, чесний вибір.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у повазі до своєї та чужої автономії, у вмінні бути в близькості без втрати себе й говорити «так» або «ні» без зайвого почуття провини.</li>
           <li><strong>У навчанні, творчості та справах:</strong> у пошуку власних рішень і сенсів, у сміливості думати ширше за звичні рамки та в умінні залишатися гнучким, коли плани потребують змін.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де мені зараз важливо відчути більше внутрішньої свободи й вибору — у думках, рішеннях чи повсякденному ритмі?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> зробити один усвідомлений вибір на свою користь сьогодні або звільнити хоча б кілька хвилин для того, що справді відгукується всередині.</p>` },
      { name: 'Розвиток', img: '09-rozvytok.jpg', body:
        `<p>Розвиток не дає внутрішньо «застрягти» в точці безвиході чи страху помилки. Він тримає відчуття руху вперед: навіть якщо темп зараз повільний, кожен крок, новий навик чи осмислений досвід роблять опору під ногами міцнішою. Це вибір залишатися живим і гнучким у змінному світі.</p>
         ${sec('Чому це ресурс?', 'Коли фокус зміщується з «я недостатньо добрий/розумний» на «я вчуся і поступово росту», зникає паралізуючий перфекціонізм і з’являється енергія. Навіть невеликий прогрес повертає відчуття компетентності, віри у власні сили та цікавості до завтрашнього дня.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у дозволі бути новачком, сприймати помилки як частину шляху, а не як поразку, та порівнювати себе лише із собою вчорашнім.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у готовності чути зворотний зв’язок без глухої оборони, ділитися власними відкриттями й надихатися досвідом інших без заздрощів.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у маленьких кроках до нової навички, освоєнні корисного інструменту, пробі іншого підходу до звичного завдання чи рефлексії власного досвіду.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> у якій сфері мені зараз хочеться зробити маленький крок уперед — без тиску, але з відчуттям росту й цікавості?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> обрати одну невелику навичку, ідею чи завдання й приділити йому 10–15 хвилин уже сьогодні.</p>` },
      { name: 'Людяність', img: '10-liudianist.jpg', body:
        `<p>Людяність не дає очерствіти під тиском труднощів, втоми чи байдужості навколо. Вона утримує головний орієнтир — за будь-якою роллю, помилкою чи статусом передусім бачити живу людину з її почуттями, вразливістю та гідністю.</p>
         ${sec('Чому це ресурс?', 'Щирий людський контакт, тепло й взаєморозуміння зігрівають сильніше за будь-які раціональні аргументи. Проявляючи людяність, ми не лише підтримуємо іншого, а й повертаємо собі відчуття близькості, сенсу та власної життєвої повноти.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у прийнятті власної недосконалості, у праві втомлюватися, помилятися й ставитися до себе з такою ж теплотою та співчуттям, як до близької людини.</li>
           <li><strong>У стосунках і спілкуванні:</strong> в емпатії, готовності почути іншого без поспішного осуду, у щирому слові підтримки, тактовності та повазі до чужого досвіду.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у доброзичливому середовищі, у готовності помітити, кому зараз важко, і в простих щоденних діях добра, які роблять простір навколо теплішим.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> де мені зараз важливо проявити більше тепла й людяності — до когось поруч чи передусім до самої себе?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> сказати одне щире слово вдячності або підтримки людині поруч і водночас помітити одну річ, за яку варто по-доброму подякувати собі.</p>` },
      { name: 'Віра', img: '11-vira.jpg', body:
        `<p>Віра — це внутрішня опора на сенс, добро й те, що за темрявою обов’язково настає світанок. Вона не заперечує труднощі й не ховається від реальності, а допомагає не втратити надію й триматися власних переконань, коли майбутнє здається непевним або надто складним.</p>
         ${sec('Чому це ресурс?', 'Коли всередині є хоча б маленька іскра віри — у себе, в людей, у вищий сенс чи у світло завтрашнього дня — зменшується відчуття безпорадності. Вона дає тиху витривалість, дозволяє зробити наступний крок навіть без стовідсоткових гарантій і зігріває душу у хвилини сумнівів.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у довірі до власних сил, у внутрішньому дозволі спиратися на інтуїцію й досвід, а також у м’якому нагадуванні собі: «я вже проходив/ла через непрості часи і впораюся з цим теж».</li>
           <li><strong>У стосунках і спілкуванні:</strong> у вірі в щирість і доброту людей, у здатності підтримати іншого не тиском, а тихим «я в тебе вірю», і в умінні зберігати довіру там, де це безпечно.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у готовності почати важливий крок без страху ідеалу, у терпінні до процесів, які потребують часу, і в збереженні відчуття сенсу навіть у рутинних діях.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> у що або на кого мені зараз найлегше спиратися з відчуттям віри й тихої надії — у власні сили, підтримку людей чи сенс того, що я роблю?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> згадати одну складну ситуацію з минулого, яку вдалося пройти, і коротко подякувати собі за те, що вистачило сил і віри рухатися далі.</p>` },
      { name: 'Надійність', img: '12-nadiinist.jpg', body:
        `<p>Надійність — це здатність залишатися собою й тримати курс, коли навколо штормить. Вона формує внутрішній фундамент, на якому тримається довіра до себе та світу: коли слова збігаються з діями, а важливі домовленості не зникають під тиском обставин чи настрою.</p>
         ${sec('Чому це ресурс?', 'У непередбачуваному світі будь-яка точка стабільності економить величезну кількість сил. Відчуття «на це можна спертися» — чи то на власну послідовність, чи на перевірену людину, чи на простий щоденний ритуал — помітно знижує тривогу й дає спокійну впевненість у завтрашньому дні.')}
         <h4>Як і в чому проявляється?</h4>
         <ul>
           <li><strong>У ставленні до себе:</strong> у дотриманні маленьких обіцянок самому собі, у регулярних підтримувальних ритуалах та в умінні залишатися на власному боці навіть у складні дні.</li>
           <li><strong>У стосунках і спілкуванні:</strong> у передбачуваності, чесності, вчасному «я буду поруч» і готовності попередити, якщо плани змінюються, замість зникати без пояснень.</li>
           <li><strong>У навчанні, роботі та повсякденних справах:</strong> у послідовності, уважності до строків і якості, в умінні тримати слово й не підводити тих, хто на тебе розраховує.</li>
         </ul>
         <p class="vmodal__q"><strong>Запитання:</strong> у чому зараз проявляється моя надійність — перед собою й іншими — і яка проста звичка чи домовленість дає мені найбільше відчуття стабільності?</p>
         <p class="vmodal__step"><strong>Маленький крок:</strong> обрати одну маленьку обіцянку собі або близькій людині й виконати її сьогодні спокійно й вчасно.</p>` }
    ];

    grid.innerHTML = VALUES.map((v, i) => `
      <li><button class="vcard" type="button" data-i="${i}" aria-pressed="false" aria-label="Цінність: ${v.name}">
        <span class="vcard__inner">
          <span class="vcard__face vcard__front"><img src="${D}${v.img}" alt="${v.name}" loading="lazy" width="540" height="720"></span>
          <span class="vcard__face vcard__back"></span>
        </span>
      </button></li>`).join('');

    const modal = document.createElement('div');
    modal.className = 'modal vmodal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal__overlay" data-close></div>
      <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="vmodal-title">
        <div class="modal__head">
          <h2 class="modal__title" id="vmodal-title"></h2>
          <button class="icon-btn" type="button" data-close aria-label="Закрити"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="modal__body vmodal__body"></div>
      </div>`;
    document.body.append(modal);
    const title = $('#vmodal-title', modal), body = $('.vmodal__body', modal), closeBtn = $('.icon-btn', modal);
    let current = null;

    function openModal(card, v) {
      title.textContent = v.name;
      body.innerHTML = v.body;
      body.scrollTop = 0;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn.focus({ preventScroll: true });
    }
    function closeModal() {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (current) {
        current.classList.remove('is-flipped');
        current.setAttribute('aria-pressed', 'false');
        current.focus({ preventScroll: true });
        current = null;
      }
    }

    grid.addEventListener('click', e => {
      const card = e.target.closest('.vcard');
      if (!card) return;
      const v = VALUES[+card.dataset.i];
      if (card.classList.contains('is-flipped')) return;
      // Картка починає перевертатися, а модальне вікно з'являється одразу — не чекаючи кінця анімації
      card.classList.add('is-flipped');
      card.setAttribute('aria-pressed', 'true');
      if (v.body) {
        current = card;
        openModal(card, v);
      } else {
        setTimeout(() => {
          card.classList.remove('is-flipped');
          card.setAttribute('aria-pressed', 'false');
        }, reduce ? 200 : 700);
      }
    });
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
    addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'Tab' && modal.classList.contains('open')) { e.preventDefault(); closeBtn.focus(); }
    });
  }

  /* ---------- Affect: міні-тест «Яка це емоція?» і чек-лист потреб ---------- */
  function initAffect() {
    initEmoTest();
    initNeedsChecklist();
  }

  function initEmoTest() {
    const form = $('#emotest-form');
    if (!form) return;
    const result = $('#emotest-result');
    const showBtn = $('[data-act="show"]', form);
    const groups = $$('.emotest__q', form);
    const popup = resultModal(result, 'Яка це емоція?');
    const RES = {
      'А': { t: 'Тривога, хвилювання, напруга очікування', s: 'психіка намагається захистити тебе від невідомості або помилки.', h: 'повільний видих (довший за вдих), стопи міцно на підлозі, виписати думки на папір і звузити фокус до одного кроку.' },
      'Б': { t: 'Злість, роздратування, фрустрація', s: 'порушені межі, накопичена втома або незгода з тим, що відбувається.', h: 'безпечно розвантажити тіло (потягнутися, струсити руки, зробити кілька енергійних видихів) і відокремити емоцію від різких слів чи рішень.' },
      'В': { t: 'Сум, втома, виснаження, пригніченість', s: 'ресурс на нулі або є переживання втрати, розчарування чи перевтоми.', h: 'не вимагати від себе бадьорості; дати собі тепло, воду, паузу або м’який контакт із тим, хто не оцінює.' },
      'Г': { t: 'Спокій, інтерес, рівновага або світлий підйом', s: 'зараз є внутрішній ресурс і відносно стійка точка опори.', h: 'помітити й закріпити цей стан, зробити щось приємне чи корисне у своєму темпі — або приберегти ресурс на важливу справу.' }
    };
    const ready = () => groups.every(g => $$('input:checked', g).length > 0);
    groups.forEach(g => g.addEventListener('change', e => {
      const checked = $$('input:checked', g);
      // не більше двох варіантів у кожному питанні
      if (checked.length > 2) e.target.checked = false;
      const on = $$('input:checked', g).length;
      $$('input', g).forEach(i => i.closest('.selftest__opt').classList.toggle('is-dim', on >= 2 && !i.checked));
      showBtn.disabled = !ready();
    }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!ready()) return;
      const score = { 'А': 0, 'Б': 0, 'В': 0, 'Г': 0 };
      $$('input:checked', form).forEach(i => { score[i.value]++; });
      const max = Math.max(...Object.values(score));
      const top = Object.keys(score).filter(k => score[k] === max);
      const items = top.map(k => `<div class="emotest__result-item"><h5>Переважає «${k}» → ${RES[k].t}</h5><p><strong>Що це за сигнал:</strong> ${RES[k].s}</p><p><strong>Що може допомогти зараз:</strong> ${RES[k].h}</p></div>`).join('');
      result.innerHTML = `<h4 class="selftest__result-title">Швидка розшифровка</h4>${items}<p class="emotest__note">Якщо відповіді розділилися — наприклад, «Б» і «В» — це теж норма. Часто під роздратуванням ховається звичайна втома, а під тривогою — брак відпочинку.</p><button class="selftest__btn selftest__btn--ghost emotest__again" type="button" data-act="again">Пройти ще раз</button>`;
      popup.open();
    });
    form.addEventListener('reset', () => {
      setTimeout(() => {
        $$('.selftest__opt', form).forEach(o => o.classList.remove('is-dim'));
        showBtn.disabled = true;
      });
    });
    result.addEventListener('click', e => {
      if (!e.target.closest('[data-act="again"]')) return;
      form.reset();
      result.hidden = true;
      result.innerHTML = '';
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  function initNeedsChecklist() {
    const list = $('#needs-checklist');
    if (!list) return;
    const status = $('#needs-status');
    const boxes = $$('input[type="checkbox"]', list);
    const update = () => {
      const n = boxes.filter(b => b.checked).length;
      status.classList.toggle('is-done', n >= 3);
      status.textContent = n === 0
        ? 'Відмічай те, що вже дав(ла) собі — або те, що зробиш просто зараз.'
        : n < 3 ? `Відмічено ${n} з ${boxes.length}. Навіть одна проста дія — це вже турбота про себе.`
        : `Відмічено ${n} з ${boxes.length} — ти дбаєш про свої потреби. Так тримати!`;
    };
    list.addEventListener('change', update);
  }

  /* ---------- Socialization і Cognition: тести «Так / Частково / Ні» ---------- */
  function initTriTests() {
    $$('.tritest').forEach(box => {
      const form = $('form', box);
      const result = $('.selftest__result', box);
      const showBtn = $('[type="submit"]', form);
      const groups = $$('.selftest__q', form);
      const popup = resultModal(result, $('h4', box).textContent);
      const tpl = key => { const t = $(`template[data-r="${key}"]`, box); return t ? t.innerHTML : ''; };
      form.addEventListener('change', () => { showBtn.disabled = !groups.every(g => $('input:checked', g)); });
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (showBtn.disabled) return;
        const a = groups.map(g => $('input:checked', g).value);
        const n = v => a.filter(x => x === v).length;
        const kind = box.dataset.kind;
        let html = `<p>«Так» — ${n('yes')}, «Частково» — ${n('part')}, «${kind === 'mind' ? 'Ще ні' : 'Ні'}» — ${n('no')}.</p>`;
        if (kind === 'circle') {
          // переважає варіант із найбільшою кількістю; за рівності — обережніший
          html += tpl(['no', 'part', 'yes'].sort((x, y) => n(y) - n(x))[0]);
        } else if (kind === 'balance') {
          if (n('yes') >= 3) html += tpl('yes');
          else {
            // запитання 1–3 — про ізоляцію, 4–5 — про виснаження
            const gap = list => list.reduce((s, v) => s + (v === 'no' ? 1 : v === 'part' ? .5 : 0), 0) / list.length;
            const iso = gap(a.slice(0, 3));
            const burn = gap(a.slice(3));
            if (iso >= burn) html += tpl('isolation');
            if (burn >= iso) html += tpl('burnout');
          }
        } else {
          const weak = groups.filter((g, i) => a[i] !== 'yes').map(g => $('legend strong', g).textContent.replace(/\.$/, ''));
          html += weak.length
            ? `<p>Де можна додати трохи опори або тиші:</p><ul class="pills">${weak.map(w => `<li>${w}</li>`).join('')}</ul><p>«Частково» або «Ще ні» — це не провал, а підказка.</p>`
            : '<p>Цього тижня ви відповіли «Так» на всі запитання.</p>';
        }
        result.innerHTML = `<h4 class="selftest__result-title">Ваш результат</h4>${html}<button class="selftest__btn selftest__btn--link" type="button" data-act="again">Пройти ще раз</button>`;
        popup.open();
      });
      form.addEventListener('reset', () => { showBtn.disabled = true; });
      result.addEventListener('click', e => {
        if (!e.target.closest('[data-act="again"]')) return;
        form.reset();
        result.hidden = true;
        form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      });
    });
  }

  /* ---------- Пам'ять розгорнутих блоків (до закриття браузера) ---------- */
  // Cookie без терміну дії живе, доки відкритий браузер. sessionStorage — запасний
  // варіант для перегляду файлів із комп'ютера, де cookie не працюють.
  const memory = (() => {
    const key = 'rp_open_' + pageKey;
    let state = {};
    try {
      const c = document.cookie.split('; ').find(x => x.startsWith(key + '='));
      const raw = c ? decodeURIComponent(c.slice(key.length + 1)) : sessionStorage.getItem(key);
      state = JSON.parse(raw) || {};
    } catch (e) { state = {}; }
    return {
      get: name => state[name],
      set(name, value) {
        state[name] = value;
        const raw = JSON.stringify(state);
        document.cookie = `${key}=${encodeURIComponent(raw)}; path=/; SameSite=Lax`;
        try { sessionStorage.setItem(key, raw); } catch (e) { /* вистачить cookie */ }
      }
    };
  })();

  function initDetailsMemory() {
    const list = $$('main details');
    const saved = memory.get('details') || '';
    // якщо кількість блоків на сторінці змінилася, старі позначки не застосовуємо
    if (saved.length === list.length) list.forEach((d, i) => { d.open = saved[i] === '1'; });
    list.forEach(d => d.addEventListener('toggle', () => memory.set('details', list.map(x => (x.open ? 1 : 0)).join(''))));
  }

  function initWheelMemory() {
    const accs = $$('#wheel-list .acc');
    if (!accs.length) return;
    const show = n => accs.forEach((a, i) => {
      a.classList.toggle('open', i === n);
      $('.acc__head', a).setAttribute('aria-expanded', i === n);
    });
    const saved = memory.get('wheel');
    if (saved !== undefined) show(saved);
    accs.forEach(a => $('.acc__head', a).addEventListener('click', () => memory.set('wheel', accs.findIndex(x => x.classList.contains('open')))));
  }

  /* ---------- Збільшення картинок у вікні ---------- */
  function initLightbox() {
    const isImage = a => /\.(jpe?g|png|webp|gif|svg)$/i.test(a.getAttribute('href'));
    const links = $$('main a[href]').filter(isImage);
    if (!links.length) return;
    links.forEach(a => {
      const alt = ($('img', a) || {}).alt || '';
      a.setAttribute('aria-label', `Збільшити: ${alt}`);
      a.setAttribute('aria-haspopup', 'dialog');
    });
    const modal = document.createElement('div');
    modal.className = 'modal modal--image';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal__overlay" data-close></div>
      <div class="zoombox" role="dialog" aria-modal="true" aria-label="Збільшене зображення">
        <button class="icon-btn zoombox__close" type="button" data-close aria-label="Закрити"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        <div class="zoombox__view" data-close><button class="zoombox__zoom" type="button"><img alt=""></button></div>
      </div>`;
    document.body.append(modal);
    const view = $('.zoombox__view', modal), zoom = $('.zoombox__zoom', modal), img = $('img', zoom), closeBtn = $('.zoombox__close', modal);
    let lastFocus = null;
    const setZoom = on => {
      modal.classList.toggle('is-zoomed', on);
      zoom.setAttribute('aria-label', on ? 'Зменшити зображення' : 'Ще збільшити зображення');
      view.scrollTo(0, 0);
      if (on) view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
    };
    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || !links.includes(a) || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      lastFocus = a;
      img.src = a.getAttribute('href');
      img.alt = ($('img', a) || {}).alt || '';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      setZoom(false);
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
    });
    zoom.addEventListener('click', () => setZoom(!modal.classList.contains('is-zoomed')));
    // закриваємо лише кліком по хрестику чи тлу, а не по самій картинці
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', e => {
      if (el === view && e.target !== view) return;
      close();
    }));
    addEventListener('keydown', e => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === closeBtn ? zoom : closeBtn).focus(); }
    });
  }

  function init() {
    buildHeader();
    buildFooter();
    initTransitions();
    initRipple();

    $$('.hero h1').forEach(splitWords);
    highlightHeadings();
    highlightSecondLine();
    $$('.hero').forEach(hero => {
      decorate(hero);
      initPhoto(hero);
      initMotion(hero);
    });
    initBlocks();
    initAbout();
    initDetailsMemory();
    initCase();
    initLightbox();
    initFocusTools();
    if (pageKey === 'home') {
      const apps = $$('.appear');
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        }), { threshold: .12 });
        apps.forEach(el => io.observe(el));
      } else apps.forEach(el => el.classList.add('in'));
    }
    if (pageKey === 'basic') { initStressTest(); initWheel(); initWheelMemory(); }
    if (pageKey === 'belief') initValues();
    if (pageKey === 'affect') initAffect();
    initTriTests();

    // Поява елементів
    const items = $$('.reveal');
    const show = () => items.forEach((el, i) => {
      el.style.setProperty('--d', 500 + i * 140);
      requestAnimationFrame(() => el.classList.add('in'));
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: .15 });
      items.forEach((el, i) => { el.style.setProperty('--d', 450 + i * 140); io.observe(el); });
    } else show();
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
