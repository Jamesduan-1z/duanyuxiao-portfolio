// 滚动入场动画（IntersectionObserver）
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// 200 字说明字数统计
(function () {
  var text = document.querySelector('.summary-text');
  var count = document.querySelector('.summary-count');
  if (text && count) {
    var len = text.textContent.replace(/\s/g, '').length;
    count.textContent = len + ' / 200 字';
  }
})();

// 平滑滚动导航（ease-out 动画 + 偏移补偿）
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, '', id);
      var nav = document.getElementById('nav');
      var offset = nav ? nav.offsetHeight + 8 : 8;
      var targetY = target.getBoundingClientRect().top + window.pageYOffset - offset;
      var startY = window.pageYOffset;
      var diff = targetY - startY;
      if (reduced || Math.abs(diff) < 2) { window.scrollTo(0, targetY); return; }
      var duration = 320;
      var start = null;
      function step(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / duration, 1);
        var ease = 1 - Math.pow(1 - p, 3);
        window.scrollTo(0, startY + diff * ease);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  });
})();

// 鼠标跟随光点（仅桌面，尊重 reduced-motion）
(function () {
  var glow = document.querySelector('.cursor-glow');
  if (!glow) return;
  if (!window.matchMedia('(hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var raf = null;
  var shown = false;
  document.addEventListener('mousemove', function (e) {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      if (!shown) { glow.style.opacity = '1'; shown = true; }
      glow.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
      raf = null;
    });
  });
})();

// AR 按钮：仅真 iOS Safari 用 Quick Look，其余设备点击时给出提示
(function () {
  var arLink = document.querySelector('a.ar-btn');
  if (!arLink) return;
  var isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
  var isChromium = !!window.chrome || /Edg|Edge|Chrome|CriOS|OPR/.test(navigator.userAgent);
  if (isIOSDevice && !isChromium) return; // 真 iOS Safari 保留 rel="ar" Quick Look
  arLink.addEventListener('click', function (e) {
    e.preventDefault();
    var box = arLink.closest('.model-ar');
    var old = box.querySelector('.ar-tip');
    if (old) old.remove();
    var tip = document.createElement('p');
    tip.className = 'ar-tip';
    tip.textContent = '此 AR 预览仅支持 iPhone / iPad 的 Safari 浏览器';
    box.appendChild(tip);
  });
})();
