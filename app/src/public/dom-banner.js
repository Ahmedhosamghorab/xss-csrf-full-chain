// Safe DOM handling using textContent (no innerHTML sink).
(function () {
  var params = new URLSearchParams(window.location.search);
  var msg = params.get('msg') || (window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '');
  var banner = document.getElementById('dom-welcome');
  if (msg && banner) {
    banner.classList.remove('hidden');
    banner.textContent = 'Lab notice: ' + msg;
  }
})();
