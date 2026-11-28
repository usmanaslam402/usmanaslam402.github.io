(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // theme
  var root = document.documentElement;
  try { if (localStorage.getItem('theme') === 'light') root.classList.add('light'); } catch (e) {}
  $('#theme').addEventListener('click', function () {
    root.classList.toggle('light');
    try { localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark'); } catch (e) {}
  });

  // mobile menu
  var menu = $('#menu'), links = $('#links');
  menu.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
  $$('#links a').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); }); });

  // typed roles
  var roles = ['Data Engineer', 'Business Data Analyst', 'Analytics Developer', 'Python and SQL Developer'];
  var typed = $('#typed'), ri = 0, ci = 0, del = false;
  function tick() {
    var w = roles[ri];
    typed.textContent = w.slice(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(tick, 80); }
    else if (!del) { del = true; setTimeout(tick, 1400); }
    else if (ci > 0) { ci--; setTimeout(tick, 40); }
    else { del = false; ri = (ri + 1) % roles.length; setTimeout(tick, 300); }
  }
  tick();

  // hero background rotation
  var bgs = $$('.bg'), bi = 0;
  setInterval(function () {
    bgs[bi].classList.remove('on');
    bi = (bi + 1) % bgs.length;
    bgs[bi].classList.add('on');
  }, 6500);

  // card image sliders
  $$('.card').forEach(function (card, n) {
    var imgs = $$('.slides img', card), dots = $$('.dots i', card), i = 0;
    if (imgs.length < 2) return;
    function go(k) {
      imgs[i].classList.remove('on'); dots[i].classList.remove('on');
      i = (k + imgs.length) % imgs.length;
      imgs[i].classList.add('on'); dots[i].classList.add('on');
    }
    setTimeout(function () { setInterval(function () { go(i + 1); }, 3800); }, n * 450);
    dots.forEach(function (d, k) { d.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(k); }); });
  });

  // reveal on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, sibs = el.parentElement ? $$('.reveal', el.parentElement) : [];
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 90 + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(function (el) { io.observe(el); });

  // counters
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { co.observe(el); });

  // scroll effects: nav, progress, top button, active link
  var nav = $('#nav'), prog = $('#progress'), top = $('#toTop');
  var sections = $$('main section[id]');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', y > 30);
    prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    top.classList.toggle('show', y > 700);
    var cur = '';
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    $$('#links a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
    var hero = $('.hero-text');
    if (hero && y < window.innerHeight) { hero.style.transform = 'translateY(' + y * 0.18 + 'px)'; hero.style.opacity = String(1 - y / (window.innerHeight * 0.9)); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  $('#year').textContent = new Date().getFullYear();
})();
