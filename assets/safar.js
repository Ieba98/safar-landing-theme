document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggler
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('mMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Reveal pop animation for elements on scroll
  var popEls = document.querySelectorAll('.reveal-pop');
  if (popEls.length > 0 && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.55 });
    popEls.forEach(function (el) { io.observe(el); });
  }

  // HOW IT WORKS: iPhone fan deck interactions
  (function () {
    var deck = document.getElementById('iphoneDeck');
    if (!deck) return;
    var cards = Array.prototype.slice.call(deck.querySelectorAll('.iphone-card'));
    var steps = Array.prototype.slice.call(document.querySelectorAll('#how-steps [role="tab"]'));
    var active = 0;

    function layout() {
      cards.forEach(function (card, i) {
        var rel = i - active; // -2,-1,0,1,2
        var x = rel * 140; // px
        var rot = rel * 10; // deg
        var y = Math.abs(rel) * 8; // px
        var scale = i === active ? 1 : 0.9;
        var z = 10 - Math.abs(rel);
        card.style.zIndex = String(z);
        if (i === active) card.classList.add('active'); else card.classList.remove('active');
        if (i !== active) card.classList.add('dim'); else card.classList.remove('dim');
        card.setAttribute('aria-hidden', i === active ? 'false' : 'true');
        card.style.transform = 'translate(-50%, ' + y + 'px) translateX(' + x + 'px) rotate(' + rot + 'deg) scale(' + scale + ')';
      });
      steps.forEach(function (btn, i) {
        var sel = i === active;
        btn.setAttribute('aria-selected', sel ? 'true' : 'false');
        btn.tabIndex = sel ? 0 : -1;
      });
    }

    function setActive(idx) {
      if (idx < 0 || idx > cards.length - 1) return;
      active = idx;
      layout();
    }

    steps.forEach(function (btn) {
      btn.addEventListener('click', function () { setActive(Number(btn.getAttribute('data-idx'))); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); setActive(Math.min(active + 1, cards.length - 1)); steps[Math.min(active, cards.length - 1)].focus(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setActive(Math.max(active - 1, 0)); steps[Math.max(active, 0)].focus(); }
      });
    });

    // Swipe handling (touch)
    var startX = 0, startY = 0, isTouch = false;
    function onStart(x, y) { startX = x; startY = y; isTouch = true; }
    function onEnd(x, y) {
      if (!isTouch) return; isTouch = false;
      var dx = x - startX, dy = y - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) setActive(Math.min(active + 1, cards.length - 1)); else setActive(Math.max(active - 1, 0));
      }
    }
    deck.addEventListener('touchstart', function (e) { if (e.touches && e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    deck.addEventListener('touchend', function (e) { if (e.changedTouches && e.changedTouches[0]) onEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY); });

    // Mouse swipe (optional)
    var mouseDown = false; var mStart = [0, 0];
    deck.addEventListener('mousedown', function (e) { mouseDown = true; mStart = [e.clientX, e.clientY]; });
    deck.addEventListener('mouseup', function (e) { if (!mouseDown) return; mouseDown = false; onEnd(e.clientX, e.clientY); });

    // initial render
    layout();
  })();
}); 