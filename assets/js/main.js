(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  var toggles = Array.prototype.slice.call(document.querySelectorAll("[data-theme-toggle]"));

  function syncToggleLabels() {
    var isDark = root.getAttribute("data-theme") === "dark";
    toggles.forEach(function (btn) {
      var label = isDark ? "Switch to light theme" : "Switch to dark theme";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) { }
      syncToggleLabels();
    });
  });
  syncToggleLabels();

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".site-header");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }

  if (header) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header && navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    Array.prototype.slice.call(nav.querySelectorAll("a")).forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        header.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Portrait fallback ---------- */
  Array.prototype.slice.call(document.querySelectorAll("img[data-fallback]")).forEach(function (img) {
    function markMissing() {
      img.classList.add("is-missing");
    }
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });

  /* ---------- Copy to clipboard ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-copy]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      var original = btn.textContent;

      function done() {
        btn.textContent = "Copied ✓";
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { });
      } else {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) { }
        document.body.removeChild(textarea);
      }
    });
  });

  /* ---------- Print buttons ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-print]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Active section nav highlight ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (navLinks.length && "IntersectionObserver" in window) {
    var linkById = {};
    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) {
        linkById[id] = link;
        sections.push(sec);
      }
    });

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("is-active"); });
            var active = linkById[entry.target.id];
            if (active) active.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) { navObserver.observe(sec); });
  }

  /* ---------- Scroll progress bar & Back-to-Top ---------- */
  if (!document.body.classList.contains("cv-page")) {
    var prog = document.createElement("div");
    prog.className = "scroll-progress";
    prog.setAttribute("aria-hidden", "true");
    document.body.appendChild(prog);

    var toTop = document.createElement("button");
    toTop.type = "button";
    toTop.className = "to-top";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.title = "Back to top";
    toTop.textContent = "↑";
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    document.body.appendChild(toTop);

    function syncScrollChrome() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      prog.style.width = pct + "%";
      toTop.classList.toggle("is-visible", window.scrollY > 560);
    }
    syncScrollChrome();
    window.addEventListener("scroll", syncScrollChrome, { passive: true });
  }

  /* ---------- Interactive screenshot gallery + keyboard lightbox ---------- */
  Array.prototype.slice.call(document.querySelectorAll("[data-gallery]")).forEach(function (gallery) {
    var tabs = Array.prototype.slice.call(gallery.querySelectorAll("[data-shot-src]"));
    var img = gallery.querySelector("[data-gallery-img]");
    var cap = gallery.querySelector("[data-gallery-cap]");
    var counter = gallery.querySelector("[data-gallery-counter]");
    var stage = gallery.querySelector(".gallery-stage");
    var prevBtn = gallery.querySelector("[data-gallery-prev]");
    var nextBtn = gallery.querySelector("[data-gallery-next]");
    if (!tabs.length || !img) return;

    var currentIndex = 0;

    function selectIndex(idx) {
      currentIndex = (idx + tabs.length) % tabs.length;
      var tab = tabs[currentIndex];
      tabs.forEach(function (t, i) {
        var active = i === currentIndex;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      img.src = tab.getAttribute("data-shot-src") || img.src;
      img.alt = tab.getAttribute("data-shot-alt") || img.alt;
      if (cap) cap.textContent = tab.getAttribute("data-shot-cap") || "";
      if (counter) counter.textContent = (currentIndex + 1) + " / " + tabs.length;
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        selectIndex(i);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        selectIndex(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        selectIndex(currentIndex + 1);
      });
    }

    if (stage) {
      var lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Full-resolution screenshot preview");
      lb.innerHTML =
        '<div class="lightbox-inner">' +
        '  <div class="lightbox-bar">' +
        '    <span data-lb-cap></span>' +
        '    <div class="lightbox-actions">' +
        '      <span class="mono" data-lb-count style="color:var(--gold);margin-right:0.35rem;"></span>' +
        '      <button class="lightbox-close" type="button" data-lb-prev aria-label="Previous screenshot">← Prev</button>' +
        '      <button class="lightbox-close" type="button" data-lb-next aria-label="Next screenshot">Next →</button>' +
        '      <button class="lightbox-close" type="button" data-lb-close>Close (Esc)</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="lightbox-stage"><img data-lb-img alt="" /></div>' +
        '</div>';
      document.body.appendChild(lb);

      var lbImg = lb.querySelector("[data-lb-img]");
      var lbCap = lb.querySelector("[data-lb-cap]");
      var lbCount = lb.querySelector("[data-lb-count]");
      var lbPrev = lb.querySelector("[data-lb-prev]");
      var lbNext = lb.querySelector("[data-lb-next]");
      var lbClose = lb.querySelector("[data-lb-close]");

      function syncLb() {
        var tab = tabs[currentIndex];
        lbImg.src = tab.getAttribute("data-shot-src") || img.src;
        lbImg.alt = tab.getAttribute("data-shot-alt") || img.alt;
        lbCap.textContent = tab.getAttribute("data-shot-cap") || lbImg.alt;
        lbCount.textContent = (currentIndex + 1) + " / " + tabs.length;
      }

      function closeLb() {
        lb.classList.remove("is-open");
      }

      stage.addEventListener("click", function () {
        syncLb();
        lb.classList.add("is-open");
        lbClose.focus();
      });

      lbPrev.addEventListener("click", function () {
        selectIndex(currentIndex - 1);
        syncLb();
      });
      lbNext.addEventListener("click", function () {
        selectIndex(currentIndex + 1);
        syncLb();
      });
      lbClose.addEventListener("click", closeLb);
      lb.addEventListener("click", function (e) {
        if (e.target === lb) closeLb();
      });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowLeft") { selectIndex(currentIndex - 1); syncLb(); }
        if (e.key === "ArrowRight") { selectIndex(currentIndex + 1); syncLb(); }
      });
    }
  });
})();
