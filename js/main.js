/* Menu, service picker, cookie choice */
(function () {
  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  var links = document.querySelectorAll('.picker li a'), frames = document.querySelectorAll('.frames img');
  links.forEach(function (link, i) {
    function show() {
      links.forEach(function (l, j) { l.classList.toggle('on', i === j); });
      frames.forEach(function (f, j) { f.classList.toggle('on', i === j); });
    }
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
  });

  /* The choice is stored under the same key as the previous site. If you add analytics
     later, load it only when preferences.analytics is true. */
  var KEY = 'discience_cookie_consent_v1', box = document.querySelector('.cookie'), saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  box.hidden = !!saved;
  box.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      var yes = b.value === 'accepted';
      try {
        localStorage.setItem(KEY, JSON.stringify({ status: b.value, preferences: { essential: true, analytics: yes }, timestamp: new Date().toISOString() }));
      } catch (e) {}
      box.hidden = true;
    });
  });
  document.querySelector('[data-cookies]').addEventListener('click', function () {
    box.hidden = false;
    box.querySelector('button').focus();
  });
})();
