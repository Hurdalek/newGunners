/* ============================================================
   GUNNERS PUB — main.js
   ============================================================ */

'use strict';

/* ────────────────────────────────────────────────
   CONFIG — edit Sheet ID here if it changes
   ──────────────────────────────────────────────── */
const SHEET_ID = '10PTyJ9lLQyCvLgqXPB3A1QT1YhuYhkzkJN48gpwVbBA';

const SHEETS = {
  cs: { hours: 'hours_cs', program: 'program_cs', menu: 'menu_cs' },
  en: { hours: 'hours_en', program: 'program_en', menu: 'menu_en' },
  announce: 'oznameni',
};

/* ────────────────────────────────────────────────
   i18n DICTIONARY
   ──────────────────────────────────────────────── */
const DICT = {
  cs: {
    'nav.home':        'Domů',
    'nav.menu':        'Menu',
    'nav.hours':       'Otevírací doba',
    'nav.program':     'Program',
    'nav.gallery':     'Galerie',
    'nav.contact':     'Kontakt',
    'hero.eyebrow':    'Biskupcova 33 · Praha 3 · Žižkov',
    'hero.line1':      'Pivo, zápasy',
    'hero.line2':      '& Arsenal',
    'hero.sub':        'Sportovní bar pro pravé Gunners fanoušky. Na Žižkově od roku 2019.',
    'hero.cta1':       'Zobrazit menu',
    'hero.cta2':       'Program zápasů',
    'info.hours':      'Po–Ne 16:00–22:00',
    'info.location':   'Žižkov, Praha 3',
    'info.phone':      '+420 777 120 641',
    'info.club':       'Arsenal Fans Bar',
    'about.badge':     '⚽ Arsenal Fans Club Praha',
    'about.p1':        'Gunners Pub je místem, kde se setkávají skuteční fanoušci Arsenalu. V srdci Žižkova sledujeme každý zápas The Gunners — od Premier League až po pohárové souboje.',
    'about.p2':        'Zahraniční fanoušci jsou vítáni. Za každého <strong>match day</strong> je bar plný, atmosféra se nedá popsat. Přijďte to zažít.',
    'menu.title':      'Menu & Nápoje',
    'menu.eyebrow':    'Ceník',
    'menu.loading':    'Načítám menu…',
    'menu.error':      'Nepodařilo se načíst menu.',
    'menu.sheets':     'Menu se automaticky aktualizuje z Google Sheets',
    'hours.title':     'Otevírací doba',
    'hours.eyebrow':   'Kdy nás najdete',
    'hours.card':      'Otevírací hodiny',
    'contact.card':    'Rezervace & kontakt',
    'hours.note':      'Zavírací doba se prodlužuje dle obsazenosti a programu.',
    'hours.loading':   'Načítám…',
    'program.title':   'Program',
    'program.eyebrow': 'Nadcházející zápasy',
    'program.empty':   'Zatím žádné nadcházející zápasy.',
    'program.loading': 'Načítám program…',
    'gallery.title':   'Galerie',
    'gallery.eyebrow': 'Atmosféra baru',
    'contact.title':   'Kontakt & Rezervace',
    'contact.eyebrow': 'Najdete nás',
    'contact.phone':   'Telefon',
    'contact.email':   'E-mail',
    'contact.address': 'Adresa',
    'contact.tram':    'Zastávky: Biskupcova, Ohrada',
    'contact.map':     '📍 Otevřít v mapách',
    'footer.tagline':  'Emirates spirit on Žižkov',
    'matchday.label':  'Match Day',
    'matchday.live':   'sledujeme živě',
    'matchday.reserve':'Rezervovat místo',
    'popup.title':     'Důležitá zpráva',
    'popup.close':     'Zavřít',
    'announce.close':  '×',
    'hours.day':       'Den',
    'hours.open':      'Otevřeno',
    'info.since.label':'Na Žižkově od',
    'info.since':      'roku 2019',
    'sb.next':         'Příští zápas',
    'sb.live':         'Živě',
    'sb.ft':           'Konec',
    'sb.kickoff':      'Výkop',
    'sb.nofixture':    'Žádný nadcházející zápas',
  },
  en: {
    'nav.home':        'Home',
    'nav.menu':        'Menu',
    'nav.hours':       'Opening hours',
    'nav.program':     'Schedule',
    'nav.gallery':     'Gallery',
    'nav.contact':     'Contact',
    'hero.eyebrow':    'Biskupcova 33 · Prague 3 · Žižkov',
    'hero.line1':      'Beer, matches',
    'hero.line2':      '& Arsenal',
    'hero.sub':        'The Arsenal fans bar in the heart of Žižkov, Prague. Gunners welcome.',
    'hero.cta1':       'View menu',
    'hero.cta2':       'Match schedule',
    'info.hours':      'Mon–Sun 4:00–10:00 pm',
    'info.location':   'Žižkov, Prague 3',
    'info.phone':      '+420 777 120 641',
    'info.club':       'Arsenal Fans Bar',
    'about.badge':     '⚽ Arsenal Fans Club Prague',
    'about.p1':        'Gunners Pub is where true Arsenal supporters meet. In the heart of Žižkov, we watch every match — from the Premier League to cup battles.',
    'about.p2':        'International fans are always welcome. On every <strong>match day</strong> the place is packed and the atmosphere is electric. Come experience it.',
    'menu.title':      'Menu & Drinks',
    'menu.eyebrow':    'Price list',
    'menu.loading':    'Loading menu…',
    'menu.error':      'Could not load menu.',
    'menu.sheets':     'Menu is automatically updated from Google Sheets',
    'hours.title':     'Opening Hours',
    'hours.eyebrow':   'When to find us',
    'hours.card':      'Opening hours',
    'contact.card':    'Reservation & Contact',
    'hours.note':      'Closing time may extend depending on attendance and schedule.',
    'hours.loading':   'Loading…',
    'program.title':   'Schedule',
    'program.eyebrow': 'Upcoming fixtures',
    'program.empty':   'No upcoming fixtures yet.',
    'program.loading': 'Loading schedule…',
    'gallery.title':   'Gallery',
    'gallery.eyebrow': 'Bar atmosphere',
    'contact.title':   'Contact & Reservations',
    'contact.eyebrow': 'Find us',
    'contact.phone':   'Phone',
    'contact.email':   'E-mail',
    'contact.address': 'Address',
    'contact.tram':    'Tram stops: Biskupcova, Ohrada',
    'contact.map':     '📍 Open in Maps',
    'footer.tagline':  'Emirates spirit on Žižkov',
    'matchday.label':  'Match Day',
    'matchday.live':   'watching live',
    'matchday.reserve':'Reserve a seat',
    'popup.title':     'Important notice',
    'popup.close':     'Close',
    'announce.close':  '×',
    'hours.day':       'Day',
    'hours.open':      'Open',
    'info.since.label':'In Žižkov since',
    'info.since':      '2019',
    'sb.next':         'Next fixture',
    'sb.live':         'Live',
    'sb.ft':           'Full time',
    'sb.kickoff':      'Kick-off',
    'sb.nofixture':    'No upcoming fixture',
  }
};

