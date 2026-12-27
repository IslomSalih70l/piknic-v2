/* PIKNIC v2 — scroll motion for the home sections below the hero.
   Runs only with GSAP + ScrollTrigger and without reduced motion; content is visible without it.
   Animates transform, opacity and clip-path only (plus the one sand → night veil). */
(function () {
  "use strict";
  var html = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function init() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST || !html.classList.contains("motion")) return;
    gsap.registerPlugin(ST);
    var mm = gsap.matchMedia();

    /* Stats: hairlines grow, columns rise one after another with the scroll */
    var stats = $(".x-stats");
    if (stats) ST.create({ trigger: stats, start: "top 75%", once: true, onEnter: function () { stats.classList.add("is-in"); } });
    $$("[data-xrise]").forEach(function (el, i, all) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      gsap.fromTo(el, { y: 90 + idx * 30, opacity: 0 }, { y: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: el.parentNode, start: "top 92%", end: "top 45%", scrub: .8 } });
    });

    /* Word band: two rows travel in opposite directions with the scroll */
    $$("[data-xband-row]").forEach(function (row) {
      var dir = +row.getAttribute("data-xband-row");
      gsap.fromTo(row, { x: function () { return dir < 0 ? 0 : -window.innerWidth * .35; } },
        { x: function () { return dir < 0 ? -window.innerWidth * .55 : window.innerWidth * .2; }, ease: "none",
          scrollTrigger: { trigger: "[data-xband]", start: "top bottom", end: "bottom top", scrub: .5, invalidateOnRefresh: true } });
    });

    /* A framed photo opens up to the full width */
    $$("[data-xopen]").forEach(function (stage) {
      var target = stage.firstElementChild, img = $("img", stage);
      mm.add({ wide: "(min-width: 768px)", narrow: "(max-width: 767.98px)" }, function (c) {
        var from = c.conditions.wide ? "inset(10% 24% 10% 24%)" : "inset(6% 7% 6% 7%)";
        gsap.fromTo(target, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: stage, start: "top 95%", end: "center 55%", scrub: .6 } });
        if (img) gsap.fromTo(img, { scale: 1.35 }, { scale: 1, ease: "none",
          scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: .6 } });
      });
    });

    /* White cards float over photos at their own speed */
    $$("[data-xfloat]").forEach(function (el) {
      mm.add("(min-width: 900px)", function () {
        gsap.fromTo(el, { y: 140 }, { y: -40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: .6 } });
      });
    });

    /* Rows: the rule draws, the content slides up */
    $$("[data-xrow]").forEach(function (el) {
      var kids = el.tagName === "DETAILS" ? [$("summary", el)] : Array.prototype.slice.call(el.children);
      gsap.set(kids, { y: 40, opacity: 0 });
      ST.create({ trigger: el, start: "top 88%", once: true, onEnter: function () {
        el.classList.add("is-in");
        gsap.to(kids, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: .07, delay: .1 });
      } });
    });

    /* Photo parallax inside frames (not the ones that open up, they scale themselves) */
    $$(".x-fill img, .x-reason__img img, .x-about__card-img img").forEach(function (img) {
      if (img.closest("[data-xopen]") || img.closest("[data-xcats]")) return;
      gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none",
        scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* Product cards: rise in a wave, the photo settles */
    var cards = $$(".x-best .card");
    if (cards.length) {
      gsap.set(cards, { y: 70, opacity: 0 });
      ST.batch(cards, { start: "top 92%", once: true, onEnter: function (b) {
        gsap.to(b, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: .08 });
        b.forEach(function (c) { var im = $(".card__media img", c); if (im) gsap.fromTo(im, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: "expo.out" }); });
      } });
    }

    /* Big moment 2 — categories: full-bleed photos replace each other (desktop) */
    var cats = $("[data-xcats]");
    if (cats) mm.add("(min-width: 900px)", function () {
      var items = $$("[data-xcat]", cats), num = $("[data-xcat-num]", cats), bars = $$(".x-cats__bar b", cats), n = items.length;
      cats.classList.add("x-cats--pinned");
      items.forEach(function (it, i) {
        it.style.zIndex = i + 1;
        var name = $(".x-cat__name span", it), card = $(".x-cat__card", it), media = $(".x-cat__media", it);
        if (i) { gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)" }); gsap.set(name, { yPercent: 110 }); gsap.set(card, { y: 60, opacity: 0 }); }
        else gsap.set(media, { clipPath: "inset(0% 0% 0% 0%)" });
      });
      items[0].classList.add("is-active");
      var last = 0;
      var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: cats, start: "top top", end: "+=" + (n - 1) * 100 + "%", pin: $(".x-cats__pin", cats), scrub: .7,
        snap: { snapTo: 1 / (n - 1), duration: { min: .25, max: .7 }, ease: "power2.inOut", delay: .08 },
        onUpdate: function (s) {
          var p = s.progress * (n - 1), a = Math.min(n - 1, Math.round(p));
          bars.forEach(function (b, i) { gsap.set(b, { scaleX: Math.max(0, Math.min(1, p - i + 1)) }); });
          if (a !== last) {
            items.forEach(function (it, i) { it.classList.toggle("is-active", i === a); });
            var dir = a > last ? 1 : -1; last = a;
            gsap.fromTo(num, { yPercent: 100 * dir }, { yPercent: 0, duration: .6, ease: "expo.out", onStart: function () { num.textContent = "0" + (a + 1); } });
          }
        }
      } });
      items.forEach(function (it, i) {
        if (!i) return;
        var prev = items[i - 1], at = i - 1;
        tl.to($(".x-cat__media", it), { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.inOut" }, at)
          .fromTo($(".x-cat__media img", it), { scale: 1.12 }, { scale: 1, duration: 1, ease: "power2.out" }, at)
          .to($(".x-cat__media img", prev), { scale: 1.06, duration: 1 }, at)
          .to($(".x-cat__name span", prev), { yPercent: -110, duration: .4, ease: "power2.in" }, at)
          .to($(".x-cat__card", prev), { y: -40, opacity: 0, duration: .35 }, at)
          .to($(".x-cat__name span", it), { yPercent: 0, duration: .5, ease: "power3.out" }, at + .5)
          .to($(".x-cat__card", it), { y: 0, opacity: 1, duration: .45, ease: "power3.out" }, at + .55);
      });
      return function () {
        cats.classList.remove("x-cats--pinned");
        items.forEach(function (it) { it.style.zIndex = ""; it.classList.remove("is-active"); gsap.set([$(".x-cat__media", it), $(".x-cat__media img", it), $(".x-cat__name span", it), $(".x-cat__card", it)], { clearProps: "all" }); });
        bars.forEach(function (b) { gsap.set(b, { clearProps: "all" }); });
      };
    });

    /* Big moment 3 — nightfall: sand darkens to night, the row travels sideways */
    var vids = $("[data-xnight]");
    if (vids) {
      var veil = document.createElement("div"); veil.className = "x-videos__veil"; veil.setAttribute("aria-hidden", "true"); vids.prepend(veil);
      gsap.fromTo(veil, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: vids, start: "top 90%", end: "top 20%", scrub: true } });
      mm.add("(min-width: 900px)", function () {
        var row = $("[data-xvideos-row]", vids), vcards = $$("[data-xvcard]", vids);
        vids.classList.add("x-videos--pinned");
        var dist = function () { return Math.max(0, row.scrollWidth - window.innerWidth); };
        var move = gsap.to(row, { x: function () { return -dist(); }, ease: "none",
          scrollTrigger: { trigger: vids, start: "top top", end: function () { return "+=" + dist() * 1.2; }, pin: $(".x-videos__pin", vids), scrub: .7, invalidateOnRefresh: true } });
        vcards.forEach(function (c) {
          gsap.fromTo(c, { y: 120, opacity: .2 }, { y: 0, opacity: 1, ease: "none",
            scrollTrigger: { trigger: c, containerAnimation: move, start: "left 100%", end: "left 55%", scrub: true } });
          var im = $("img", c);
          if (im) gsap.fromTo(im, { xPercent: -8, scale: 1.2 }, { xPercent: 8, scale: 1.2, ease: "none",
            scrollTrigger: { trigger: c, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
        });
        return function () { vids.classList.remove("x-videos--pinned"); gsap.set(row, { clearProps: "transform" }); vcards.forEach(function (c) { gsap.set([c, $("img", c)], { clearProps: "all" }); }); };
      });
    }

    /* Drift: big rating number moves slower than the page */
    $$("[data-xdrift]").forEach(function (el) {
      gsap.fromTo(el, { yPercent: 35 }, { yPercent: -15, ease: "none", scrollTrigger: { trigger: el.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* Advice box grows into place */
    $$("[data-xgrow]").forEach(function (el) {
      gsap.fromTo(el, { scale: .88, y: 60 }, { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: .6 } });
    });

    /* Footer wordmark rises letter by letter */
    var mega = $(".footer__mega");
    if (mega && !mega.querySelector(".ch")) {
      mega.innerHTML = mega.textContent.split("").map(function (ch) { return '<span class="ch">' + ch + "</span>"; }).join("");
      gsap.fromTo($$(".ch", mega), { yPercent: 100 }, { yPercent: 0, ease: "none", stagger: .08,
        scrollTrigger: { trigger: mega, start: "top bottom", end: "bottom bottom", scrub: .6 } });
    }

    window.addEventListener("load", function () { ST.refresh(); });
  }

  var go = function () { if (document.fonts && document.fonts.ready) document.fonts.ready.then(init, init); else init(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
