// Starvagant: menu mobile, campo stellare negli oblò, animazioni (GSAP) e modulo contatti.
(function () {
  window.svReady = true;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- oblò: campo stellare dentro ogni pannello spaziale ---------- */
  // le stelle vivono solo negli oblò (hero, contatti, illustrazioni delle pagine interne)
  document.querySelectorAll(".hero-visual").forEach(function (hv) {
    if (!hv.querySelector("canvas.starfield")) {
      var c = document.createElement("canvas");
      c.className = "starfield"; c.setAttribute("aria-hidden", "true");
      hv.insertBefore(c, hv.firstChild);
    }
  });
  var colors = ["255,255,255", "255,255,255", "255,255,255", "196,181,253", "246,192,79"];
  var fields = [];
  document.querySelectorAll("canvas.starfield").forEach(function (canvas) {
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    var f = { canvas: canvas, ctx: ctx, stars: [], w: 0, h: 0, shooting: null, visible: true };
    f.resize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = canvas.getBoundingClientRect();
      f.w = r.width; f.h = r.height;
      canvas.width = Math.max(1, f.w * dpr); canvas.height = Math.max(1, f.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(220, Math.round(f.w * f.h / 2600));
      f.stars = [];
      for (var i = 0; i < n; i++) {
        f.stars.push({ x: Math.random() * f.w, y: Math.random() * f.h, r: Math.random() * 1.1 + .25,
          ph: Math.random() * 6.283, sp: Math.random() * 1.4 + .4, c: colors[(Math.random() * colors.length) | 0] });
      }
      f.draw(0);
    };
    f.draw = function (t) {
      ctx.clearRect(0, 0, f.w, f.h);
      for (var i = 0; i < f.stars.length; i++) {
        var s = f.stars[i];
        var a = reduce ? .65 : .25 + .6 * Math.abs(Math.sin(t / 1000 * s.sp + s.ph));
        ctx.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
      if (reduce) return;
      if (!f.shooting && Math.random() < .003) f.shooting = { x: Math.random() * f.w * .6 + f.w * .35, y: Math.random() * f.h * .35, life: 0 };
      if (f.shooting) {
        var sh = f.shooting, p = ++sh.life / 50, len = 70;
        var x = sh.x - p * 240, y = sh.y + p * 120;
        var g = ctx.createLinearGradient(x, y, x + len, y - len / 2);
        g.addColorStop(0, "rgba(255,255,255," + (1 - p) + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len / 2); ctx.stroke();
        if (p >= 1) f.shooting = null;
      }
    };
    fields.push(f);
  });
  function resizeAll() { fields.forEach(function (f) { f.resize(); }); }
  window.addEventListener("resize", resizeAll);
  resizeAll();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { fields.forEach(function (f) { if (f.canvas === e.target) f.visible = e.isIntersecting; }); });
    });
    fields.forEach(function (f) { io.observe(f.canvas); });
  }

  // satelliti e frammenti nell'oblò dell'hero: seguono piano il mouse (parallasse)
  var floaters = Array.prototype.slice.call(document.querySelectorAll(".stage .fl"));
  if (!reduce && (fields.length || floaters.length)) {
    var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    window.addEventListener("mousemove", function (e) {
      target.x = e.clientX / window.innerWidth - .5;
      target.y = e.clientY / window.innerHeight - .5;
    }, { passive: true });
    floaters.forEach(function (el, i) { el._d = +(el.dataset.depth || 20); el._ph = i * 1.7; el._r = +(el.dataset.rot || 0); });
    (function loop(t) {
      if (!document.hidden) {
        fields.forEach(function (f) { if (f.visible) f.draw(t); });
        cur.x += (target.x - cur.x) * .03; cur.y += (target.y - cur.y) * .03;
        var s = t / 1000;
        for (var i = 0; i < floaters.length; i++) {
          var el = floaters[i];
          var tx = -cur.x * el._d + Math.sin(s * .35 + el._ph) * 5;
          var ty = -cur.y * el._d + Math.cos(s * .28 + el._ph) * 6;
          var r = el._r + Math.sin(s * .2 + el._ph) * 5 + cur.x * 6;
          el.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg)";
        }
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- animazioni GSAP (solo se caricato e se le animazioni sono gradite) ---------- */
  if (!window.gsap || reduce) {
    root.classList.remove("anim");
  } else {
    var gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    var heroSection = document.querySelector(".hero, .page-hero");
    if (document.querySelector(".reveal-hero")) gsap.from(".reveal-hero", { y: 26, opacity: 0, duration: .8, ease: "power3.out", stagger: .09 });
    if (document.querySelector(".stage .mascot, .hero-visual .mascot")) gsap.from(".stage .mascot, .hero-visual .mascot", { x: -90, y: 24, rotation: -8, opacity: 0, duration: 1.4, ease: "power3.out" });

    if (window.ScrollTrigger) {
      // l'astronauta "pedala via" mentre si scorre oltre l'hero
      if (heroSection && heroSection.querySelector(".mascot")) gsap.to(heroSection.querySelector(".mascot"), {
        x: 60, y: -24, rotation: 4, ease: "none",
        scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: .6 }
      });
      window.ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: function (els) {
          gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: "power3.out", stagger: .08 });
        }
      });
    } else {
      root.classList.remove("anim");
    }
  }

  /* ---------- modulo contatti ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
      status.className = "form-status err";
      status.textContent = form.dataset.msgConfig;
      return;
    }
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    status.className = "form-status";
    status.textContent = form.dataset.msgSending;
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.className = "form-status ok";
        status.textContent = form.dataset.msgOk;
      })
      .catch(function () {
        status.className = "form-status err";
        status.textContent = form.dataset.msgErr;
      })
      .then(function () { btn.disabled = false; });
  });
})();
