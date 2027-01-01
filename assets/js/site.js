(function () {
  var root = document.documentElement;

  // Assemble the mailto link in the browser so scrapers don't see the address in the HTML
  document.querySelectorAll('.js-mail').forEach(function (a) {
    a.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d;
  });

  // Theme switch: remembers the choice; follows the device until one is made
  var toggle = document.querySelector('.theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  function show() {
    var dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    meta.content = getComputedStyle(root).getPropertyValue('--page').trim();
  }
  toggle.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    show();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) { root.dataset.theme = e.matches ? 'dark' : 'light'; show(); }
  });
  show();

  // Phone menu
  var menu = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    links.classList.toggle('open', open);
  }
  menu.addEventListener('click', function () { setMenu(menu.getAttribute('aria-expanded') !== 'true'); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Easter egg: click the name to drop the box
  var name = document.querySelector('.hero-name');
  var art = document.querySelector('.hero-art');
  if (name && art) {
    name.addEventListener('click', function () {
      art.classList.remove('drop');
      art.getBoundingClientRect(); // restart the animation
      art.classList.add('drop');
    });
  }
})();
