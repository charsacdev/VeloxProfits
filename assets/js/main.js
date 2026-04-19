/* ============================================================
   VELOXPROFITS — Main JavaScript
   ============================================================ */

/* ── Global floating crypto coin images (injected on non-dashboard pages only) ── */
(function() {
  if (document.body.classList.contains('dash-body')) return;
  if (document.body.classList.contains('admin-auth-body')) return;
  var BASE = 'https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/';
  var coinData = [
    { id:'btc',  src: BASE+'btc.png',  cls:'coin-btc'  },
    { id:'eth',  src: BASE+'eth.png',  cls:'coin-eth'  },
    { id:'usdt', src: BASE+'usdt.png', cls:'coin-usdt' },
    { id:'bnb',  src: BASE+'bnb.png',  cls:'coin-bnb'  },
    { id:'sol',  src: BASE+'sol.png',  cls:'coin-sol'  },
    { id:'xrp',  src: BASE+'xrp.png',  cls:'coin-xrp'  },
    { id:'ltc',  src: BASE+'ltc.png',  cls:'coin-ltc'  },
    { id:'doge', src: BASE+'doge.png', cls:'coin-doge' },
  ];
  var wrap = document.createElement('div');
  wrap.className = 'global-coins';
  wrap.setAttribute('aria-hidden', 'true');
  coinData.forEach(function(c) {
    var el = document.createElement('div');
    el.className = 'g-coin ' + c.cls;
    var img = document.createElement('img');
    img.src = c.src;
    img.alt = c.id.toUpperCase();
    img.draggable = false;
    el.appendChild(img);
    wrap.appendChild(el);
  });
  document.body.appendChild(wrap);
})();

