// Starvagant: menu mobile, campo stellare, animazioni (GSAP) e modulo contatti.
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

  /* ---------- nebulose + satelliti decorativi (iniettati in ogni pagina) ---------- */
  var neb = document.createElement("div");
  neb.className = "nebula"; neb.setAttribute("aria-hidden", "true");
  neb.innerHTML = '<span class="n1"></span><span class="n2"></span><span class="n3"></span><span class="n4"></span>';
  document.body.insertBefore(neb, document.body.firstChild);

  // satelliti e frammenti di roccia in stile carta (stessi file usati dal sito)
  var decoItems = [
    { src: "/assets/satellite.svg", x: 86, y: 16, w: 78, depth: 46, rot: -12, cls: "" },
    { src: "/assets/rock-1.svg",    x: 3,  y: 58, w: 56,  depth: 28, rot: -8,  cls: "far hide-sm" },
    { src: "/assets/satellite.svg", x: 66, y: 82, w: 48,  depth: 64, rot: 20,  cls: "far hide-sm" },
    { src: "/assets/rock-2.svg",    x: 44, y: 8,  w: 32,  depth: 18, rot: 12,  cls: "far hide-sm" },
    { src: "/assets/rock-3.svg",    x: 92, y: 62, w: 40,  depth: 80, rot: 30,  cls: "hide-sm" },
    { src: "/assets/rock-2.svg",    x: 22, y: 88, w: 26,  depth: 55, rot: -20, cls: "far hide-sm" }
  ];
  var deco = document.createElement("div");
  deco.className = "deco"; deco.setAttribute("aria-hidden", "true");
  decoItems.forEach(function (it, i) {
    var el = document.createElement("div");
    el.className = "obj " + it.cls;
    el.style.left = it.x + "%"; el.style.top = it.y + "%"; el.style.width = it.w + "px";
    el.style.transform = "rotate(" + it.rot + "deg)";
    el.innerHTML = '<img src="' + it.src + '" alt="" width="' + it.w + '">';
    it.el = el; it.ph = i * 1.7;
    deco.appendChild(el);
  });
  document.body.insertBefore(deco, neb.nextSibling);

  if (!reduce) {
    // il mouse sposta un "bersaglio"; gli oggetti lo inseguono piano (lerp), in direzione opposta = profondità
    var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    window.addEventListener("mousemove", function (e) {
      target.x = e.clientX / window.innerWidth - .5;
      target.y = e.clientY / window.innerHeight - .5;
    }, { passive: true });
    (function decoLoop(t) {
      cur.x += (target.x - cur.x) * .025;
      cur.y += (target.y - cur.y) * .025;
      for (var i = 0; i < decoItems.length; i++) {
        var it = decoItems[i], s = t / 1000;
        var tx = -cur.x * it.depth + Math.sin(s * .35 + it.ph) * 8;
        var ty = -cur.y * it.depth + Math.cos(s * .28 + it.ph) * 10;
        var r = it.rot + Math.sin(s * .2 + it.ph) * 5 + cur.x * 8;
        it.el.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg)";
      }
      requestAnimationFrame(decoLoop);
    })(0);
  }

  /* ---------- campo stellare su canvas ---------- */
  var canvas = document.getElementById("stars");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var stars = [], shooting = null, w = 0, h = 0, dpr = 1, running = true;
    var colors = ["255,255,255", "255,255,255", "255,255,255", "196,181,253", "251,191,36"];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(240, Math.round(w * h / 6500));
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() * 1.2 + .25,
          depth: Math.random() * .25 + .03,      // parallasse allo scroll
          ph: Math.random() * Math.PI * 2,
          sp: Math.random() * 1.4 + .4,
          c: colors[(Math.random() * colors.length) | 0]
        });
      }
      if (reduce) draw(0);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var sy = window.scrollY || 0;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var y = ((s.y - sy * s.depth) % h + h) % h;
        var a = reduce ? .6 : .25 + .55 * Math.abs(Math.sin(t / 1000 * s.sp + s.ph));
        ctx.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) drawShooting();
    }

    function drawShooting() {
      if (!shooting && Math.random() < .0025) {
        shooting = { x: Math.random() * w * .7 + w * .2, y: Math.random() * h * .35, life: 0 };
      }
      if (!shooting) return;
      shooting.life += 1;
      var p = shooting.life / 55, len = 90;
      var x = shooting.x - p * 320, y = shooting.y + p * 160;
      var g = ctx.createLinearGradient(x, y, x + len, y - len / 2);
      g.addColorStop(0, "rgba(255,255,255," + (1 - p) + ")");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len / 2); ctx.stroke();
      if (p >= 1) shooting = null;
    }

    function loop(t) { if (running) draw(t); requestAnimationFrame(loop); }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { running = !document.hidden; });
    resize();
    if (reduce) window.addEventListener("scroll", function () { draw(0); }, { passive: true });
    else requestAnimationFrame(loop);
  }

  /* ---------- animazioni GSAP (solo se caricato e se le animazioni sono gradite) ---------- */
  if (!window.gsap || reduce) {
    root.classList.remove("anim");
  } else {
    var gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    var heroSection = document.querySelector(".hero, .page-hero");
    if (document.querySelector(".reveal-hero")) gsap.from(".reveal-hero", { y: 26, opacity: 0, duration: .8, ease: "power3.out", stagger: .09 });
    if (document.querySelector(".hero-visual")) gsap.from(".hero-visual", { x: -80, y: 30, rotation: -6, opacity: 0, duration: 1.4, ease: "power3.out" });

    if (window.ScrollTrigger) {
      // l'astronauta "pedala via" mentre si scorre oltre l'hero
      if (heroSection && heroSection.querySelector(".mascot")) gsap.to(heroSection.querySelector(".mascot"), {
        x: 140, y: -60, rotation: 6, ease: "none",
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
