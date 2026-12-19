// Attacker-hosted script on http://127.0.0.1:4000/dom-banner.js
// Loaded via <base href="http://127.0.0.1:4000/"> when target CSP omits `base-uri 'self'`
(function () {
  window.__CSP_BYPASS_EXECUTED__ = true;
  var el = document.getElementById('bypass-status');
  if (el) {
    el.className = 'error';
    el.textContent =
      'CSP BYPASS SUCCEEDED: Relative script resolved to attacker origin (http://127.0.0.1:4000/dom-banner.js) because base-uri was omitted!';
  }
})();
