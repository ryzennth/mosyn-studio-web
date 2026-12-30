(function () {
  var cfg = window.MOSYN_CONFIG || {};
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Repo link resolution: always uses the main software repo (never inferred from the Pages URL,
        since the site can be hosted in a separate repo like ryzennth.github.io/mosyn-studio-web/). */
  var repo = cfg.repo || "ryzennth/mosyn-studio";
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

  /* 8. Hero Text Scramble / Decrypt Reveal (runs once after intro fade-out; skipped under reduced motion).
     Uses an invisible sizer holding the exact original text to guarantee 0px layout shift (CLS). */
  var scrambleTargets = Array.from(document.querySelectorAll("[data-scramble]"));
  if (scrambleTargets.length && !reduceMotion) {
    var POOL_NARROW = "iljfrtI1";
    var POOL_WIDE = "MWmw#%&";
    var POOL_NORMAL = "ABCDEFGHJKLNOPQRSTUVXYZabcdefghknopqsuvxyz023456789*+";
    var GLYPH_STEP_MS = 50;
    var introDone = false;

    function pickGlyph(ch) {
      var pool = POOL_NORMAL;
      if ("iljfrtI1".indexOf(ch) !== -1) pool = POOL_NARROW;
      else if ("MWmw".indexOf(ch) !== -1) pool = POOL_WIDE;
      return pool.charAt(Math.floor(Math.random() * pool.length));
    }

    function escapeHtml(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function scrambleElement(el, durationMs, delayMs) {
      if (el._scrambling) return;
      var original = el._origText;
      if (!original) {
        original = el.textContent.replace(/\s+/g, " ").trim();
        el._origText = original;
        el.setAttribute("aria-label", original);
      }
      var len = original.length;
      if (!len) return;

      el._scrambling = true;
      var sizer = document.createElement("span");
      sizer.className = "scramble-sizer";
      sizer.setAttribute("aria-hidden", "true");
      sizer.textContent = original;

      var live = document.createElement("span");
      live.className = "scramble-live";
      live.setAttribute("aria-hidden", "true");

      el.classList.add("scramble-host");
      el.replaceChildren(sizer, live);

      /* Cache per-frame glyphs so characters churn at a calm cadence instead of every monitor refresh. */
      var frameGlyphs = new Array(len);
      var lastChurn = 0;

      function refreshGlyphs() {
        for (var i = 0; i < len; i++) {
          var ch = original.charAt(i);
          if (ch === " " || ch === "." || ch === "," || ch === "+" || ch === "-") {
            frameGlyphs[i] = ch;
          } else {
            frameGlyphs[i] = pickGlyph(ch);
          }
        }
      }
      refreshGlyphs();

      var startAt = null;
      var timerId = setTimeout(function () {
        requestAnimationFrame(tick);
      }, delayMs);

      function render(lockedCount) {
        var locked = original.slice(0, lockedCount);
        var tail = "";
        for (var i = lockedCount; i < len; i++) {
          var ch = original.charAt(i);
          tail += (ch === " " || ch === "." || ch === "," || ch === "+" || ch === "-") ? ch : frameGlyphs[i];
        }
        if (tail) {
          live.innerHTML = escapeHtml(locked) + '<span class="sc-glyph">' + escapeHtml(tail) + "</span>";
        } else {
          live.textContent = locked;
        }
      }

      /* Paint initial scrambled frame immediately so no abrupt flash appears before delay finishes. */
      render(0);

      function finish() {
        clearTimeout(timerId);
        el.classList.remove("scramble-host");
        el.textContent = original;
        el._scrambling = false;
      }

      function tick(now) {
        if (startAt === null) startAt = now;
        var elapsed = now - startAt;
        var progress = Math.min(1, elapsed / durationMs);
        /* Smooth ease-out so every letter locking left-to-right reads clearly. */
        var eased = 1 - Math.pow(1 - progress, 1.55);
        var lockedCount = Math.floor(eased * len);

        if (now - lastChurn >= GLYPH_STEP_MS) {
          refreshGlyphs();
          lastChurn = now;
        }

        if (progress >= 1) {
          finish();
          return;
        }
        render(lockedCount);
        requestAnimationFrame(tick);
      }

      /* Safety cap: always restore original text cleanly if tab is backgrounded. */
      setTimeout(function () {
        if (el._scrambling) finish();
      }, delayMs + durationMs + 500);
    }

    function runTypewriter(el, startDelayMs) {
      if (el._typing) return;
      var original = el.textContent.replace(/\s+/g, " ").trim();
      var len = original.length;
      if (!len) return;

      el._typing = true;
      el.setAttribute("aria-label", original);

      /* Invisible sizer reserves the full wrapped bounding box (0px CLS). */
      var sizer = document.createElement("span");
      sizer.className = "type-sizer";
      sizer.setAttribute("aria-hidden", "true");
      sizer.textContent = original;

      var live = document.createElement("span");
      live.className = "type-live";
      live.setAttribute("aria-hidden", "true");

      var typed = document.createElement("span");
      var cursor = document.createElement("span");
      cursor.className = "type-cursor";
      live.appendChild(typed);
      live.appendChild(cursor);

      el.classList.add("type-host");
      el.replaceChildren(sizer, live);

      var idx = 0;
      var stepTimer = null;
      var doneTimer = null;
      var finished = false;

      function finish() {
        if (finished) return;
        finished = true;
        clearTimeout(stepTimer);
        clearTimeout(doneTimer);
        el.classList.remove("type-host");
        el.textContent = original;
        el._typing = false;
      }

      function step() {
        if (finished) return;
        idx += 1;
        typed.textContent = original.slice(0, idx);
        if (idx >= len) {
          cursor.classList.add("is-done");
          doneTimer = setTimeout(finish, 480);
          return;
        }
        var ch = original.charAt(idx - 1);
        var wait = 16;
        if (ch === ".") wait = 140;
        else if (ch === ",") wait = 65;
        stepTimer = setTimeout(step, wait);
      }

      stepTimer = setTimeout(step, startDelayMs);
      /* Safety cap: always restore full plain text cleanly if tab is backgrounded. */
      setTimeout(finish, startDelayMs + 5000);
    }

    var typewriterTargets = Array.from(document.querySelectorAll("[data-typewriter]"));

    function runHeroScramble() {
      if (introDone) return;
      introDone = true;
      scrambleTargets.forEach(function (el) {
        if (el.getAttribute("data-scramble") === "headline") {
          scrambleElement(el, 2000, 40);
        }
      });
      typewriterTargets.forEach(function (el) {
        /* Start typewriter smoothly as the headline scramble nears completion. */
        runTypewriter(el, 1650);
      });
    }

    /* Trigger right when the intro overlay starts fading out (or right away if skipped). */
    if (!root.classList.contains("intro") || root.classList.contains("intro-leaving") || window.__mosynIntroLeft) {
      runHeroScramble();
    } else {
      window.addEventListener("mosyn:intro-leaving", runHeroScramble, { once: true });
      setTimeout(runHeroScramble, 1100);
    }

    /* Optional single-pass replay when hovering the headline on pointer devices. */
    var hoverMedia = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)");
    document.querySelectorAll("[data-scramble-hover]").forEach(function (el) {
      el.addEventListener("pointerenter", function () {
        if (introDone && (!hoverMedia || hoverMedia.matches) && !el._scrambling) {
          scrambleElement(el, 1250, 0);
        }
      });
    });
  } else {
    /* If there is no scramble target but there is a typewriter target, still handle reduced motion cleanly. */
    Array.from(document.querySelectorAll("[data-typewriter]")).forEach(function (el) {
      if (!el.getAttribute("aria-label")) {
        el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      }
    });
  }
})();
