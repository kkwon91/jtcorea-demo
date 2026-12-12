/* JT COREA — 공식 입장 팝업(홈). 들어오면 바로 열리고, '오늘 하루 보지 않기'를 누르면 그날은 다시 열리지 않는다. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, box = doc.getElementById('notice');
  if (!box) return;
  var KEY = 'jt.notice.' + (box.getAttribute('data-notice') || 'x');
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var saved = null;
  try { saved = window.localStorage.getItem(KEY); } catch (e) {}
  if (saved === today()) return;

  var body = doc.getElementById('ntBody'), last = null;
  function open() {
    last = doc.activeElement;
    box.hidden = false;
    root.classList.add('nt-open');
    if (body) { body.scrollTop = 0; try { body.focus({ preventScroll: true }); } catch (e) { body.focus(); } }
  }
  function close(skipToday) {
    if (skipToday) { try { window.localStorage.setItem(KEY, today()); } catch (e) {} }
    box.hidden = true;
    root.classList.remove('nt-open');
    if (last && last !== doc.body && last.focus) last.focus();
  }
  box.addEventListener('click', function (e) {
    if (e.target === box) { close(false); return; } // 바깥 어두운 곳
    var t = e.target.closest('[data-nt-close],[data-nt-today]');
    if (t) close(t.hasAttribute('data-nt-today'));
  });
  doc.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') { close(false); return; }
    if (e.key !== 'Tab') return;
    // 창이 열려 있는 동안 Tab 은 창 안에서만 돈다
    var f = box.querySelectorAll('button,[tabindex="0"]');
    if (!f.length) return;
    var first = f[0], end = f[f.length - 1];
    if (!box.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); end.focus(); }
    else if (!e.shiftKey && doc.activeElement === end) { e.preventDefault(); first.focus(); }
  });
  open();
})();
