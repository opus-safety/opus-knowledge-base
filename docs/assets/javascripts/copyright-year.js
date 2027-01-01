/**
 * Keeps the footer copyright year current without a redeploy.
 *
 * The site is static, so the year is set in the visitor's browser, using UK
 * time. The year written in zensical.toml (`copyright`) is the fallback when
 * JavaScript is off, and the earliest year ever shown (so a device with a slow
 * clock can't put it back).
 */
(function () {
  function update() {
    var year = Number(new Intl.DateTimeFormat('en-GB', {
      year: 'numeric', timeZone: 'Europe/London'
    }).format(new Date()));

    document.querySelectorAll('.mb-copyright-year').forEach(function (el) {
      if (year > Number(el.textContent)) el.textContent = String(year);
    });
  }

  if (window.document$ && typeof window.document$.subscribe === 'function') {
    window.document$.subscribe(update);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', update);
  } else {
    update();
  }
})();