/* ────────────────────────────────────────────────
   STATE
   ──────────────────────────────────────────────── */
let currentLang = localStorage.getItem('gp_lang') || 'cs';

/* ────────────────────────────────────────────────
   HELPERS
   ──────────────────────────────────────────────── */
function t(key) {
  return (DICT[currentLang] || DICT.cs)[key] || key;
}

function norm(s) {
  return String(s || '').trim()
    .normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

async function fetchSheet(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url, { cache: 'no-store' });
  const txt = await res.text();
  if (!txt.includes('google.visualization')) throw new Error(`Sheet "${sheetName}" not accessible.`);
  const json = JSON.parse(txt.substring(txt.indexOf('{'), txt.lastIndexOf(')')));
  return (json.table.rows || []).map(r =>
    (r.c || []).map(c => (c ? String(c.v ?? '').trim() : ''))
  );
}

function parseDate(raw) {
  const s = String(raw || '').trim();
  const m = /^date\(\s*(\d{4})\s*,\s*(\d{1,2})\s*,\s*(\d{1,2})\s*\)$/i.exec(s);
  if (m) return new Date(+m[1], +m[2], +m[3]);
  const nums = s.match(/\d+/g);
  if (nums && nums.length >= 2) {
    const dt = new Date(nums[2] ? +nums[2] : new Date().getFullYear(), +nums[1] - 1, +nums[0]);
    if (!isNaN(dt)) return dt;
  }
  return new Date(0);
}

function fmtDay(d)   { return d.getDate(); }
function fmtMonth(d) {
  const ms = { cs: ['led','úno','bře','dub','kvě','čvn','čvc','srp','zář','říj','lis','pro'],
               en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] };
  return (ms[currentLang] || ms.cs)[d.getMonth()];
}

function startOfDay(d) {
  const x = new Date(d); x.setHours(0,0,0,0); return x.getTime();
}

/* ────────────────────────────────────────────────
   LANGUAGE
   ──────────────────────────────────────────────── */
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('gp_lang', lang);
  document.documentElement.lang = lang;

  // Update button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Translate static elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'BUTTON') el.value = val;
    else el.innerHTML = val;
  });

  // Reload dynamic content
  loadHours();
  loadProgram();
  loadAnnounce();
  loadMenu();
  loadScoreboard();
}

/* ────────────────────────────────────────────────
   ANNOUNCEMENT BANNER (top bar)
   ──────────────────────────────────────────────── */
async function loadAnnounce() {
  const banner = document.getElementById('announceBanner');
  if (!banner) return;
  try {
    const rows = await fetchSheet(SHEETS.announce);
    // Find first active row
    const active = rows.find(r => /^(ano|yes|true|1)$/i.test(r[0]));
    if (!active) {
      banner.classList.remove('visible');
      document.body.classList.remove('has-banner');
      return;
    }
    // cols: 0=aktivni, 1=typ, 2=zprava_cs, 3=zprava_en, 4=tlacitko_cs, 5=tlacitko_en, 6=odkaz
    const typ  = (active[1] || 'info').toLowerCase();
    const msg  = currentLang === 'en' ? (active[3] || active[2]) : (active[2] || active[3]);
    const bar = banner.querySelector('.announce-bar');
    bar.className = `announce-bar type-${typ}`;
    banner.querySelector('.ann-text').textContent = msg || '';
    banner.classList.add('visible');
    document.body.classList.add('has-banner');
    // offset nav + mobile menu
    const navEl = document.getElementById('mainNav');
    navEl.style.top = banner.offsetHeight + 'px';
    const mobileMenuEl = document.getElementById('mobileMenu');
    if (mobileMenuEl) {
      mobileMenuEl.style.top = (banner.offsetHeight + navEl.offsetHeight) + 'px';
    }
  } catch(e) {
    banner.classList.remove('visible');
    document.body.classList.remove('has-banner');
  }
}

/* ────────────────────────────────────────────────
   POPUP (speciální zpráva - modal)
   ──────────────────────────────────────────────── */
