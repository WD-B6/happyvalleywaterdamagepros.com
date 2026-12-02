(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var burger = nav.querySelector('.burger');
  var MOBILE = window.matchMedia('(max-width: 900px)');
  function closeAll() {
    nav.classList.remove('open');
    document.documentElement.style.overflow = '';
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
    nav.querySelectorAll('.navlinks > li.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.navtrig').setAttribute('aria-expanded', 'false'); });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
  }
  nav.querySelectorAll('.navtrig').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var willOpen = !li.classList.contains('open');
      nav.querySelectorAll('.navlinks > li.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.navtrig').setAttribute('aria-expanded', 'false'); });
      if (willOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target) && !MOBILE.matches) { nav.querySelectorAll('.navlinks > li.open').forEach(function (o) { o.classList.remove('open'); }); } });
  MOBILE.addEventListener('change', closeAll);
})();
