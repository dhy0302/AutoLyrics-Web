/* Auto Lyrics 官网 · 交互：灯箱预览、进场动效、数字滚动 */
(function () {
  "use strict";

  /* ---------- 灯箱 ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  var lbClose = lb ? lb.querySelector(".lightbox__close") : null;
  var lastFocus = null;

  function openLightbox(src, cap) {
    if (!lb) return;
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = cap || "";
    lbCap.textContent = cap || "";
    lb.hidden = false;
    document.documentElement.style.overflow = "hidden";
    lbClose && lbClose.focus();
  }
  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.src = "";
    document.documentElement.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(btn.getAttribute("data-lightbox"), btn.getAttribute("data-caption"));
    });
  });
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    lbClose && lbClose.addEventListener("click", closeLightbox);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- 进场动效：给卡片 / 节点加 .reveal，进入视口后错峰出现 ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".card, .chain__node, .stats__item, .steps__item, .gitem, .voice, .oss, .quote-card, .srcs__row, .faq details, .sec-head"
    );
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 6, 5) * 45 + "ms";
      io.observe(el);
    });
  }

  /* ---------- 数字滚动：<span class="stat-num" data-count="9"> ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var nums = document.querySelectorAll(".stat-num[data-count]");
    var nio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          var target = parseInt(el.getAttribute("data-count"), 10) || 0;
          var t0 = performance.now();
          var dur = 900;
          function tick(now) {
            var k = Math.min(1, (now - t0) / dur);
            var eased = 1 - Math.pow(1 - k, 3);
            el.textContent = String(Math.round(target * eased));
            if (k < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          nio.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    nums.forEach(function (el) { nio.observe(el); });
  }

  /* ---------- 导航高亮当前区块 ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  if (navLinks.length && "IntersectionObserver" in window) {
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    var sio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          navLinks.forEach(function (a) { a.style.color = ""; a.style.background = ""; });
          var a = map[en.target.id];
          if (a) { a.style.color = "var(--ink)"; a.style.background = "var(--bg-soft)"; }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    Object.keys(map).forEach(function (id) { sio.observe(document.getElementById(id)); });
  }
})();
