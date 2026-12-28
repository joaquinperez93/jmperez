/* Selector de idioma ES / EN
   - Elementos con data-en="...": el texto se reemplaza al cambiar de idioma.
   - Elementos con lang="es" / lang="en": se muestra solo el del idioma activo (ver CSS).
   - ?lang=en en la dirección abre el sitio en inglés; la elección se recuerda entre páginas. */
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang');
  try {
    if (lang) localStorage.setItem('lang', lang);
    else lang = localStorage.getItem('lang');
  } catch (e) {}
  if (lang !== 'en') lang = 'es';

  var titleEs = document.title;

  function setRoot() {
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    var titleEn = root.getAttribute('data-title-en');
    document.title = (lang === 'en' && titleEn) ? titleEn : titleEs;
  }

  function apply() {
    setRoot();
    var els = document.querySelectorAll('[data-en]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.hasAttribute('data-es')) el.setAttribute('data-es', el.innerHTML);
      el.innerHTML = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-es');
    }
    var btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'es' ? 'EN' : 'ES';
  }

  setRoot();

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    var btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      lang = lang === 'es' ? 'en' : 'es';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      apply();
    });
  });
})();