async function loadPopup() {
  try {
    const rows = await fetchSheet(SHEETS.announce);
    // Row with col[7] = popup (popup column)
    // Structure: aktivni | typ | zprava_cs | zprava_en | tlacitko_cs | tlacitko_en | odkaz | zobrazit_popup
    const active = rows.find(r => /^(ano|yes|true|1)$/i.test(r[0]) && /^(ano|yes|true|1)$/i.test(r[7] || ''));
    if (!active) return;

    const msg     = currentLang === 'en' ? (active[3] || active[2]) : (active[2] || active[3]);
    const btnText = currentLang === 'en' ? (active[5] || active[4]) : (active[4] || active[5]);
    const link    = active[6] || '';

    const overlay = document.getElementById('popupOverlay');
    const msgEl   = document.getElementById('popupMessage');
    const ctaEl   = document.getElementById('popupCta');

    if (!overlay || !msgEl) return;

    msgEl.innerHTML = msg || '';
    if (btnText && link && ctaEl) {
      ctaEl.textContent = btnText;
      ctaEl.href = link;
      ctaEl.style.display = 'block';
    } else if (ctaEl) {
      ctaEl.style.display = 'none';
    }

    // Show popup (not more than once per session unless forced)
    const seen = sessionStorage.getItem('gp_popup_seen');
    if (!seen) {
      setTimeout(() => overlay.classList.add('open'), 800);
    }
  } catch(e) { /* silent */ }
}

/* ────────────────────────────────────────────────
   MENU
   ──────────────────────────────────────────────── */
const menuCache = {}; // cache per language

