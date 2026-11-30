/* Crennect Articles & Blogs: document viewer (LinkedIn-style page carousel).
   Works without this script too: the pages can still be swiped/scrolled sideways. */
(function () {
  var viewers = document.querySelectorAll('.ins-doc');
  Array.prototype.forEach.call(viewers, function (root) {
    var track = root.querySelector('.ins-doc-track');
    var pages = root.querySelectorAll('.ins-doc-page');
    var prev = root.querySelector('.ins-doc-prev');
    var next = root.querySelector('.ins-doc-next');
    var current = root.querySelector('.ins-doc-current');
    var bar = root.querySelector('.ins-doc-progress-bar');
    var openBtn = root.querySelector('.ins-doc-full');
    var closeBtn = root.querySelector('.ins-doc-close');
    var total = pages.length;
    var index = 0;
    var frame = null;
    if (!track || !total) return;

    function pageWidth() { return track.clientWidth || 1; }

    function update() {
      var i = Math.round(track.scrollLeft / pageWidth());
      if (i < 0) i = 0;
      if (i > total - 1) i = total - 1;
      index = i;
      if (current) current.textContent = i + 1;
      if (bar) bar.style.width = ((i + 1) / total * 100) + '%';
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === total - 1;
    }

    function go(i) {
      i = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: i * pageWidth(), behavior: 'smooth' });
    }

    function jump(i) {                       // instant, no animation (resize / full screen)
      track.style.scrollBehavior = 'auto';
      track.scrollLeft = i * pageWidth();
      track.style.scrollBehavior = '';
      update();
    }

    function isFull() { return root.classList.contains('ins-doc-is-full'); }

    function openFull() {
      var keep = index;
      root.classList.add('ins-doc-is-full');
      document.documentElement.style.overflow = 'hidden';
      jump(keep);
      if (closeBtn) closeBtn.focus();
    }

    function closeFull() {
      var keep = index;
      root.classList.remove('ins-doc-is-full');
      document.documentElement.style.overflow = '';
      jump(keep);
      if (openBtn) openBtn.focus();
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    if (openBtn) openBtn.addEventListener('click', openFull);
    if (closeBtn) closeBtn.addEventListener('click', closeFull);

    track.addEventListener('scroll', function () {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }, { passive: true });

    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    document.addEventListener('keydown', function (e) {
      if (!isFull()) return;
      if (e.key === 'Escape') { closeFull(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    window.addEventListener('resize', function () { jump(index); });

    update();
  });
})();
