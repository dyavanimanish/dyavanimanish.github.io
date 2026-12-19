(function () {
  "use strict";
  var D = PORTFOLIO;

  // ---------- tiny DOM helper (uses textContent => safe from injection) ----------
  function el(tag, opts, children) {
    var node = document.createElement(tag);
    opts = opts || {};
    if (opts.className) node.className = opts.className;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.href) {
      node.href = opts.href;
      if (/^https?:/i.test(opts.href)) {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }
    }
    if (opts.attrs) for (var k in opts.attrs) node.setAttribute(k, opts.attrs[k]);
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }
  function $(id) { return document.getElementById(id); }
  function revealify(node) { node.classList.add("reveal"); return node; }
  function chip(text) { return el("span", { className: "chip", text: text }); }
  function bullets(className, items) {
    return el("ul", { className: className }, items.map(function (t) { return el("li", { text: t }); }));
  }

  // ---------- Head / hero ----------
  var displayName = D.name.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  document.title = displayName + " — Portfolio";
  $("logo").textContent = displayName;
  $("heroEyebrow").textContent = D.greeting;
  $("heroName").appendChild(el("span", { className: "grad", text: D.name }));
  $("heroRole").textContent = D.role;
  $("heroTagline").textContent = D.tagline;
  (D.heroMeta || []).forEach(function (m) { $("heroMeta").appendChild(el("li", { text: m })); });

  if (D.resume) {
    var r = $("resumeLink");
    r.href = D.resume;
    r.hidden = false;
  }

  D.socials.forEach(function (s) {
    $("heroSocials").appendChild(el("li", {}, [el("a", { text: s.label, href: s.url })]));
  });

  // ---------- About ----------
  D.about.forEach(function (p) { $("aboutText").appendChild(el("p", { text: p })); });
  D.stats.forEach(function (s) {
    $("stats").appendChild(el("li", {}, [el("strong", { text: s.value }), el("span", { text: s.label })]));
  });

  // ---------- Skills ----------
  D.skills.forEach(function (g) {
    var chips = el("div", { className: "chips" }, g.items.map(chip));
    $("skillsGrid").appendChild(revealify(el("div", { className: "skill-card" }, [el("h3", { text: g.group }), chips])));
  });

  // ---------- Projects + filters ----------
  var allTags = ["All"];
  D.projects.forEach(function (p) {
    p.tags.forEach(function (t) { if (allTags.indexOf(t) === -1) allTags.push(t); });
  });

  var cards = D.projects.map(function (p) {
    var links = [];
    if (p.repo) links.push(el("a", { text: "Code ↗", href: p.repo }));
    if (p.live) links.push(el("a", { text: "Live demo ↗", href: p.live }));

    var head = el("div", { className: "card-head" }, [
      el("h3", { text: p.title }),
      el("span", { className: "card-meta", text: p.year || "" })
    ]);
    var kids = [head];
    if (p.subtitle) kids.push(el("p", { className: "card-sub", text: p.subtitle }));
    kids.push(el("p", { text: p.description }));
    if (p.points && p.points.length) kids.push(bullets("card-points", p.points));
    kids.push(el("div", { className: "chips" }, (p.stack || p.tags).map(chip)));
    kids.push(el("div", { className: "card-links" }, links));

    var card = revealify(el("article", { className: "card" }, kids));
    card._tags = p.tags;
    $("projectGrid").appendChild(card);
    return card;
  });

  var filterWrap = $("filters");
  allTags.forEach(function (tag, idx) {
    var b = el("button", { className: "filter", text: tag, attrs: { type: "button", "aria-pressed": idx === 0 ? "true" : "false" } });
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(filterWrap.children, function (c) { c.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      cards.forEach(function (c) { c.hidden = !(tag === "All" || c._tags.indexOf(tag) !== -1); });
    });
    filterWrap.appendChild(b);
  });
  if (allTags.length <= 2) filterWrap.hidden = true;

  // ---------- Certifications ----------
  D.certifications.forEach(function (c) {
    var kids = [
      el("div", { className: "card-head" }, [
        el("h3", { text: c.title }),
        el("span", { className: "card-meta", text: c.date })
      ]),
      el("p", { className: "card-sub", text: c.issuer }),
      el("p", { text: c.description })
    ];
    if (c.url) kids.push(el("div", { className: "card-links" }, [el("a", { text: "View certificate ↗", href: c.url })]));
    $("certGrid").appendChild(revealify(el("article", { className: "card" }, kids)));
  });

  // ---------- Education ----------
  D.education.forEach(function (e) {
    var head = el("div", { className: "t-head" }, [
      el("h3", { text: e.title }),
      el("span", { className: "t-period", text: e.period })
    ]);
    var kids = [head, el("p", { className: "where", text: e.place })];
    if (e.points && e.points.length) kids.push(bullets("", e.points));
    $("timeline").appendChild(revealify(el("li", { className: "t-item" }, kids)));
  });

  // ---------- Contact / footer ----------
  $("contactText").textContent = D.contactText;
  $("emailBtn").href = "mailto:" + D.email;
  $("emailBtn").textContent = "Email " + D.email;
  $("footerText").textContent = "© " + new Date().getFullYear() + " " + displayName + ". Built with HTML, CSS & JavaScript.";

  // ---------- Theme toggle ----------
  var root = document.documentElement;
  $("themeToggle").addEventListener("click", function () {
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- Mobile menu ----------
  var links = $("navLinks"), menuBtn = $("menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // ---------- Scroll reveal + active nav link ----------
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (n) { io.observe(n); });

    var navAnchors = links.querySelectorAll("a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navAnchors.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  } else {
    revealEls.forEach(function (n) { n.classList.add("in"); });
  }
})();