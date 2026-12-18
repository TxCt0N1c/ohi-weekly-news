// Page turning by swipe or arrow keys. Every page also works with plain links when scripts are off.
(function () {
  var body = document.body, start = null;
  function go(key) { var href = body.getAttribute(key); if (href) location.href = href; }
  document.addEventListener('touchstart', function (ev) {
    start = ev.touches.length === 1 ? { x: ev.touches[0].clientX, y: ev.touches[0].clientY } : null;
  }, { passive: true });
  document.addEventListener('touchend', function (ev) {
    if (!start) return;
    var dx = ev.changedTouches[0].clientX - start.x, dy = ev.changedTouches[0].clientY - start.y;
    var zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    start = null;
    if (zoomed || Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
    go(dx < 0 ? 'data-next' : 'data-prev');
  }, { passive: true });
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (ev.key === 'ArrowRight') go('data-next');
    if (ev.key === 'ArrowLeft') go('data-prev');
  });
})();
