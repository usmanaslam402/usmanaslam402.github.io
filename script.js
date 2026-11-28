(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Rotating role line in the hero.
  var roles = ['Data Engineer', 'Business Data Analyst', 'Analytics Developer'];
  var el = document.getElementById('typed');
  if (el && !reduce) {
    var r = 0, i = roles[0].length, deleting = true;
    (function tick() {
      var word = roles[r];
      el.textContent = word.slice(0, i);
      var delay = deleting ? 45 : 85;
      if (!deleting && i === word.length) { deleting = true; delay = 1600; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      else { i += deleting ? -1 : 1; }
      setTimeout(tick, delay);
    })();
  }

  // Mobile menu.
  var btn = document.querySelector('.menu');
  var nav = document.getElementById('links');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  // Highlight the nav link for the section in view.
  var links = {};
  nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.values(links).forEach(function (a) { a.classList.remove('active'); });
          links[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