async function loadMenu() {
  const container = document.getElementById('menuContainer');
  if (!container) return;

  const lang = currentLang;
  if (!menuCache[lang]) {
    container.innerHTML = `<p class="menu-loading">${t('menu.loading')}</p>`;
    try {
      const rows = await fetchSheet(SHEETS[lang].menu);
      // cols: 0=kategorie, 1=emoji, 2=nazev, 3=cena, 4=poznamka
      menuCache[lang] = {};
      rows
        .filter(r => r[0] && !/^kategorie$|^category$|^kategorie$/i.test(r[0]))
        .forEach(r => {
          const cat = r[0].trim();
          if (!menuCache[lang][cat]) menuCache[lang][cat] = { emoji: r[1] || '', items: [] };
          menuCache[lang][cat].items.push({ name: r[2], price: r[3], note: r[4] });
        });
    } catch(e) {
      container.innerHTML = `<div class="menu-error">${t('menu.error')}</div>`;
      return;
    }
  }
  const menuData = menuCache[lang];

  const cats = Object.keys(menuData);
  if (!cats.length) { container.innerHTML = `<div class="menu-error">${t('menu.error')}</div>`; return; }

  // Tabs
  const tabsHtml = cats.map((cat, i) =>
    `<button class="menu-tab${i === 0 ? ' active' : ''}" data-cat="${cat}">
      ${menuData[cat].emoji ? menuData[cat].emoji + ' ' : ''}${cat}
    </button>`
  ).join('');

  // Panels
  const panelsHtml = cats.map((cat, i) => {
    const rows = menuData[cat].items.map(item => `
      <div class="menu-row">
        <div>
          <div class="menu-item-name">${item.name}</div>
          ${item.note ? `<div class="menu-item-note">${item.note}</div>` : ''}
        </div>
        <div class="menu-item-price">${item.price ? item.price + ' Kč' : ''}</div>
      </div>`).join('');
    return `<div class="menu-panel${i === 0 ? ' active' : ''}" id="menu-panel-${i}" data-cat="${cat}">${rows}</div>`;
  }).join('');

  container.innerHTML = `
    <div class="menu-tabs" role="tablist">${tabsHtml}</div>
    <div class="menu-panels">${panelsHtml}</div>
    <p class="sheets-indicator">
      <span class="sheets-dot"></span>
      ${t('menu.sheets')}
    </p>`;

  // Tab click
  container.querySelectorAll('.menu-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.menu-tab').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = container.querySelector(`.menu-panel[data-cat="${btn.dataset.cat}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

function renderMenuPanel(cat) {
  // Re-render if lang changed (no lang difference in menu items but keeps structure fresh)
  // Sheets menu has no language split so nothing to change; just in case
}

/* ────────────────────────────────────────────────
   HOURS
   ──────────────────────────────────────────────── */
async function loadHours() {
  const el = document.getElementById('hoursBody');
  if (!el) return;
  el.innerHTML = `<div class="hours-row"><span class="hours-day">${t('hours.loading')}</span></div>`;

  const daysCs = ['pondeli','utery','streda','ctvrtek','patek','sobota','nedele'];
  const daysEn = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const todayName = (currentLang === 'en' ? daysEn : daysCs)[todayIdx];

  try {
    const rows = await fetchSheet(SHEETS[currentLang].hours);
    const data = rows
      .map(r => [r[0]||'', r[1]||'', r[2]||''])
      .filter(r => r[0] && !/^den$|^day$/i.test(r[0]));

    if (!data.length) { el.innerHTML = '<div class="hours-row"><span class="hours-day muted">—</span></div>'; return; }

    el.innerHTML = data.map(([day, open, note]) => {
      const isToday = norm(day) === todayName;
      return `<div class="hours-row${isToday ? ' today' : ''}">
        <div>
          <div class="hours-day">${day}</div>
          ${note ? `<div class="hours-note">${note}</div>` : ''}
        </div>
        <div class="hours-time">${open}</div>
      </div>`;
    }).join('');
  } catch(e) {
    el.innerHTML = `<div class="hours-row"><span class="hours-day muted">—</span></div>`;
  }
}

/* ────────────────────────────────────────────────
   PROGRAM
   ──────────────────────────────────────────────── */
async function loadProgram() {
  const el = document.getElementById('programList');
  if (!el) return;
  el.innerHTML = `<li class="prog-empty">${t('program.loading')}</li>`;

  try {
    const rows = await fetchSheet(SHEETS[currentLang].program);
    const today = startOfDay(new Date());

    const data = rows
      .filter(r => r[0] && !/^datum$|^date$/i.test(r[0]))
      .map(r => ({ dateObj: parseDate(r[0]), league: r[1]||'', match: r[2]||'' }))
      .sort((a, b) => a.dateObj - b.dateObj);

    if (!data.length) {
      el.innerHTML = `<li class="prog-empty">${t('program.empty')}</li>`;
      return;
    }

    // Check for today's match → show matchday banner
    const todayMatch = data.find(d => startOfDay(d.dateObj) === today);
    renderMatchdayBanner(todayMatch);

    el.innerHTML = data.map(({ dateObj, league, match }) => {
      const isToday = startOfDay(dateObj) === today;
      const badgeText = isToday
        ? (currentLang === 'en' ? 'Today' : 'Dnes')
        : league.split(' ')[0].substring(0, 3).toUpperCase();
      return `<li class="program-item${isToday ? ' today' : ''}">
        <div class="prog-date-box">
          <span class="prog-date-day">${fmtDay(dateObj)}</span>
          <span class="prog-date-month">${fmtMonth(dateObj)}</span>
        </div>
        <div class="prog-info">
          <div class="prog-match">${match}</div>
          <div class="prog-league">${league}</div>
        </div>
        <div class="prog-badge">${isToday ? (currentLang === 'en' ? 'Today' : 'Dnes') : badgeText}</div>
      </li>`;
    }).join('');
  } catch(e) {
    el.innerHTML = `<li class="prog-empty">${t('program.empty')}</li>`;
  }
}

/* ────────────────────────────────────────────────
   MATCHDAY BANNER
   ──────────────────────────────────────────────── */
async function renderMatchdayBanner(todayMatch) {
  const banner = document.getElementById('matchdayBanner');
  if (!banner) return;

  // Also check manual override in Sheets (col[8] = matchday_override: ANO/NE/AUTO)
  let showBanner = !!todayMatch;
  let matchText = todayMatch ? todayMatch.match : '';

  try {
    const rows = await fetchSheet(SHEETS.announce);
    const overrideRow = rows.find(r => r[8]);
    if (overrideRow) {
      const val = (overrideRow[8] || '').toLowerCase();
      if (val === 'ano' || val === 'yes') {
        showBanner = true;
        matchText = overrideRow[9] || matchText; // optional custom text in col 9
      } else if (val === 'ne' || val === 'no') {
        showBanner = false;
      }
      // 'auto' = keep computed value
    }
  } catch(e) { /* use computed value */ }

  if (showBanner) {
    const label  = banner.querySelector('.matchday-label');
    const text   = banner.querySelector('.matchday-text');
    const reserve = banner.querySelector('.matchday-reserve');
    if (label) label.textContent = t('matchday.label');
    if (text && matchText) text.textContent = matchText;
    if (reserve) reserve.textContent = t('matchday.reserve');
    banner.classList.add('visible');
  } else {
    banner.classList.remove('visible');
  }
}

/* ────────────────────────────────────────────────
   HERO SLIDER
   ──────────────────────────────────────────────── */
function initSlider() {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots   = [...document.querySelectorAll('.hero-dot')];
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function play() { timer = setInterval(() => goTo(current + 1), 5000); }
  function stop() { clearInterval(timer); }

  document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => { stop(); goTo(current - 1); play(); });
  document.querySelector('.hero-arrow.next')?.addEventListener('click', () => { stop(); goTo(current + 1); play(); });

  const hero = document.getElementById('hero');
  hero?.addEventListener('mouseenter', stop);
  hero?.addEventListener('mouseleave', play);

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play();
}

/* ────────────────────────────────────────────────
   PARALLAX (hero images scroll)
   ──────────────────────────────────────────────── */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hero = document.getElementById('hero');
  if (!hero) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroH = hero.offsetHeight;
        if (scrollY <= heroH) {
          const offset = scrollY * 0.35;
          hero.querySelectorAll('.hero-slide img').forEach(img => {
            img.style.transform = `translateY(${offset}px)`;
          });
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ────────────────────────────────────────────────
   NAV SCROLL & MOBILE MENU
   ──────────────────────────────────────────────── */
function initNav() {
  const nav  = document.getElementById('mainNav');
  const hamb = document.getElementById('hambBtn');
  const mob  = document.getElementById('mobileMenu');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Hamburger
  hamb?.addEventListener('click', () => {
    const open = mob?.classList.toggle('open');
    hamb.classList.toggle('open', open);
    hamb.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close mobile menu on link click
  mob?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mob.classList.remove('open');
      hamb?.classList.remove('open');
      hamb?.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ────────────────────────────────────────────────
   SCROLL REVEAL
   ──────────────────────────────────────────────── */
function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ────────────────────────────────────────────────
   LIGHTBOX
   ──────────────────────────────────────────────── */
function initLightbox() {
  const overlay = document.getElementById('lightbox');
  const imgEl   = document.getElementById('lightboxImg');
  if (!overlay || !imgEl) return;

  const items   = [...document.querySelectorAll('.gallery-item[data-src]')];
  let current   = 0;

  function open(idx) {
    current = idx;
    imgEl.src = items[idx].dataset.src;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    imgEl.src = '';
  }

  function prev() { open((current - 1 + items.length) % items.length); }
  function next() { open((current + 1) % items.length); }

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));

  document.getElementById('lightboxClose')?.addEventListener('click', close);
  document.getElementById('lightboxPrev')?.addEventListener('click', prev);
  document.getElementById('lightboxNext')?.addEventListener('click', next);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
}

/* ────────────────────────────────────────────────
   POPUP
   ──────────────────────────────────────────────── */
function initPopup() {
  const overlay = document.getElementById('popupOverlay');
  if (!overlay) return;

  document.getElementById('popupClose')?.addEventListener('click', () => {
    overlay.classList.remove('open');
    sessionStorage.setItem('gp_popup_seen', '1');
  });
  document.getElementById('popupSkip')?.addEventListener('click', () => {
    overlay.classList.remove('open');
    sessionStorage.setItem('gp_popup_seen', '1');
  });
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.classList.remove('open');
      sessionStorage.setItem('gp_popup_seen', '1');
    }
  });
}

/* ────────────────────────────────────────────────
   LANG BUTTONS
   ──────────────────────────────────────────────── */
function initLang() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
}

/* ────────────────────────────────────────────────
   ANNOUNCE BANNER CLOSE
   ──────────────────────────────────────────────── */
function initAnnounceBanner() {
  document.getElementById('annClose')?.addEventListener('click', () => {
    const banner = document.getElementById('announceBanner');
    banner?.classList.remove('visible');
    document.body.classList.remove('has-banner');
    document.getElementById('mainNav').style.top = '0';
  });
}

/* ────────────────────────────────────────────────
   FOOTER YEAR
   ──────────────────────────────────────────────── */
function setYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ════════════════════════════════════════════════
   ARSENAL LIVE SCOREBOARD — football-data.org API
   Free tier: PL, UCL, FA Cup, EL — current season
   Arsenal team ID: 57
   ════════════════════════════════════════════════ */

const FD_KEY       = '82d9d3df9c9e4b559651b5133e547b5a';
const FD_BASE      = 'https://api.football-data.org/v4';
const ARSENAL_ID   = 57;   // football-data.org Arsenal ID

let sbPollTimer      = null;
let sbCountdownTimer = null;

async function fdGet(endpoint) {
  const res = await fetch(`${FD_BASE}${endpoint}`, {
    headers: { 'X-Auth-Token': FD_KEY }
  });
  if (!res.ok) throw new Error(`FD API ${res.status}`);
  return res.json();
}

/* Build ticker HTML */
function buildTicker(items) {
  const html = items.map(i =>
    `<span class="ticker-item"><span class="ticker-dot"></span>${i}</span>`
  ).join('');
  return `<div class="ticker-track">${html}${html}</div>`;
}

/* Format scorers from football-data.org goals array */
function formatScorers(goals, teamId) {
  if (!goals || !goals.length) return '';
  return goals
    .filter(g => g.team?.id === teamId && g.type !== 'OWN')
    .map(g => `⚽ ${g.scorer?.name?.split(' ').pop() || '?'} ${g.minute}'${g.injuryTime ? '+'+g.injuryTime : ''}`)
    .join(' · ');
}

function sbLabel() {
  return currentLang === 'en'
    ? 'Upcoming fixtures · Gunners Pub'
    : 'Nadcházející zápasy · Gunners Pub';
}

/* Get crest URL directly from football-data.org API response */
function getCrestUrl(team) {
  // football-data.org provides crest URLs that are publicly embeddable
  return team?.crest || null;
}

/* Render a match into the scoreboard element */
function renderMatch(el, match, tickerItems) {
  const ticker = buildTicker(tickerItems);

  const homeTeam = match.homeTeam;
  const awayTeam = match.awayTeam;
  const status   = match.status; // SCHEDULED, IN_PLAY, PAUSED, FINISHED, etc.
  const minute   = match.minute || null;
  const comp     = match.competition?.name || '';

  const arsenalIsHome = homeTeam.id === ARSENAL_ID;
  const oppTeam       = arsenalIsHome ? awayTeam : homeTeam;

  const arsenalBadge = `<div class="sb-team-badge home"><img src="./images/arsenalogo.png" alt="Arsenal FC"></div>`;

  const oppCrest = getCrestUrl(oppTeam);
  const oppBadge = oppCrest
    ? `<div class="sb-team-badge opp"><img src="${oppCrest}" alt="${oppTeam.shortName || oppTeam.name}" onerror="this.parentElement.innerHTML='<span class=\"opp-emoji\">🛡️</span>'"></div>`
    : `<div class="sb-team-badge opp"><span class="opp-emoji">🛡️</span></div>`;

  const score      = match.score;
  const homeScore  = score?.fullTime?.home ?? score?.halfTime?.home ?? '–';
  const awayScore  = score?.fullTime?.away ?? score?.halfTime?.away ?? '–';
  const arsenalScore = arsenalIsHome ? homeScore : awayScore;
  const oppScore     = arsenalIsHome ? awayScore : homeScore;

  let centerHtml = '';

  /* ── LIVE ── */
  if (status === 'IN_PLAY' || status === 'PAUSED') {
    clearInterval(sbCountdownTimer); sbCountdownTimer = null;
    const minuteStr = minute ? `${minute}'` : '';
    const halfLabel = status === 'PAUSED'
      ? (currentLang === 'en' ? 'Half-time' : 'Poločas')
      : '';
    const goals = match.goals || [];
    const arsenalScorers = formatScorers(goals, ARSENAL_ID);

    centerHtml = `
      <div class="sb-center">
        <div class="sb-state live">
          <span style="width:6px;height:6px;background:#fff;border-radius:50%;display:inline-block;margin-right:5px;animation:pulseDot 1s infinite;"></span>
          ${minuteStr}${halfLabel ? ' · ' + halfLabel : ''}
        </div>
        <div class="sb-score">
          <span class="sb-score-num home">${arsenalScore}</span>
          <span class="sb-score-sep">:</span>
          <span class="sb-score-num">${oppScore}</span>
        </div>
        ${arsenalScorers ? `<div class="sb-scorers">${arsenalScorers}</div>` : ''}
        <div class="sb-time">${comp}</div>
      </div>`;

    if (!sbPollTimer) {
      sbPollTimer = setInterval(() => loadScoreboard(), 60000);
    }
  }

  /* ── FINISHED ── */
  else if (status === 'FINISHED' || status === 'AWARDED') {
    clearInterval(sbPollTimer); sbPollTimer = null;
    clearInterval(sbCountdownTimer); sbCountdownTimer = null;

    const fScore   = score?.fullTime;
    const fHome    = fScore?.home ?? '–';
    const fAway    = fScore?.away ?? '–';
    const fArsenal = arsenalIsHome ? fHome : fAway;
    const fOpp     = arsenalIsHome ? fAway : fHome;
    const won  = fArsenal > fOpp;
    const drew = fArsenal === fOpp;
    const resultLabel = won  ? (currentLang === 'en' ? '✅ Win' : '✅ Výhra')
                      : drew ? (currentLang === 'en' ? '🤝 Draw' : '🤝 Remíza')
                             : (currentLang === 'en' ? '❌ Loss' : '❌ Prohra');
    const goals = match.goals || [];
    const arsenalScorers = formatScorers(goals, ARSENAL_ID);

    centerHtml = `
      <div class="sb-center">
        <div class="sb-state ft">${currentLang === 'en' ? 'Full time' : 'Konec'}</div>
        <div class="sb-score">
          <span class="sb-score-num home">${fArsenal}</span>
          <span class="sb-score-sep" style="animation:none;opacity:1;">:</span>
          <span class="sb-score-num">${fOpp}</span>
        </div>
        ${arsenalScorers ? `<div class="sb-scorers">${arsenalScorers}</div>` : ''}
        <div class="sb-time">${resultLabel} · ${comp}</div>
      </div>`;
  }

  /* ── SCHEDULED / UPCOMING ── */
  else {
    clearInterval(sbPollTimer); sbPollTimer = null;

    const kickoff  = new Date(match.utcDate);
    const now      = Date.now();
    const diffMs   = kickoff - now;
    const isToday  = startOfDay(kickoff) === startOfDay(new Date());

    const kickoffTime = kickoff.toLocaleTimeString(
      currentLang === 'en' ? 'en-GB' : 'cs-CZ',
      { hour: '2-digit', minute: '2-digit' }
    );
    const kickoffDate = kickoff.toLocaleDateString(
      currentLang === 'en' ? 'en-GB' : 'cs-CZ',
      { day: 'numeric', month: 'short' }
    );

    const renderCountdown = () => {
      const diff = kickoff - Date.now();
      if (diff <= 0) {
        clearInterval(sbCountdownTimer); sbCountdownTimer = null;
        loadScoreboard(); return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const cdEl = document.getElementById('sbCountdown');
      if (cdEl) cdEl.textContent = h > 0 ? `${h}h ${m}m` : m > 0 ? `${m}m ${s}s` : `${s}s`;
    };

    let countdownStr = '';
    if (diffMs > 0 && isToday) {
      const h = Math.floor(diffMs / 3600000);
      const m = Math.floor((diffMs % 3600000) / 60000);
      const s = Math.floor((diffMs % 60000) / 1000);
      countdownStr = h > 0 ? `${h}h ${m}m` : m > 0 ? `${m}m ${s}s` : `${s}s`;
    } else if (diffMs > 0) {
      const days = Math.ceil(diffMs / 86400000);
      countdownStr = currentLang === 'en'
        ? (days === 1 ? 'Tomorrow' : `In ${days} days`)
        : (days === 1 ? 'Zítra' : `Za ${days} dní`);
    }

    const stateLabel = isToday
      ? (currentLang === 'en' ? 'Today · Kick-off' : 'Dnes · Výkop')
      : (currentLang === 'en' ? 'Next fixture' : 'Příští zápas');

    centerHtml = `
      <div class="sb-center">
        <div class="sb-state upcoming">${stateLabel}</div>
        <div class="sb-countdown" id="sbCountdown">${countdownStr}</div>
        <div class="sb-time">${kickoffDate} · ${kickoffTime} · ${comp}</div>
      </div>`;

    if (isToday && diffMs > 0) {
      clearInterval(sbCountdownTimer);
      sbCountdownTimer = setInterval(renderCountdown, 1000);
    }
  }

  el.innerHTML = `
    <div class="scoreboard-header">
      <span class="scoreboard-header-label">${sbLabel()}</span>
      <span class="scoreboard-header-live"><span class="scoreboard-live-dot"></span>LIVE</span>
    </div>
    <div class="scoreboard-body">
      <div class="sb-team">
        ${arsenalIsHome ? arsenalBadge : oppBadge}
        <div class="sb-team-name${arsenalIsHome ? ' home' : ''}">
          ${arsenalIsHome ? 'Arsenal' : (oppTeam.shortName || oppTeam.name || '?')}
        </div>
      </div>
      ${centerHtml}
      <div class="sb-team">
        ${!arsenalIsHome ? arsenalBadge : oppBadge}
        <div class="sb-team-name${!arsenalIsHome ? ' home' : ''}">
          ${!arsenalIsHome ? 'Arsenal' : (oppTeam.shortName || oppTeam.name || '?')}
        </div>
      </div>
    </div>
    <div class="scoreboard-ticker">${ticker}</div>`;

  /* Update match day banner */
  const isToday = startOfDay(new Date(match.utcDate)) === startOfDay(new Date());
  if (isToday) {
    const kickoff = new Date(match.utcDate);
    const timeStr = kickoff.toLocaleTimeString(
      currentLang === 'en' ? 'en-GB' : 'cs-CZ',
      { hour: '2-digit', minute: '2-digit' }
    );
    const banner = document.getElementById('matchdayBanner');
    if (banner) {
      banner.querySelector('.matchday-text').textContent =
        `Arsenal vs ${oppTeam.shortName || oppTeam.name} · ${currentLang === 'en' ? 'Today' : 'Dnes'} ${timeStr}`;
      banner.classList.add('visible');
    }
  }
}

/* ── Main scoreboard loader ── */
async function loadScoreboard() {
  const el = document.getElementById('scoreboardWidget');
  if (!el) return;

  const tickerBase = [
    'Gunners Pub · Biskupcova 33 · Praha 3 · Žižkov',
    currentLang === 'en' ? 'Open daily from 4pm' : 'Otevřeno denně od 16:00',
    currentLang === 'en' ? 'Every Arsenal game live on the big screen' : 'Každý zápas Arsenalu živě na velkém plátně',
    'Est. 2019 · Žižkov, Praha 3',
  ];

  try {
    /* football-data.org: fetch Arsenal's matches, filtered to next/current */
    const data = await fdGet(`/teams/${ARSENAL_ID}/matches?status=SCHEDULED,IN_PLAY,PAUSED,FINISHED&limit=10`);
    const matches = data.matches || [];

    const now = Date.now();

    /* Find live match first */
    let current = matches.find(m => m.status === 'IN_PLAY' || m.status === 'PAUSED');

    /* Then today's scheduled */
    if (!current) {
      current = matches.find(m => {
        const d = new Date(m.utcDate);
        return m.status === 'SCHEDULED' && startOfDay(d) === startOfDay(new Date());
      });
    }

    /* Then most recent finished (within last 3h) */
    if (!current) {
      current = matches.slice().reverse().find(m => {
        const d = new Date(m.utcDate);
        return m.status === 'FINISHED' && (now - d.getTime()) < 3 * 3600000;
      });
    }

    /* Then next upcoming */
    if (!current) {
      current = matches.find(m => m.status === 'SCHEDULED' && new Date(m.utcDate) > now);
    }

    /* Build ticker from next 4 upcoming */
    const upcoming = matches
      .filter(m => m.status === 'SCHEDULED' && new Date(m.utcDate) > now)
      .slice(0, 4);

    const upcomingTicker = upcoming.map(m => {
      const isHome = m.homeTeam.id === ARSENAL_ID;
      const opp    = isHome ? (m.awayTeam.shortName || m.awayTeam.name) : (m.homeTeam.shortName || m.homeTeam.name);
      const d      = new Date(m.utcDate);
      const dateStr = d.toLocaleDateString(
        currentLang === 'en' ? 'en-GB' : 'cs-CZ',
        { day: 'numeric', month: 'short' }
      );
      return `Arsenal vs ${opp} · ${dateStr}`;
    });

    const tickerItems = [...tickerBase, ...upcomingTicker];

    if (!current) {
      el.innerHTML = `
        <div class="scoreboard-header">
          <span class="scoreboard-header-label">${sbLabel()}</span>
          <span class="scoreboard-header-live"><span class="scoreboard-live-dot"></span>LIVE</span>
        </div>
        <div class="scoreboard-body" style="justify-content:center;">
          <p class="sb-no-fixture">${t('sb.nofixture')}</p>
        </div>
        <div class="scoreboard-ticker">${buildTicker(tickerItems)}</div>`;
      return;
    }

    renderMatch(el, current, tickerItems);

    /* Poll every 60s when live */
    if (current.status === 'IN_PLAY' || current.status === 'PAUSED') {
      if (!sbPollTimer) sbPollTimer = setInterval(() => loadScoreboard(), 60000);
    }

  } catch(e) {
    console.warn('football-data.org error:', e.message);
    loadScoreboardFromSheets(el);
  }
}

/* ────────────────────────────────────────────────
   FALLBACK — Google Sheets (if API-Football fails)
   ──────────────────────────────────────────────── */
async function loadScoreboardFromSheets(el) {
  const tickerBase = [
    'Gunners Pub · Biskupcova 33 · Praha 3 · Žižkov',
    currentLang === 'en' ? 'Open daily from 4pm' : 'Otevřeno denně od 16:00',
  ];
  const label = sbLabel();
  try {
    const rows = await fetchSheet(SHEETS[currentLang].program);
    const today = startOfDay(new Date());
    const events = rows
      .filter(r => r[0] && !/^datum$|^date$/i.test(r[0]))
      .map(r => ({ dateObj: parseDate(r[0]), league: r[1]||'', match: r[2]||'' }))
      .sort((a,b) => a.dateObj - b.dateObj);
    const fixture = events.find(e => startOfDay(e.dateObj) >= today);
    const tickerFixtures = events.filter(e => startOfDay(e.dateObj) >= today).slice(0,4)
      .map(e => `${e.match} · ${fmtDay(e.dateObj)} ${fmtMonth(e.dateObj)}`);
    const ticker = buildTicker([...tickerBase, ...tickerFixtures]);
    if (!fixture) {
      el.innerHTML = `<div class="scoreboard-header"><span class="scoreboard-header-label">${label}</span></div><div class="scoreboard-body" style="justify-content:center;"><p class="sb-no-fixture">${t('sb.nofixture')}</p></div><div class="scoreboard-ticker">${ticker}</div>`;
      return;
    }
    const daysUntil = Math.ceil((startOfDay(fixture.dateObj) - today) / 86400000);
    const countdown = daysUntil === 0 ? (currentLang === 'en' ? 'Today' : 'Dnes')
                    : daysUntil === 1 ? (currentLang === 'en' ? 'Tomorrow' : 'Zítra')
                    : (currentLang === 'en' ? `In ${daysUntil} days` : `Za ${daysUntil} dní`);
    const parts = fixture.match.split(/\s+vs\.?\s+/i);
    const homeIsArsenal = /arsenal/i.test(parts[0]);
    const opp = homeIsArsenal ? (parts[1]||'') : (parts[0]||'');
    const arsenalBadge = `<div class="sb-team-badge home"><img src="./images/arsenalogo.png" alt="Arsenal"></div>`;
    const oppBadge = `<div class="sb-team-badge opp"><span style="font-size:22px">🛡️</span></div>`;
    el.innerHTML = `
      <div class="scoreboard-header"><span class="scoreboard-header-label">${label}</span><span class="scoreboard-header-live"><span class="scoreboard-live-dot"></span>LIVE</span></div>
      <div class="scoreboard-body">
        <div class="sb-team">${homeIsArsenal?arsenalBadge:oppBadge}<div class="sb-team-name${homeIsArsenal?' home':''}">${homeIsArsenal?'Arsenal':opp}</div></div>
        <div class="sb-center"><div class="sb-state upcoming">${currentLang==='en'?'Next fixture':'Příští zápas'}</div><div class="sb-countdown">${countdown}</div><div class="sb-time">${fmtDay(fixture.dateObj)} ${fmtMonth(fixture.dateObj)}${fixture.league?' · '+fixture.league:''}</div></div>
        <div class="sb-team">${!homeIsArsenal?arsenalBadge:oppBadge}<div class="sb-team-name${!homeIsArsenal?' home':''}">${!homeIsArsenal?'Arsenal':opp}</div></div>
      </div>
      <div class="scoreboard-ticker">${ticker}</div>`;
  } catch(e2) {
    el.innerHTML = `<div class="scoreboard-header"><span class="scoreboard-header-label">${label}</span></div><div class="scoreboard-body" style="justify-content:center;"><p class="sb-no-fixture">Gunners Pub · Biskupcova 33 · Praha 3</p></div>`;
  }
}


/* ────────────────────────────────────────────────
   INIT
   ──────────────────────────────────────────────── */

/* ════════════════════════════════════════════════
   INTERACTIVE ENHANCEMENTS
   ════════════════════════════════════════════════ */

function initInteractivity() {

  /* 1. Scroll-to-top button — disabled */

  /* 2. Ripple effect on primary/outline buttons */
  function addRipple(el) {
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.addEventListener('click', e => {
      const rect = el.getBoundingClientRect();
      const r = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - r / 2;
      const y = e.clientY - rect.top  - r / 2;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${r*2}px; height:${r*2}px; left:${x}px; top:${y}px;
        background:rgba(255,255,255,0.25);
        transform:scale(0); animation:rippleAnim 0.5s ease-out forwards;
      `;
      el.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }
  if (!document.getElementById('rippleStyle')) {
    const s = document.createElement('style');
    s.id = 'rippleStyle';
    s.textContent = '@keyframes rippleAnim{to{transform:scale(1);opacity:0;}}';
    document.head.appendChild(s);
  }
  document.querySelectorAll('.btn-primary, .btn-outline').forEach(addRipple);

  /* 3. Magnetic hover removed per design feedback */

  /* 4. Number counter animation na info strip */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let start = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          start = Math.min(start + step, target);
          el.textContent = Math.round(start) + suffix;
          if (start >= target) clearInterval(timer);
        }, 30);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => obs.observe(el));
  }

  /* 5. Menu tab indicator — sliding underline */
  const menuTabsEl = document.getElementById('menuContainer');
  if (menuTabsEl) {
    menuTabsEl.addEventListener('click', e => {
      const tab = e.target.closest('.menu-tab');
      if (!tab) return;
      // spring animation: briefly scale down then up
      tab.style.transition = 'transform 0.1s ease';
      tab.style.transform = 'scale(0.93)';
      setTimeout(() => {
        tab.style.transform = '';
        tab.style.transition = '';
      }, 150);
    });
  }

  /* 6. Subtle hover tilt on gallery items */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      item.style.transform = `scale(1.01) rotateY(${x*1.5}deg) rotateX(${-y*1.5}deg)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  /* 7. Active section highlight in nav on scroll (pulse dot) */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = [...document.querySelectorAll('section[id]')];
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 100;
    let active = sections[0];
    sections.forEach(s => { if (s.offsetTop <= y) active = s; });
    navLinks.forEach(a => {
      const isActive = a.getAttribute('href') === '#' + active?.id;
      a.classList.toggle('active', isActive);
    });
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initSlider();
  initParallax();
  initReveal();
  initLightbox();
  initPopup();
  initLang();
  initAnnounceBanner();
  setYear();

  setLang(currentLang);
  loadPopup();
  loadMenu();
  loadScoreboard();
  initInteractivity();
});
