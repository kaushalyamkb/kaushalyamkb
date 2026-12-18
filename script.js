(function () {
  "use strict";

  /* ---------- Project data ---------- */
  var WP = "Custom WordPress theme development";
  var RL = "Front-end in React, parts of the back-end in Laravel";
  var projects = [
    { name: "John Keells Foundation", url: "https://johnkeellsfoundation.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Mainstem Sidekick", url: "https://sidekick.mainstem.io/mainstem", cat: "ai", desc: "AI chatbot using algorithm initialization and the Azure cloud API.", tags: ["AI", "Azure", "Chatbot"] },
    { name: "Crystal Construction", url: "https://www.crystalconstruction.lk/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Driveline", url: "https://www.driveline.lk/", cat: "react", desc: RL + ".", tags: ["React", "Laravel"] },
    { name: "Yellawt", url: "https://www.yellawt.com/", cat: "react", desc: RL + ".", tags: ["React", "Laravel"] },
    { name: "RFTL", url: "https://www.rftl.lk/", cat: "react", desc: RL + ".", tags: ["React", "Laravel"] },
    { name: "Myco Global", url: "https://myco.global/", cat: "react", desc: RL + ".", tags: ["React", "Laravel"] },
    { name: "Mitshu", url: "https://www.mitshu.lk/", cat: "react", desc: "Front-end developed using React.", tags: ["React"] },
    { name: "SC Printing International", url: "https://www.scprintingint.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "It's About Time", url: "https://itsabouttime.lk/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Sanjeewani Ayurveda", url: "https://www.sanjeewanieayurveda.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Gran Bell Hotel", url: "http://granbellhotel.lk/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Kicovera", url: "https://www.kicovera.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Virstack", url: "https://www.virstack.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Revocare Solutions", url: "https://www.revocaresolutions.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "The Peko Trails Sri Lanka", url: "https://www.thepekoetrailsrilanka.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Aqua Pizzeria", url: "https://www.aquapizzeria.com/", cat: "wordpress", desc: "Full site built with custom WordPress theme development.", tags: ["WordPress", "Custom Theme"] },
    { name: "Resplendent Ceylon", url: "https://www.resplendentceylon.com/", cat: "partial", desc: "Developed selected pages using WordPress.", tags: ["WordPress", "Pages"] },
    { name: "Fair First", url: "https://www.fairfirst.lk/", cat: "partial", desc: "Developed selected pages using WordPress.", tags: ["WordPress", "Pages"] },
    { name: "Spa Ceylon (LK)", url: "https://lk.spaceylon.com/", cat: "partial", desc: "Developed selected pages using WordPress.", tags: ["WordPress", "Pages"] },
    { name: "Aquaforte Restaurant", url: "https://www.aquaforterestaurant.com/", cat: "partial", desc: "Developed selected pages using WordPress.", tags: ["WordPress", "Pages"] }
  ];

  var grid = document.getElementById("projectGrid");
  projects.forEach(function (p, i) {
    var a = document.createElement("a");
    a.className = "project";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.dataset.cat = p.cat;
    a.style.animationDelay = (i % 9) * 40 + "ms";
    var host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    a.innerHTML =
      "<h3><span></span><span class='arrow'>↗</span></h3>" +
      "<p></p><div class='tags'></div><div class='host'></div>";
    a.querySelector("h3 span").textContent = p.name;
    a.querySelector("p").textContent = p.desc;
    a.querySelector(".host").textContent = host;
    var tags = a.querySelector(".tags");
    p.tags.forEach(function (t) {
      var s = document.createElement("span");
      s.className = "tag";
      s.textContent = t;
      tags.appendChild(s);
    });
    grid.appendChild(a);
  });

  /* Filters */
  var filterBtns = document.querySelectorAll(".filter");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.dataset.filter;
      document.querySelectorAll(".project").forEach(function (card) {
        card.classList.toggle("hide", f !== "all" && card.dataset.cat !== f);
      });
    });
  });

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
  document.getElementById("themeToggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var menu = document.getElementById("menu");
  var menuToggle = document.getElementById("menuToggle");
  menuToggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Nav shadow + active link ---------- */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  var links = {};
  menu.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

    /* Reveal on scroll */
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); reveal.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });

    /* Count-up stats */
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, end = +el.dataset.count, n = 0;
        var step = Math.max(1, Math.ceil(end / 40));
        var t = setInterval(function () {
          n = Math.min(end, n + step);
          el.textContent = n;
          if (n >= end) clearInterval(t);
        }, 35);
        counter.unobserve(el);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(function (el) { counter.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
    document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = el.dataset.count; });
  }

  /* ---------- Typing effect ---------- */
  var words = ["Full Stack Developer", "Team Lead", "WordPress Specialist", "UI/UX Engineer"];
  var typed = document.getElementById("typed");
  var wi = 0, ci = 0, deleting = false;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    typed.textContent = words[0];
  } else {
    (function tick() {
      var w = words[wi];
      ci += deleting ? -1 : 1;
      typed.textContent = w.slice(0, ci);
      var delay = deleting ? 45 : 90;
      if (!deleting && ci === w.length) { deleting = true; delay = 1400; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
