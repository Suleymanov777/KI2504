/* =========================================================
   KI2504 — Kompyuter injiniringi
   Interactions, search, students, forms
   ========================================================= */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const CAT_LABEL = {
    frontend: 'Frontend',
    backend: 'Backend',
    ai: 'AI / ML',
    mobile: 'Mobil',
    design: 'Dizayn',
    security: 'Xavfsizlik',
  };

  /* ---------------------------------------------------------
     Students — 30 nafar. Ism, yo'nalish va bio'ni shu yerdan
     o'zgartirish mumkin (keyin sahifa yangilanadi).
     --------------------------------------------------------- */
  const STUDENTS = [
    {
      name: 'Abbos Karimov', cat: 'frontend', role: 'Jamoa sardori · Full-stack', hue: 258, leader: true,
      skills: ['React', 'Node.js', 'TypeScript'],
      bio: 'Guruh sardori va full-stack dasturchi. React hamda Node.js bilan ishlaydi, jamoani loyihalar atrofida birlashtiradi va har bir detalga e’tibor beradi.',
      quote: 'Yaxshi kod — birgalikda yozilgan kod.',
    },
    {
      name: 'Javohir Abdullayev', cat: 'frontend', role: 'Frontend dasturchi', hue: 262,
      skills: ['React', 'CSS', 'Vite'],
      bio: 'Interfeyslarni piksel darajasida yig‘ishni yaxshi ko‘radi. Murakkab animatsiyalar va responsive layoutlar uning kuchli tomoni.',
      quote: 'Detallar — farqni yaratadigan narsa.',
    },
    {
      name: 'Aziza Nazarova', cat: 'frontend', role: 'Frontend dasturchi', hue: 268,
      skills: ['Vue', 'Tailwind', 'JavaScript'],
      bio: 'Vue ekotizimida ishlaydigan frontend dasturchi. Toza kod va qulay foydalanuvchi tajribasini birinchi o‘ringa qo‘yadi.',
      quote: 'Oddiy qilib ko‘rsatish — eng qiyin san’at.',
    },
    {
      name: 'Bobur Sultonov', cat: 'frontend', role: 'Frontend dasturchi', hue: 250,
      skills: ['Next.js', 'TypeScript', 'GSAP'],
      bio: 'Next.js va murakkab animatsiyalar bilan ishlaydi. Landing sahifalarni tez va yengil qilishga ixtisoslashgan.',
      quote: 'Tezlik ham dizaynning bir qismi.',
    },
    {
      name: 'Dilafruz Xudoyberdiyeva', cat: 'frontend', role: 'Frontend dasturchi', hue: 272,
      skills: ['HTML/CSS', 'Sass', 'Figma'],
      bio: 'Dizaynni kodga aylantirish ustasi. Maketlardagi har bir oraliq va shrift o‘lchamini aniqlik bilan takrorlaydi.',
      quote: 'Chiroyli va ishlaydigan — ikkalasi ham bo‘lishi kerak.',
    },
    {
      name: 'Sardor Tursunov', cat: 'backend', role: 'Backend dasturchi', hue: 190,
      skills: ['Node.js', 'PostgreSQL', 'Docker'],
      bio: 'API va ma’lumotlar bazalari bilan ishlaydi. Katta hajmdagi ma’lumotlarni tez va xavfsiz qayta ishlashga qiziqadi.',
      quote: 'Server jim ishlasa — u yaxshi ishlayapti.',
    },
    {
      name: 'Kamron Yuldashev', cat: 'backend', role: 'Backend dasturchi', hue: 185,
      skills: ['Python', 'Django', 'Redis'],
      bio: 'Python va Django yordamida barqaror backend tizimlar quradi. Kod arxitekturasiga jiddiy yondashadi.',
      quote: 'Avval o‘yla, keyin yoz.',
    },
    {
      name: 'Umidjon Qosimov', cat: 'backend', role: 'Backend dasturchi', hue: 195,
      skills: ['Java', 'Spring Boot', 'MySQL'],
      bio: 'Java ekotizimida korporativ darajadagi xizmatlar yaratadi. Testlash va hujjatlashtirishni qoldirmaydi.',
      quote: 'Ishlaydigan kod — hali tugallangan kod emas.',
    },
    {
      name: 'Akbar Mamatqulov', cat: 'backend', role: 'Backend dasturchi', hue: 180,
      skills: ['PHP', 'Laravel', 'REST API'],
      bio: 'Laravel bilan tez prototip va ishonchli API yaratadi. Kichik biznes uchun amaliy yechimlarni yaxshi ko‘radi.',
      quote: 'Muammoni soddalashtirish — eng katta mahorat.',
    },
    {
      name: 'Shohruh Aliyev', cat: 'backend', role: 'Backend dasturchi', hue: 200,
      skills: ['Go', 'gRPC', 'Microservices'],
      bio: 'Go tilida yengil va tezkor mikroservislar yozadi. Tizimlar orasidagi aloqa uning sevimli mavzusi.',
      quote: 'Har bir millisekund muhim.',
    },
    {
      name: 'Nilufar Rahimova', cat: 'ai', role: 'AI / ML muhandisi', hue: 320,
      skills: ['Python', 'TensorFlow', 'Pandas'],
      bio: 'Neyron tarmoqlar va kompyuter ko‘rish yo‘nalishida izlanadi. Paxta kasalliklarini aniqlovchi AgroScan loyihasi muallifi.',
      quote: 'Model yaxshi bo‘lishi uchun ma’lumot halol bo‘lishi kerak.',
    },
    {
      name: 'Temur Ergashev', cat: 'ai', role: 'AI / ML muhandisi', hue: 315,
      skills: ['PyTorch', 'OpenCV', 'NumPy'],
      bio: 'Kompyuter ko‘rish va real vaqtli deteksiya bilan shug‘ullanadi. FacePass loyihasida yuzni tanish modelini sozlagan.',
      quote: 'Sun’iy intellekt — vosita, maqsad emas.',
    },
    {
      name: 'Mubina Abduqodirova', cat: 'ai', role: 'Data analitik', hue: 325,
      skills: ['SQL', 'Power BI', 'Python'],
      bio: 'Ma’lumotlar orqali hikoya aytishni biladi. Dashboardlar va statistik tahlil uning asosiy qurollari.',
      quote: 'Raqamlar gapira boshlaganda — quloq soling.',
    },
    {
      name: 'Sevinch Nematova', cat: 'ai', role: 'NLP muhandisi', hue: 310,
      skills: ['NLP', 'Transformers', 'spaCy'],
      bio: 'O‘zbek tili uchun matnni qayta ishlash modellari ustida ishlaydi. Chatbot va qidiruv tizimlariga qiziqadi.',
      quote: 'Til — eng kuchli interfeys.',
    },
    {
      name: 'Islom Rustamov', cat: 'ai', role: 'MLOps muhandisi', hue: 330,
      skills: ['Docker', 'MLflow', 'AWS'],
      bio: 'Modellarni serverga joylash va monitoring qilish bilan shug‘ullanadi. AI loyihalarni barqaror ishlatish uning vazifasi.',
      quote: 'Model laboratoriyada emas, hayotda ishlashi kerak.',
    },
    {
      name: 'Shahnoza Qodirova', cat: 'mobile', role: 'Mobil dasturchi', hue: 160,
      skills: ['Flutter', 'Dart', 'Firebase'],
      bio: 'Flutter bilan chiroyli va tezkor ilovalar yaratadi. EcoTrack mobil ilovasining asosiy muallifi.',
      quote: 'Bir marta yoz — hamma joyda ishlasin.',
    },
    {
      name: 'Ruhshona Xakimova', cat: 'mobile', role: 'Android dasturchi', hue: 155,
      skills: ['Kotlin', 'Jetpack', 'Material 3'],
      bio: 'Android platformasida native ilovalar yozadi. Material Design qoidalariga qat’iy amal qiladi.',
      quote: 'Foydalanuvchi sezmasligi kerak — shunchaki ishlashi kerak.',
    },
    {
      name: 'Doniyor Xolmatov', cat: 'mobile', role: 'Mobil dasturchi', hue: 165,
      skills: ['React Native', 'Expo', 'TypeScript'],
      bio: 'React Native orqali ikki platforma uchun bitta kod bazasidan ilova chiqaradi. Startup loyihalarida tajriba orttirgan.',
      quote: 'Tez chiqar, tez o‘rgan, tez yaxshila.',
    },
    {
      name: 'Madina Sattorova', cat: 'mobile', role: 'iOS dasturchi', hue: 150,
      skills: ['Swift', 'SwiftUI', 'Xcode'],
      bio: 'iOS ekotizimida minimalistik va silliq ilovalar yaratadi. Animatsiyalar va haptikaga alohida e’tibor beradi.',
      quote: 'Soddali — bu hashamat.',
    },
    {
      name: 'Bekzod Mirzayev', cat: 'mobile', role: 'Mobil dasturchi', hue: 170,
      skills: ['Flutter', 'REST', 'SQLite'],
      bio: 'Offline-first mobil ilovalar ustida ishlaydi. Internet sekin bo‘lganda ham tajriba buzilmasligi kerak deb hisoblaydi.',
      quote: 'Har qanday sharoitda ishlashi kerak.',
    },
    {
      name: 'Malika Yusupova', cat: 'design', role: 'UI/UX dizayner', hue: 280,
      skills: ['Figma', 'Prototyping', 'UX Research'],
      bio: 'Mahsulot g‘oyalarini tushunarli interfeysga aylantiradi. Foydalanuvchi bilan suhbatlashish uning dizayn boshlanish nuqtasi.',
      quote: 'Dizayn — bu muammoni hal qilish usuli.',
    },
    {
      name: 'Gulasal Ismoilova', cat: 'design', role: 'UI/UX dizayner', hue: 285,
      skills: ['Figma', 'Design System', 'Web Design'],
      bio: 'Dizayn tizimlari va komponent kutubxonalari yaratadi. Butun sayt bo‘ylab izchillik uning mas’uliyati.',
      quote: 'Izchillik — professionallik belgisi.',
    },
    {
      name: 'Maftuna Jo‘rayeva', cat: 'design', role: 'Motion dizayner', hue: 275,
      skills: ['After Effects', 'Lottie', 'Rive'],
      bio: 'Harakat orqali interfeysga jon bag‘ishlaydi. Mikroanimatsiyalar va brend videolari ustida ishlaydi.',
      quote: 'Harakat — diqqatni boshqarish tili.',
    },
    {
      name: 'Nodira Erkinova', cat: 'design', role: 'Grafik dizayner', hue: 290,
      skills: ['Illustrator', 'Branding', 'Typography'],
      bio: 'KI2504 brend identifikatsiyasi va vizual materiallar muallifi. Tipografiya va rang bilan ishlashni yaxshi ko‘radi.',
      quote: 'Brend — bu birinchi taassurot.',
    },
    {
      name: 'Feruza Tursunalieva', cat: 'design', role: 'Product dizayner', hue: 300,
      skills: ['Figma', 'User Flow', 'Usability'],
      bio: 'Mahsulot logikasi va foydalanuvchi yo‘lini loyihalaydi. Prototiplarni tez sinovdan o‘tkazish tarafdori.',
      quote: 'Sinovdan o‘tmagan g‘oya — shunchaki g‘oya.',
    },
    {
      name: 'Asadbek Sultonov', cat: 'security', role: 'Kiberxavfsizlik mutaxassisi', hue: 25,
      skills: ['Linux', 'Pentest', 'Wireshark'],
      bio: 'Tizimlardagi zaifliklarni qonuniy va mas’uliyatli tarzda izlaydi. CTF musobaqalarining faol ishtirokchisi.',
      quote: 'Xavfsizlik — keyin qo‘shiladigan funksiya emas.',
    },
    {
      name: 'Ozodbek Nazarov', cat: 'security', role: 'SOC analitik', hue: 20,
      skills: ['SIEM', 'Incident Response', 'Splunk'],
      bio: 'Kiberhujumlarni aniqlash va ularga javob berish bilan shug‘ullanadi. Loglar orasidan naqsh topishni yaxshi ko‘radi.',
      quote: 'Har bir log — bir iz.',
    },
    {
      name: 'Sanjar Rahimjonov', cat: 'security', role: 'Tarmoq xavfsizligi', hue: 30,
      skills: ['Networking', 'Firewall', 'CCNA'],
      bio: 'Tarmoq arxitekturasi va xavfsiz konfiguratsiyalar ustida ishlaydi. Kichik tarmoqlarni ham himoyalash muhim deb biladi.',
      quote: 'Eng zaif bo‘g‘in — inson.',
    },
    {
      name: 'Zilola Ergasheva', cat: 'security', role: 'Kriptografiya', hue: 15,
      skills: ['Cryptography', 'Python', 'Hashing'],
      bio: 'Ma’lumotlarni shifrlash va xavfsiz saqlash usullarini o‘rganadi. Kriptografiya matematikasi unga ilhom beradi.',
      quote: 'Sir saqlash — san’at ham, fan ham.',
    },
    {
      name: 'Oysha Tursunova', cat: 'security', role: 'Cloud xavfsizligi', hue: 35,
      skills: ['AWS IAM', 'Docker', 'Audit'],
      bio: 'Bulutli infratuzilmalarda ruxsatlar va audit bilan ishlaydi. Noto‘g‘ri sozlangan IAM — uning eng katta dushmani.',
      quote: 'Ishon, lekin tekshir.',
    },
  ];

  /* ---------------------------------------------------------
     Utilities
     --------------------------------------------------------- */
  const pad = (n) => String(n).padStart(2, '0');
  const initials = (name) => name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  const studentById = (id) => STUDENTS[Number(id)];

  let toastTimer;
  function showToast(message, tone = 'success') {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.dataset.tone = tone;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
  }

  /* ---------------------------------------------------------
     Theme
     --------------------------------------------------------- */
  const themeToggle = $('#themeToggle');
  function syncThemeMeta() {
    const meta = $('#themeColor');
    if (!meta) return;
    meta.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'light' ? '#f4f5fb' : '#06070f');
  }
  function syncThemeButton() {
    if (!themeToggle) return;
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘u rejimga o‘tish');
  }
  themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ki2504-theme', next); } catch (e) {}
    syncThemeButton();
    syncThemeMeta();
    showToast(next === 'dark' ? 'Qorong‘u rejim yoqildi.' : 'Yorug‘ rejim yoqildi.', 'info');
  });
  syncThemeButton();
  syncThemeMeta();

  /* ---------------------------------------------------------
     Loader
     --------------------------------------------------------- */
  const loader = $('#loader');
  let loaderHidden = false;
  function hideLoader() {
    if (!loader || loaderHidden) return;
    loaderHidden = true;
    loader.classList.add('is-done');
    window.setTimeout(() => loader.remove(), 700);
  }
  window.addEventListener('load', () => window.setTimeout(hideLoader, 350));
  if (document.readyState === 'complete') window.setTimeout(hideLoader, 450);
  window.setTimeout(hideLoader, 1800);

  /* ---------------------------------------------------------
     Header, scroll progress, active nav
     --------------------------------------------------------- */
  const shortcutKey = $('.kbd-hint kbd');
  if (shortcutKey) {
    shortcutKey.textContent = /Mac|iPhone|iPad|iPod/.test(navigator.platform) ? '⌘' : 'Ctrl';
  }

  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  const navLinks = $$('.nav-link');
  const navSections = navLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  let ticking = false;
  function onScrollFrame() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }
    let current = navSections[0]?.id;
    const probe = y + (header?.offsetHeight || 80) + 120;
    navSections.forEach((section) => {
      if (section.offsetTop <= probe) current = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`));
    ticking = false;
  }
  function requestScrollFrame() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }
  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame);
  onScrollFrame();

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const pageRegions = $$('main, .site-footer');

  function setMobileMenu(open, returnFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (open) {
      mobileMenu.inert = false;
      pageRegions.forEach((region) => { region.inert = true; });
      document.body.classList.add('has-menu');
      window.setTimeout(() => $('.mobile-link', mobileMenu)?.focus(), 120);
    } else {
      mobileMenu.inert = true;
      pageRegions.forEach((region) => { region.inert = false; });
      document.body.classList.remove('has-menu');
      if (returnFocus) menuToggle.focus();
    }
  }
  if (mobileMenu) mobileMenu.inert = true;
  menuToggle?.addEventListener('click', () => setMobileMenu(!mobileMenu.classList.contains('is-open')));
  $$('.mobile-link').forEach((link) => link.addEventListener('click', () => setMobileMenu(false, true)));
  $('#mobileSearch')?.addEventListener('click', () => {
    setMobileMenu(false);
    window.setTimeout(openSearch, 120);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
      setMobileMenu(false, true);
    }
  });
  document.addEventListener('click', (event) => {
    if (!mobileMenu?.classList.contains('is-open')) return;
    if (menuToggle?.contains(event.target) || mobileMenu.contains(event.target)) return;
    setMobileMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180 && mobileMenu?.classList.contains('is-open')) setMobileMenu(false);
  });

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------
     Animated counters
     --------------------------------------------------------- */
  function animateCount(el) {
    const target = Number(el.dataset.count) || 0;
    if (reduceMotion.matches) { el.textContent = String(target); return; }
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => { el.textContent = el.dataset.count; });
  }

  /* ---------------------------------------------------------
     Custom cursor + card glow + hero tilt
     --------------------------------------------------------- */
  const finePointer = window.matchMedia('(pointer: fine)');
  const cursor = $('[data-cursor]');
  const cursorDot = $('[data-cursor-dot]');
  if (finePointer.matches && cursor && cursorDot) {
    let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100, cursorActive = false;
    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursor.style.transform = `translate(${ringX}px, ${ringY}px)`;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      window.requestAnimationFrame(renderCursor);
    };
    window.requestAnimationFrame(renderCursor);
    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!cursorActive) {
        cursorActive = true;
        cursor.classList.add('is-active');
        cursorDot.classList.add('is-active');
        ringX = mouseX; ringY = mouseY;
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      cursorActive = false;
      cursor.classList.remove('is-active');
      cursorDot.classList.remove('is-active');
    });
    document.addEventListener('pointerover', (event) => {
      const interactive = event.target.closest('a, button, [data-glow], summary, input, select, textarea');
      cursor.classList.toggle('is-hover', Boolean(interactive));
    });
  }

  document.addEventListener('pointermove', (event) => {
    const card = event.target.closest('[data-glow]');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, { passive: true });

  const heroVisual = $('.hero-visual');
  const stageCore = $('.stage-core');
  if (heroVisual && stageCore && finePointer.matches && !reduceMotion.matches) {
    heroVisual.addEventListener('mousemove', (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stageCore.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => { stageCore.style.transform = ''; });
  }

  /* ---------------------------------------------------------
     Curriculum tabs
     --------------------------------------------------------- */
  const tabButtons = $$('.tab-btn');
  function activateTab(button, focus = false) {
    tabButtons.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(`panel-${btn.dataset.tab}`);
      if (panel) {
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      }
    });
    if (focus) button.focus();
  }
  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => activateTab(button));
    button.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabButtons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabButtons.length) % tabButtons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabButtons.length - 1;
      if (next === null) return;
      event.preventDefault();
      activateTab(tabButtons[next], true);
    });
  });

  /* ---------------------------------------------------------
     Clocks (Andijon, UTC+5)
     --------------------------------------------------------- */
  function updateClocks() {
    let time = '--:--';
    try {
      time = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hour12: false,
      }).format(new Date());
    } catch (e) {
      const now = new Date();
      time = `${pad((now.getUTCHours() + 5) % 24)}:${pad(now.getUTCMinutes())}`;
    }
    const local = $('#locClock');
    const footer = $('#footerTime');
    if (local) local.textContent = time;
    if (footer) footer.textContent = `Andijon · ${time}`;
  }
  updateClocks();
  window.setInterval(updateClocks, 30000);
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Students: render, filter, search, modal
     --------------------------------------------------------- */
  const studentGrid = $('#studentGrid');
  const studentsEmpty = $('#studentsEmpty');
  const searchCount = $('#searchCount');
  const studentSearch = $('#studentSearch');
  const filterChips = $$('.filter-chip');
  let activeFilter = 'all';
  let studentQuery = '';

  function studentCard(student, index) {
    const num = pad(index + 1);
    const skills = student.skills.slice(0, 3).map((skill) => `<span>${escapeHTML(skill)}</span>`).join('');
    return `
      <button class="student-card${student.leader ? ' is-leader' : ''}" type="button" style="--h:${student.hue}"
        data-student="${index}">
        <span class="student-top">
          <span class="student-avatar" aria-hidden="true">${initials(student.name)}</span>
          <span class="student-id" aria-hidden="true">${num}</span>
        </span>
        <span class="student-info">
          <span class="student-name">${escapeHTML(student.name)}</span>
          <span class="student-role">${escapeHTML(student.role)}</span>
        </span>
        <span class="student-skills">${skills}</span>
        <span class="sr-only">Batafsil ma’lumot</span>
        <span class="student-open" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
      </button>`;
  }

  function matchesStudent(student) {
    const inFilter = activeFilter === 'all' || student.cat === activeFilter;
    if (!inFilter) return false;
    if (!studentQuery) return true;
    const haystack = `${student.name} ${student.role} ${CAT_LABEL[student.cat]} ${student.skills.join(' ')} ${student.bio}`.toLowerCase();
    return studentQuery.split(/\s+/).every((word) => haystack.includes(word));
  }

  function renderStudents() {
    if (!studentGrid) return;
    const list = STUDENTS.map((student, index) => ({ student, index })).filter(({ student }) => matchesStudent(student));
    studentGrid.innerHTML = list.map(({ student, index }) => studentCard(student, index)).join('');
    studentGrid.hidden = list.length === 0;
    if (studentsEmpty) studentsEmpty.hidden = list.length !== 0;
    if (searchCount) searchCount.textContent = `${list.length} / ${STUDENTS.length}`;
  }

  studentSearch?.addEventListener('input', () => {
    studentQuery = studentSearch.value.trim().toLowerCase();
    renderStudents();
  });
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter || 'all';
      filterChips.forEach((item) => {
        const active = item === chip;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderStudents();
    });
  });
  $('#resetStudents')?.addEventListener('click', () => {
    activeFilter = 'all';
    studentQuery = '';
    if (studentSearch) studentSearch.value = '';
    filterChips.forEach((item) => {
      const active = item.dataset.filter === 'all';
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderStudents();
    studentSearch?.focus();
  });
  renderStudents();

  const studentDialog = $('#studentDialog');
  const studentModalBody = $('#studentModalBody');
  let studentReturnFocus = null;

  function openStudent(index) {
    const student = studentById(index);
    if (!student || !studentDialog || !studentModalBody) return;
    studentReturnFocus = document.activeElement;
    const name = escapeHTML(student.name);
    const skills = student.skills.map((skill) => `<span>${escapeHTML(skill)}</span>`).join('');
    studentModalBody.innerHTML = `
      <div class="sm-banner" style="--h:${student.hue}">
        <div class="sm-avatar" aria-hidden="true">${initials(student.name)}</div>
        <div class="sm-head">
          <h3 class="sm-name" id="studentName">${name}</h3>
          <span class="sm-role">${escapeHTML(student.role)}</span>
          ${student.leader ? '<span class="sm-badge">★ Guruh sardori</span>' : ''}
        </div>
      </div>
      <div class="sm-body">
        <p class="sm-bio">${escapeHTML(student.bio)}</p>
        <div class="sm-stats">
          <div><small>Guruh</small><strong>KI2504</strong></div>
          <div><small>Yo‘nalish</small><strong>${escapeHTML(CAT_LABEL[student.cat])}</strong></div>
          <div><small>Kurs</small><strong>2024 — 2028</strong></div>
        </div>
        <div class="sm-section">
          <h4>Ko‘nikmalar</h4>
          <div class="sm-skills">${skills}</div>
        </div>
        <blockquote class="sm-quote">“${escapeHTML(student.quote)}”</blockquote>
        <div class="sm-actions">
          <a class="btn btn-primary btn-sm" href="mailto:ki2504@kokanduni.uz?subject=${encodeURIComponent(`KI2504 — ${student.name}`)}">
            <svg class="icon icon-sm"><use href="#i-mail"/></svg> Email yozish
          </a>
          <a class="btn btn-ghost btn-sm" href="https://t.me/ki2504" target="_blank" rel="noopener">
            <svg class="icon icon-sm"><use href="#i-telegram"/></svg> Telegram
          </a>
        </div>
      </div>`;
    if (!studentDialog.open) studentDialog.showModal();
    document.body.classList.add('has-dialog');
    window.setTimeout(() => studentDialog.querySelector('.modal-close')?.focus(), 60);
  }

  studentGrid?.addEventListener('click', (event) => {
    const card = event.target.closest('.student-card');
    if (!card) return;
    openStudent(card.dataset.student);
  });

  $('#closeStudent')?.addEventListener('click', () => studentDialog?.close());
  studentDialog?.addEventListener('click', (event) => {
    if (event.target === studentDialog) studentDialog.close();
  });
  studentDialog?.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('has-dialog');
    if (studentReturnFocus && studentReturnFocus.isConnected) studentReturnFocus.focus();
  });

  /* ---------------------------------------------------------
     Command palette search
     --------------------------------------------------------- */
  const SECTION_INDEX = [
    { id: 'home', title: 'Bosh sahifa', meta: 'KI2504 · Kompyuter injiniringi', kind: 'page', icon: 'i-spark' },
    { id: 'guruh', title: 'Guruh haqida', meta: 'Missiya, qadriyatlar, jamoa', kind: 'page', icon: 'i-layers' },
    { id: 'yonalish', title: 'Ta’lim dasturi', meta: '4 kurs · 24 fan · texnologiyalar', kind: 'page', icon: 'i-layers' },
    { id: 'talabalar', title: 'Talabalar', meta: '30 nafar talaba va ularning yo‘nalishlari', kind: 'page', icon: 'i-cpu' },
    { id: 'loyihalar', title: 'Loyihalar', meta: 'Smart Campus, FacePass, EcoTrack va boshqalar', kind: 'page', icon: 'i-code' },
    { id: 'yol', title: 'Yo‘l xaritasi', meta: '2024 — 2028 bosqichlari', kind: 'page', icon: 'i-layers' },
    { id: 'faq', title: 'Savol-javob', meta: 'Ko‘p beriladigan savollar', kind: 'page', icon: 'i-spark' },
    { id: 'aloqa', title: 'Aloqa', meta: 'Email, telefon va manzil', kind: 'page', icon: 'i-mail' },
  ];
  const PROJECT_INDEX = [
    { id: 'loyihalar', title: 'Smart Campus', meta: 'React · Python · GIS', kind: 'project', icon: 'i-code' },
    { id: 'loyihalar', title: 'FacePass', meta: 'OpenCV · FastAPI · yuzni tanish', kind: 'project', icon: 'i-code' },
    { id: 'loyihalar', title: 'EcoTrack', meta: 'Flutter · Firebase · ekologiya', kind: 'project', icon: 'i-code' },
    { id: 'loyihalar', title: 'CodeKids', meta: 'Next.js · Node.js · ta’lim', kind: 'project', icon: 'i-code' },
    { id: 'loyihalar', title: 'AgroScan', meta: 'Python · TensorFlow · AI', kind: 'project', icon: 'i-code' },
  ];
  const STUDENT_INDEX = STUDENTS.map((student, index) => ({
    id: `student-${index}`,
    studentIndex: index,
    title: student.name,
    meta: `${student.role} · ${student.skills.slice(0, 3).join(' · ')}`,
    kind: 'student',
    icon: 'i-cpu',
  }));

  const searchDialog = $('#searchDialog');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const searchStatus = $('#searchStatus');
  let searchReturnFocus = null;
  let searchActive = 0;

  function resultItem(item, index) {
    return `
      <li role="presentation">
        <button class="search-result" type="button" role="option" aria-selected="false"
          id="search-opt-${index}" data-kind="${item.kind}" data-index="${item.studentIndex ?? ''}" data-section="${item.id}">
          <span class="result-icon" aria-hidden="true"><svg class="icon"><use href="#${item.icon}"/></svg></span>
          <span class="result-text">
            <span class="result-title">${escapeHTML(item.title)}</span>
            <span class="result-meta">${escapeHTML(item.meta)}</span>
          </span>
          <span class="result-type">${item.kind === 'student' ? 'Talaba' : item.kind === 'project' ? 'Loyiha' : 'Sahifa'}</span>
        </button>
      </li>`;
  }

  function getSearchItems() {
    return $$('.search-result', searchResults);
  }

  function setSearchActive(index) {
    const items = getSearchItems();
    if (!items.length) return;
    searchActive = (index + items.length) % items.length;
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === searchActive)));
    if (searchInput) searchInput.setAttribute('aria-activedescendant', items[searchActive].id);
    items[searchActive].scrollIntoView({ block: 'nearest' });
  }

  function runSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    let results;
    if (!query) {
      results = SECTION_INDEX;
    } else {
      results = [...SECTION_INDEX, ...PROJECT_INDEX, ...STUDENT_INDEX].filter((item) => {
        const haystack = `${item.title} ${item.meta} ${item.kind}`.toLowerCase();
        return query.split(/\s+/).every((word) => haystack.includes(word));
      }).slice(0, 16);
    }
    if (searchResults) searchResults.innerHTML = results.map(resultItem).join('');
    if (searchStatus) {
      searchStatus.textContent = !query
        ? 'Tez havolalar'
        : results.length
          ? `${results.length} ta natija`
          : `“${rawQuery.trim()}” bo‘yicha natija topilmadi`;
    }
    if (!results.length && searchResults) {
      searchResults.innerHTML = `<li><div class="search-empty">Hech narsa topilmadi. <strong>Boshqa so‘z</strong> yoki bo‘lim nomini sinab ko‘ring.</div></li>`;
      if (searchInput) searchInput.removeAttribute('aria-activedescendant');
    } else {
      setSearchActive(0);
    }
  }

  function openSearch() {
    if (!searchDialog) return;
    if (!searchDialog.open) {
      searchReturnFocus = document.activeElement;
      searchDialog.showModal();
      document.body.classList.add('has-dialog');
    }
    if (searchInput) searchInput.value = '';
    runSearch('');
    window.setTimeout(() => searchInput?.focus(), 80);
  }

  searchDialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    searchDialog.close();
  });
  studentDialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    studentDialog.close();
  });

  function goToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (searchDialog?.open) searchDialog.close();
    if (studentDialog?.open) studentDialog.close();
    el.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', `#${id}`); } catch (e) { /* file:// */ }
  }

  function activateSearchItem(item) {
    if (!item) return;
    const kind = item.dataset.kind;
    if (kind === 'student') {
      const index = Number(item.dataset.index);
      if (searchDialog?.open) searchDialog.close();
      window.setTimeout(() => openStudent(index), 60);
      return;
    }
    goToSection(item.dataset.section || 'home');
  }

  searchResults?.addEventListener('click', (event) => {
    const item = event.target.closest('.search-result');
    if (item) activateSearchItem(item);
  });
  searchResults?.addEventListener('mousemove', (event) => {
    const item = event.target.closest('.search-result');
    if (!item) return;
    const items = getSearchItems();
    const index = items.indexOf(item);
    if (index !== -1 && index !== searchActive) setSearchActive(index);
  });
  searchInput?.addEventListener('input', () => runSearch(searchInput.value));

  searchInput?.addEventListener('keydown', (event) => {
    const items = getSearchItems();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSearchActive(searchActive + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSearchActive(searchActive - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      activateSearchItem(items[searchActive]);
    }
  });

  $('#searchTrigger')?.addEventListener('click', openSearch);
  searchDialog?.addEventListener('click', (event) => {
    if (event.target === searchDialog) searchDialog.close();
  });
  searchDialog?.addEventListener('close', () => {
    document.body.classList.remove('has-dialog');
    if (searchReturnFocus && searchReturnFocus.isConnected) searchReturnFocus.focus();
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing = target instanceof Element && (
      /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable
    );
    const opensPalette = event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k');
    if (!typing && opensPalette) {
      event.preventDefault();
      openSearch();
    }
  });

  /* ---------------------------------------------------------
     Contact form
     --------------------------------------------------------- */
  const form = $('#contactForm');
  const submitBtn = $('#submitBtn');
  const messageInput = $('#message');
  const charCount = $('#charCount');
  const formStatus = $('#formStatus');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldOf(input) { return input?.closest('.field'); }
  function errorOf(input) { return document.getElementById(`${input.id}Error`); }

  function setFieldError(input, message) {
    const field = fieldOf(input);
    const error = errorOf(input);
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (error) error.textContent = message || '';
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function validateForm() {
    const checks = [];
    const name = $('#name');
    const email = $('#email');
    const subject = $('#subject');
    if (name) {
      const message = name.value.trim().length < 2 ? 'Ismingizni kiriting (kamida 2 ta harf).' : '';
      checks.push({ input: name, message });
    }
    if (email) {
      const message = !email.value.trim()
        ? 'Email manzilingizni kiriting.'
        : !EMAIL_RE.test(email.value.trim()) ? 'To‘g‘ri email manzil kiriting.' : '';
      checks.push({ input: email, message });
    }
    if (subject) {
      const message = !subject.value ? 'Mavzuni tanlang.' : '';
      checks.push({ input: subject, message });
    }
    if (messageInput) {
      const value = messageInput.value.trim();
      const message = !value
        ? 'Xabaringizni yozing.'
        : value.length < 10 ? 'Xabar kamida 10 ta belgidan iborat bo‘lsin.'
        : value.length > 500 ? 'Xabar 500 ta belgidan oshmasligi kerak.' : '';
      checks.push({ input: messageInput, message });
    }
    checks.forEach(({ input, message }) => setFieldError(input, message));
    return checks.filter((check) => check.message);
  }

  ['name', 'email', 'subject', 'message'].forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    const clear = () => setFieldError(input, '');
    input.addEventListener('input', clear);
    input.addEventListener('change', clear);
  });

  messageInput?.addEventListener('input', () => {
    const length = messageInput.value.length;
    if (charCount) {
      charCount.textContent = `${length} / 500`;
      charCount.style.color = length > 500 ? 'var(--pink)' : '';
    }
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const errors = validateForm();
    if (errors.length) {
      errors[0].input.focus({ preventScroll: false });
      if (formStatus) formStatus.textContent = `${errors.length} ta maydonni tekshiring`;
      return;
    }
    if (submitBtn) {
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.disabled = true;
    }
    if (formStatus) formStatus.textContent = 'Yuborilmoqda...';
    window.setTimeout(() => {
      const firstName = ($('#name')?.value || '').trim().split(/\s+/)[0] || 'do‘stim';
      form.reset();
      ['name', 'email', 'subject', 'message'].forEach((id) => {
        const input = document.getElementById(id);
        if (input) setFieldError(input, '');
      });
      if (charCount) { charCount.textContent = '0 / 500'; charCount.style.color = ''; }
      if (submitBtn) {
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('aria-busy');
        submitBtn.disabled = false;
      }
      if (formStatus) formStatus.textContent = 'Xabar yuborildi ✓';
      showToast(`Rahmat, ${firstName}! Xabaringiz qabul qilindi — 1 ish kunida javob beramiz.`);
      burstConfetti();
      window.setTimeout(() => { if (formStatus) formStatus.textContent = 'Odatda 1 ish kunida javob beramiz'; }, 5000);
    }, 1150);
  });

  /* ---------------------------------------------------------
     Copy email
     --------------------------------------------------------- */
  const EMAIL = 'ki2504@kokanduni.uz';
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        const timeout = new Promise((resolve) => window.setTimeout(() => resolve(false), 800));
        const attempt = navigator.clipboard.writeText(text).then(() => true).catch(() => false);
        if (await Promise.race([attempt, timeout])) return true;
      }
    } catch (e) { /* fall through */ }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }
  $('#copyEmail')?.addEventListener('click', async () => {
    const copied = await copyText(EMAIL);
    showToast(copied ? 'Email manzili nusxalandi ✓' : `Email: ${EMAIL}`, copied ? 'success' : 'info');
  });

  /* ---------------------------------------------------------
     Back to top
     --------------------------------------------------------- */
  $('#toTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  /* ---------------------------------------------------------
     Confetti
     --------------------------------------------------------- */
  let confettiFrame = 0;
  function burstConfetti() {
    const canvas = $('#confetti');
    if (!canvas || reduceMotion.matches) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    window.cancelAnimationFrame(confettiFrame);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#8b5cff', '#22d3ee', '#c8f65a', '#ff5c9a', '#ffb454', '#ffffff'];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.7;
    const particles = Array.from({ length: 90 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      return {
        x: originX + (Math.random() - 0.5) * 80,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 3 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1,
      };
    });
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      particles.forEach((particle) => {
        particle.vy += 0.18;
        particle.vx *= 0.99;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rot += particle.vr;
        particle.life = Math.max(0, 1 - elapsed / 2600);
        if (particle.life <= 0) return;
        alive = true;
        context.save();
        context.globalAlpha = particle.life;
        context.translate(particle.x, particle.y);
        context.rotate(particle.rot);
        context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.6);
        context.restore();
      });
      if (alive) confettiFrame = window.requestAnimationFrame(frame);
      else context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    confettiFrame = window.requestAnimationFrame(frame);
  }

})();
