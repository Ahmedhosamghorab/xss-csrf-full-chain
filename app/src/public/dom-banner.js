// Intentionally unsafe DOM handling for Phase 3 DOM-based XSS testing.
(function () {
  var params = new URLSearchParams(window.location.search);
  var msg = params.get('msg') || (window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '');
  var banner = document.getElementById('dom-welcome');
  if (msg && banner) {
    banner.style.display = 'block';
    banner.innerHTML = 'Lab notice: ' + msg;
  }
})();
