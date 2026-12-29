(function () {
  var cfg = window.MOSYN_CONFIG || {};
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Repo link resolution (default ryzennth/mosyn-studio; adapts on username.github.io/<repo>/). */
  var repo = cfg.repo || "ryzennth/mosyn-studio";
  var host = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  var seg = location.pathname.split("/").filter(Boolean)[0];
  if (host && seg && seg.indexOf(".") === -1) repo = host[1] + "/" + seg;
  if (repo) {
    document.querySelectorAll("[data-gh]").forEach(function (a) {
      a.href = "https://github.com/" + repo + a.getAttribute("data-gh");
    });
    document.querySelectorAll("[data-repo]").forEach(function (el) {
      el.textContent = repo;
    });
  }

  /* 2. Header background and scroll-progress hairline (rAF throttled). */
  var header = document.getElementById("siteHeader");
  var progressBar = document.getElementById("scrollProgress");
  var ticking = false;

  function updateScrollUI() {
    var y = window.scrollY;
    if (header && !header.classList.contains("always-solid")) {
      header.classList.toggle("solid", y > 16);
    }
    if (progressBar) {
      var max = root.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    updateScrollUI();
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  /* 3. Mobile navigation menu (Escape + outside click + resize close, returns focus to trigger). */
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("siteMenu");
  if (header && btn && menu) {
    function setMenu(open, returnFocus) {
      header.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (!open && returnFocus) btn.focus();
    }
    btn.addEventListener("click", function () {
      setMenu(btn.getAttribute("aria-expanded") !== "true", false);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });
    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) setMenu(false, false);
    });
    window.matchMedia("(min-width: 721px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false, false);
    });
  }

  /* 4. Close mobile docs ToC after selecting an anchor. */
  var mobileToc = document.getElementById("mobileToc");
  if (mobileToc) {
    mobileToc.addEventListener("click", function (e) {
      if (e.target.closest("a")) mobileToc.open = false;
    });
  }

  /* 5. Scroll reveal (once: true, disabled when prefers-reduced-motion: reduce).
     Uses IntersectionObserver plus a viewport sweep so fast anchor jumps never leave content hidden. */
  var revealEls = Array.from(document.querySelectorAll(".reveal"));
  function markVisible(el) {
    if (!el.classList.contains("is-in")) {
      el.classList.add("is-in");
    }
  }
  if (revealEls.length && !reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("reveal-ready");
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          markVisible(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    function sweepReveals() {
      var cutoff = window.innerHeight * 0.98;
      revealEls.forEach(function (el) {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < cutoff) {
          markVisible(el);
          revealObserver.unobserve(el);
        }
      });
    }
    window.addEventListener("scroll", sweepReveals, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(sweepReveals, 80); });
    window.addEventListener("load", function () { setTimeout(sweepReveals, 60); });
    sweepReveals();
  } else {
    revealEls.forEach(markVisible);
  }

  /* 6. Scroll-spy for top nav anchors (index.html) and sidebar ToC anchors (docs.html). */
  function setupScrollSpy(navLinks) {
    if (!navLinks.length) return;
    var pairs = [];

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#" || href.length < 2) return;
      var target = document.getElementById(href.slice(1));
      if (target) pairs.push({ link: link, target: target });
    });

    if (!pairs.length) return;

    function updateSpy() {
      var probe = Math.min(220, window.innerHeight * 0.3);
      var atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
      var current = null;

      if (atBottom) {
        current = pairs[pairs.length - 1].target;
      } else {
        pairs.forEach(function (p) {
          if (p.target.getBoundingClientRect().top <= probe) current = p.target;
        });
      }

      pairs.forEach(function (p) {
        p.link.classList.toggle("is-active", p.target === current);
      });
    }

    window.addEventListener("scroll", updateSpy, { passive: true });
    window.addEventListener("resize", updateSpy, { passive: true });
    updateSpy();
  }

  setupScrollSpy(Array.from(document.querySelectorAll('.links a[href^="#"]')));
  setupScrollSpy(Array.from(document.querySelectorAll('.toc-links a[href^="#"]')));

  /* 7. Reusable copy buttons ([data-copy="targetId"]). */
  document.querySelectorAll("[data-copy]").forEach(function (copyBtn) {
    var targetId = copyBtn.getAttribute("data-copy");
    var pre = document.getElementById(targetId);
    var statusId = copyBtn.getAttribute("data-status");
    var status = statusId ? document.getElementById(statusId) : null;
    if (!pre) return;
    var timer;

    function say(msg) {
      if (status) {
        status.textContent = msg;
      } else {
        copyBtn.textContent = msg;
      }
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (status) status.textContent = "";
        else copyBtn.textContent = "Copy";
      }, 2800);
    }

    copyBtn.addEventListener("click", function () {
      var text = pre.textContent.trim();
      var done = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
      done.then(function () {
        say("Copied");
      }, function () {
        var r = document.createRange();
        r.selectNodeContents(pre);
        var s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
        say(status ? "Copy blocked. Text selected, press Ctrl+C." : "Select & Ctrl+C");
      });
    });
  });
})();