/* ── Live activity notification toasts (public pages only) ── */
(function() {
  if (document.body.classList.contains('dash-body')) return;
  if (document.body.classList.contains('admin-body')) return;
  if (document.body.classList.contains('admin-auth-body')) return;
  var activities = [
    { name:'James R.',    country:'🇺🇸 Texas, USA',         action:'deposited',  amount:5000,  plan:'Gold Plan' },
    { name:'Emily T.',    country:'🇨🇦 Ontario, Canada',     action:'withdrew',   amount:3240,  plan:'Silver Plan' },
    { name:'Michael B.',  country:'🇦🇺 Sydney, Australia',   action:'deposited',  amount:10000, plan:'VIP Elite' },
    { name:'Sophie L.',   country:'🇫🇷 Paris, France',       action:'withdrew',   amount:1875,  plan:'Starter Plan' },
    { name:'Daniel W.',   country:'🇩🇪 Berlin, Germany',     action:'deposited',  amount:7500,  plan:'Gold Plan' },
    { name:'Olivia H.',   country:'🇬🇧 London, UK',          action:'withdrew',   amount:4120,  plan:'Gold Plan' },
    { name:'Noah M.',     country:'🇺🇸 California, USA',     action:'deposited',  amount:2500,  plan:'Silver Plan' },
    { name:'Isabella C.', country:'🇪🇸 Madrid, Spain',       action:'withdrew',   amount:960,   plan:'Starter Plan' },
    { name:'Liam P.',     country:'🇳🇿 Auckland, NZ',        action:'deposited',  amount:15000, plan:'VIP Elite' },
    { name:'Ava S.',      country:'🇸🇬 Singapore',           action:'withdrew',   amount:6800,  plan:'Gold Plan' },
    { name:'William K.',  country:'🇺🇸 New York, USA',       action:'deposited',  amount:3000,  plan:'Silver Plan' },
    { name:'Charlotte J.',country:'🇨🇭 Zurich, Switzerland', action:'withdrew',   amount:12500, plan:'VIP Elite' },
    { name:'Benjamin F.', country:'🇺🇸 Florida, USA',        action:'deposited',  amount:500,   plan:'Starter Plan' },
    { name:'Mia V.',      country:'🇸🇪 Stockholm, Sweden',   action:'withdrew',   amount:2200,  plan:'Silver Plan' },
    { name:'Elijah N.',   country:'🇺🇸 Texas, USA',          action:'deposited',  amount:8000,  plan:'Gold Plan' },
    { name:'Harper G.',   country:'🇮🇪 Dublin, Ireland',     action:'withdrew',   amount:3750,  plan:'Gold Plan' },
    { name:'James O.',    country:'🇺🇸 Seattle, USA',        action:'deposited',  amount:20000, plan:'VIP Elite' },
    { name:'Evelyn A.',   country:'🇯🇵 Tokyo, Japan',        action:'withdrew',   amount:5600,  plan:'Gold Plan' },
    { name:'Lucas D.',    country:'🇳🇱 Amsterdam, Netherlands', action:'deposited', amount:4500, plan:'Gold Plan' },
    { name:'Abigail M.',  country:'🇺🇸 Chicago, USA',        action:'withdrew',   amount:1340,  plan:'Starter Plan' },
    { name:'Mason E.',    country:'🇦🇺 Melbourne, Australia', action:'deposited',  amount:6000,  plan:'Silver Plan' },
    { name:'Ella T.',     country:'🇵🇹 Lisbon, Portugal',    action:'withdrew',   amount:2900,  plan:'Silver Plan' },
    { name:'Logan H.',    country:'🇺🇸 Denver, USA',         action:'deposited',  amount:1200,  plan:'Starter Plan' },
    { name:'Scarlett R.', country:'🇨🇦 Vancouver, Canada',   action:'withdrew',   amount:7200,  plan:'Gold Plan' },
    { name:'Aiden K.',    country:'🇺🇸 Miami, USA',          action:'deposited',  amount:9500,  plan:'VIP Elite' },
    { name:'Grace P.',    country:'🇩🇰 Copenhagen, Denmark', action:'withdrew',   amount:4400,  plan:'Gold Plan' },
    { name:'Carter B.',   country:'🇺🇸 Boston, USA',         action:'deposited',  amount:3500,  plan:'Silver Plan' },
    { name:'Chloe W.',    country:'🇦🇹 Vienna, Austria',     action:'withdrew',   amount:1680,  plan:'Starter Plan' },
    { name:'Jackson L.',  country:'🇺🇸 Houston, USA',        action:'deposited',  amount:25000, plan:'VIP Elite' },
    { name:'Lily F.',     country:'🇫🇮 Helsinki, Finland',   action:'withdrew',   amount:3100,  plan:'Silver Plan' },
    { name:'Sebastian N.',country:'🇺🇸 Phoenix, USA',        action:'deposited',  amount:2000,  plan:'Silver Plan' },
    { name:'Zoey C.',     country:'🇧🇪 Brussels, Belgium',   action:'withdrew',   amount:5500,  plan:'Gold Plan' },
    { name:'Mateo G.',    country:'🇪🇸 Barcelona, Spain',    action:'deposited',  amount:4200,  plan:'Gold Plan' },
    { name:'Penelope S.', country:'🇺🇸 Atlanta, USA',        action:'withdrew',   amount:890,   plan:'Starter Plan' },
    { name:'Ryan J.',     country:'🇺🇸 Las Vegas, USA',      action:'deposited',  amount:7800,  plan:'Gold Plan' },
    { name:'Layla M.',    country:'🇳🇴 Oslo, Norway',        action:'withdrew',   amount:2750,  plan:'Silver Plan' },
    { name:'Tyler D.',    country:'🇺🇸 Portland, USA',       action:'deposited',  amount:1500,  plan:'Starter Plan' },
    { name:'Nora H.',     country:'🇮🇸 Reykjavik, Iceland',  action:'withdrew',   amount:6300,  plan:'Gold Plan' },
    { name:'Henry V.',    country:'🇺🇸 Nashville, USA',      action:'deposited',  amount:11000, plan:'VIP Elite' },
    { name:'Riley B.',    country:'🇨🇳 Hong Kong',           action:'withdrew',   amount:4800,  plan:'Gold Plan' },
    { name:'Grayson T.',  country:'🇺🇸 San Diego, USA',      action:'deposited',  amount:6500,  plan:'Gold Plan' },
    { name:'Luna P.',     country:'🇨🇿 Prague, Czech Rep.',  action:'withdrew',   amount:2100,  plan:'Silver Plan' },
    { name:'Julian K.',   country:'🇺🇸 Philadelphia, USA',   action:'deposited',  amount:3800,  plan:'Silver Plan' },
    { name:'Hannah W.',   country:'🇸🇰 Bratislava, Slovakia',action:'withdrew',   amount:1550,  plan:'Starter Plan' },
    { name:'Isaiah C.',   country:'🇺🇸 San Jose, USA',       action:'deposited',  amount:18000, plan:'VIP Elite' },
    { name:'Stella R.',   country:'🇲🇹 Malta',               action:'withdrew',   amount:3600,  plan:'Silver Plan' },
    { name:'Owen M.',     country:'🇺🇸 Charlotte, USA',      action:'deposited',  amount:900,   plan:'Starter Plan' },
    { name:'Hazel A.',    country:'🇱🇺 Luxembourg',          action:'withdrew',   amount:9200,  plan:'VIP Elite' },
    { name:'Adrian L.',   country:'🇺🇸 Indianapolis, USA',   action:'deposited',  amount:4700,  plan:'Gold Plan' },
    { name:'Aurora E.',   country:'🇬🇷 Athens, Greece',      action:'withdrew',   amount:2400,  plan:'Silver Plan' },
  ];

  var idx = Math.floor(Math.random() * activities.length);

  function showToast() {
    var a = activities[idx % activities.length];
    idx++;

    var isDeposit = a.action === 'deposited';
    var color     = isDeposit ? '#10b981' : '#f0b429';
    var icon      = isDeposit ? '↑' : '↓';
    var amtFmt    = '$' + a.amount.toLocaleString();

    var toast = document.createElement('div');
    toast.className = 'activity-toast';
    toast.innerHTML =
      '<div class="activity-toast-icon" style="background:' + (isDeposit ? 'rgba(16,185,129,0.15)' : 'rgba(240,180,41,0.15)') + ';color:' + color + ';">' + icon + '</div>' +
      '<div class="activity-toast-body">' +
        '<div class="activity-toast-name">' + a.name + ' <span style="color:' + color + ';font-weight:700;">' + a.action + ' ' + amtFmt + '</span></div>' +
        '<div class="activity-toast-meta">' + a.country + ' &nbsp;·&nbsp; ' + a.plan + '</div>' +
      '</div>' +
      '<button class="activity-toast-close" aria-label="Close">×</button>';

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(function() {
      requestAnimationFrame(function() { toast.classList.add('activity-toast-show'); });
    });

    // Close button
    toast.querySelector('.activity-toast-close').addEventListener('click', function() {
      dismiss(toast);
    });

    // Auto dismiss after 5s
    var timer = setTimeout(function() { dismiss(toast); }, 5000);
    toast.addEventListener('mouseenter', function() { clearTimeout(timer); });
    toast.addEventListener('mouseleave', function() { timer = setTimeout(function() { dismiss(toast); }, 2500); });
  }

  function dismiss(toast) {
    toast.classList.remove('activity-toast-show');
    toast.classList.add('activity-toast-hide');
    setTimeout(function() { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 400);
  }

  // Start after 3s, then every 6–12s randomly
  setTimeout(function loop() {
    showToast();
    setTimeout(loop, 6000 + Math.random() * 6000);
  }, 3000);
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  /* ── Mobile menu toggle ── */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const spans = navToggle.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  /* ── Active nav link ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Scroll-triggered fade animations ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up, .fade-in').forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 0.08 + 's';
    observer.observe(el);
  });

  /* ── Counter animation ── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 2000;
    const step = 16;
    const steps = duration / step;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = prefix + current.toLocaleString('en', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    }, step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  /* ── Progress bar animation ── */
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) { fill.style.width = fill.dataset.width || '0%'; }
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.progress').forEach(el => {
    const fill = el.querySelector('.progress-fill');
    if (fill) { fill.style.width = '0%'; }
    progressObserver.observe(el);
  });

  /* ── FAQ Accordion ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── FAQ category filter ── */
  const catBtns = document.querySelectorAll('.faq-cat-btn');
  if (catBtns.length) {
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        document.querySelectorAll('.faq-item').forEach(item => {
          item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
        });
      });
    });
  }

  /* ── Investment Calculator ── */
  const calcForm = document.getElementById('calcForm');
  if (calcForm) {
    const plans = {
      starter: { rate: 0.05, days: 20, min: 100, max: 999 },
      silver:  { rate: 0.07, days: 25, min: 1000, max: 4999 },
      gold:    { rate: 0.10, days: 30, min: 5000, max: 19999 },
      vip:     { rate: 0.15, days: 40, min: 20000, max: 100000 },
    };
    function calculate() {
      const planKey  = document.getElementById('calcPlan').value;
      const amount   = parseFloat(document.getElementById('calcAmount').value) || 0;
      const plan     = plans[planKey];
      const daily    = amount * plan.rate;
      const total    = daily * plan.days;
      const profit   = total - amount;
      document.getElementById('calcDaily').textContent  = '$' + daily.toFixed(2);
      document.getElementById('calcTotal').textContent  = '$' + total.toFixed(2);
      document.getElementById('calcProfit').textContent = '$' + profit.toFixed(2);
      document.getElementById('calcDays').textContent   = plan.days + ' days';
    }
    calcForm.querySelectorAll('input, select').forEach(el => el.addEventListener('input', calculate));
    calculate();
  }

  /* ── Rules nav highlight on scroll ── */
  const rulesSections = document.querySelectorAll('.rules-section[id]');
  const rulesNavLinks = document.querySelectorAll('.rules-nav-links a');
  if (rulesSections.length && rulesNavLinks.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      rulesSections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      rulesNavLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    });
  }

  /* ── Contact form submit ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✔ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = 'Send Message';
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  /* ── Ticker duplicate for seamless loop ── */
  const tickerInner = document.querySelector('.ticker-inner');
  if (tickerInner) {
    tickerInner.innerHTML += tickerInner.innerHTML;
  }

});
