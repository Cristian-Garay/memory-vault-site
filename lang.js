// Idioma (2026-12-15): botón ES | EN arriba a la derecha y, la primera vez,
// la versión en inglés si el navegador está en inglés. Al elegir con el
// botón, esa elección manda desde entonces (localStorage).
(function () {
  var nav = document.querySelector('nav.lang');
  if (!nav) return;
  var current = document.documentElement.lang;
  var links = document.querySelectorAll('a[data-lang]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      try { localStorage.setItem('mv-lang', e.currentTarget.getAttribute('data-lang')); } catch (err) {}
    });
  }
  var pref = null;
  try { pref = localStorage.getItem('mv-lang'); } catch (err) {}
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  // Sin elección guardada, solo se salta del español al inglés: una URL en
  // inglés abierta directamente se respeta.
  var wanted = pref || (current === 'es' && /^en\b/i.test(browser) ? 'en' : current);
  if (wanted !== current) {
    var target = nav.querySelector('a[data-lang="' + wanted + '"]');
    if (target) location.replace(target.href);
  }
})();
