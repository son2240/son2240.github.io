(function () {
  "use strict";

  var UI = {
    ko: {
      skip: "본문으로 건너뛰기", nav_about: "소개", nav_projects: "프로젝트", nav_skills: "기술",
      nav_timeline: "이력", nav_contact: "연락",
      projects_sub: "문제 · 내 역할 · 결과 중심으로 정리했습니다.",
      contact_text: "채용 · 연구 · 협업 제안은 이메일로 편하게 연락 주세요.",
      footer: "GitHub Pages로 호스팅", all: "전체",
      problem: "문제", role: "내 역할", result: "결과", demo: "링크", more: "문제와 내 역할",
      email: "이메일 보내기", github: "GitHub", cv: "이력서 (PDF)", linkedin: "LinkedIn",
      see_projects: "프로젝트 보기", lang_aria: "Switch to English", theme_aria: "다크 모드",
      nav_aria: "섹션", filters_aria: "분류"
    },
    en: {
      skip: "Skip to content", nav_about: "About", nav_projects: "Projects", nav_skills: "Skills",
      nav_timeline: "Experience", nav_contact: "Contact",
      projects_sub: "Each project is framed by the problem, my role, and the outcome.",
      contact_text: "For hiring, research, or collaboration, feel free to reach out by email.",
      footer: "Hosted on GitHub Pages", all: "All",
      problem: "Problem", role: "My role", result: "Outcome", demo: "Link", more: "Problem & my role",
      email: "Send email", github: "GitHub", cv: "Resume (PDF)", linkedin: "LinkedIn",
      see_projects: "See projects", lang_aria: "한국어로 보기", theme_aria: "Dark mode",
      nav_aria: "Sections", filters_aria: "Category"
    }
  };

  var S = window.SITE || {};
  if (/[?&]demo\b/.test(location.search) && window.SITE_DEMO) {
    for (var key in window.SITE_DEMO) S[key] = window.SITE_DEMO[key];
  }
  var lang = document.documentElement.lang === "en" ? "en" : "ko";
  var filter = "all";
  var openMore = {}; // project index -> fold-out open, kept across re-renders
  // The site editor's preview adds <style id="__se_live">: there, folded parts stay open so every text can be click-edited.
  var EDITOR = !!document.getElementById("__se_live");

  // Small button icons (Feather icons, MIT; GitHub mark from Octicons, MIT). Fixed strings, never content.
  var ICONS = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    github: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>'
  };

  // Content value -> string: { ko, en } picks the page language (falling back to the other one),
  // plain strings and numbers (e.g. "num": 56) are shown as they are.
  function t(v) {
    if (v == null) return "";
    if (typeof v === "object") v = v[lang] || v.ko || v.en || "";
    return String(v);
  }
  function plain(v) { // text only, for places that cannot show markup (page title, alt text, filter chips)
    var s = t(v);
    if (!/<[a-z]/i.test(s)) return s;
    var d = document.createElement("div"); d.appendChild(safe(s)); return d.textContent;
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var a in attrs) {
      if (a === "text") n.textContent = attrs[a];
      else if (a === "class") n.className = attrs[a];
      else n.setAttribute(a, attrs[a]);
    }
    (kids || []).forEach(function (k) { if (k) n.appendChild(typeof k === "string" ? document.createTextNode(k) : k); });
    return n;
  }
  // Rich text: content strings may carry a few inline tags (bold, italic, styled spans)
  // written by the site editor. Only this allow-list survives; everything else becomes text.
  var RICH_TAGS = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, SPAN: 1, SMALL: 1, MARK: 1, A: 1 };
  var RICH_CSS = /^(font-size|font-family|font-weight|font-style|color|background-color|text-decoration|letter-spacing)$/;
  function safe(html) {
    var tpl = document.createElement("template");
    tpl.innerHTML = html;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1 || !RICH_TAGS[c.tagName]) { node.replaceChild(document.createTextNode(c.textContent), c); return; }
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          if (a.name === "style") {
            var keep = a.value.split(";").filter(function (d) {
              var k = d.split(":")[0].trim().toLowerCase();
              return RICH_CSS.test(k) && !/url\(|expression/i.test(d);
            }).join(";");
            if (keep) c.setAttribute("style", keep); else c.removeAttribute("style");
          } else if (!(c.tagName === "A" && a.name === "href" && /^(https?:|mailto:)/i.test(a.value))) {
            c.removeAttribute(a.name);
          }
        });
        walk(c);
      });
    })(tpl.content);
    return tpl.content;
  }
  // bind(): put a content value into a node and mark where it came from (data-se-path),
  // so the visual editor can write in-place edits back to content.js.
  function bind(n, v, path) {
    var s = t(v);
    if (/<[a-z]/i.test(s)) { clear(n); n.appendChild(safe(s)); } else n.textContent = s;
    if (path) n.setAttribute("data-se-path", path);
    return n;
  }
  function item(n, list, i) { n.setAttribute("data-se-list", list); n.setAttribute("data-se-index", String(i)); return n; }
  function $(id) { return document.getElementById(id); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  // an empty section disappears together with its links in both section lists (header and side)
  function show(id, on) {
    $(id).hidden = !on;
    document.querySelectorAll('.nav a[href="#' + id + '"], .side-nav a[href="#' + id + '"]').forEach(function (a) { a.hidden = !on; });
  }
  function icon(name) { var s = el("span", { class: "ico", "aria-hidden": "true" }); s.innerHTML = ICONS[name]; return s; }
  function link(href, label, cls, ic) {
    var ext = /^https?:/.test(href);
    var n = el("a", { href: href, class: cls == null ? "btn" : cls });
    if (ic) n.appendChild(icon(ic));
    if (label) n.appendChild(document.createTextNode(label));
    if (ext) { n.target = "_blank"; n.rel = "noopener"; }
    return n;
  }

  function renderHero() {
    var p = S.profile || {};
    // Bound to profile.name (not plain text), so a click-edit in the site editor goes to content.js
    // instead of index.html, where this script would overwrite it.
    var name = t(p.name) ? p.name : "son2240";
    bind($("brand"), name, "profile.name");
    bind($("foot-name"), name, "profile.name");
    var av = $("avatar");
    if (p.photo && p.photo.src) { av.src = p.photo.src; av.alt = plain(p.photo.alt) || plain(name); av.hidden = false; }
    else av.hidden = true;
    bind($("eyebrow"), p.eyebrow, "profile.eyebrow");
    bind($("headline"), p.headline, "profile.headline");
    bind($("lead"), p.lead, "profile.lead");
    document.title = plain(name) + " · Portfolio";

    var cta = clear($("cta"));
    if ((S.projects || []).length) cta.appendChild(link("#projects", UI[lang].see_projects, "btn primary", "down"));
    if (p.email) cta.appendChild(link("mailto:" + p.email, UI[lang].email, (S.projects || []).length ? "btn" : "btn primary", "mail"));
    if (p.github) cta.appendChild(link(p.github, UI[lang].github, "btn", "github"));
    if (p.cv) cta.appendChild(link(p.cv, UI[lang].cv, "btn", "file"));

    var hl = clear($("highlights"));
    (S.highlights || []).forEach(function (h, i) {
      hl.appendChild(item(el("div", { class: "hl" }, [bind(el("div", { class: "num" }), h.num, "highlights." + i + ".num"),
        bind(el("div", { class: "lbl" }), h.label, "highlights." + i + ".label")]), "highlights", i));
    });
    hl.hidden = !(S.highlights || []).length;
  }

  function renderAbout() {
    var a = S.about || {}, box = clear($("about-text")), facts = clear($("facts"));
    (a.paragraphs || []).forEach(function (p, i) { box.appendChild(item(bind(el("p"), p, "about.paragraphs." + i), "about.paragraphs", i)); });
    (a.facts || []).forEach(function (f, i) {
      var v = bind(f.href ? link(f.href, "", "") : el("span"), f.v, "about.facts." + i + ".v");
      facts.appendChild(item(el("li", null, [bind(el("span", { class: "k" }), f.k, "about.facts." + i + ".k"), v]), "about.facts", i));
    });
    show("about", (a.paragraphs || []).length || (a.facts || []).length);
  }

  function renderProjects() {
    var list = S.projects || [];
    show("projects", list.length);
    if (!list.length) return;

    var kinds = [];
    list.forEach(function (p) { var k = t(p.kind); if (k && kinds.indexOf(k) < 0) kinds.push(k); });
    if (kinds.indexOf(filter) < 0) filter = "all"; // the chosen kind no longer exists
    var fbox = clear($("filters"));
    if (kinds.length > 1) {
      [["all", UI[lang].all]].concat(kinds.map(function (k) { return [k, plain(k)]; })).forEach(function (pair) {
        var b = el("button", { type: "button", class: "chip", "aria-pressed": String(filter === pair[0]), text: pair[1] });
        b.addEventListener("click", function () {
          filter = pair[0]; renderProjects();
          // the chips were rebuilt: keep keyboard focus on the one just pressed
          var on = $("filters").querySelector('[aria-pressed="true"]'); if (on) on.focus();
        });
        fbox.appendChild(b);
      });
    }
    fbox.hidden = kinds.length < 2;

    var box = clear($("project-list"));
    list.filter(function (p) { return filter === "all" || t(p.kind) === filter; }).forEach(function (p) {
      var i = list.indexOf(p), P = "projects." + i + ".";
      var card = item(el("article", { class: "card" + (p.featured ? " featured" : "") }), "projects", i);
      if (p.image && p.image.src) {
        card.appendChild(el("img", { class: "card-img", src: p.image.src, alt: plain(p.image.alt), loading: "lazy", decoding: "async" }));
      }
      card.appendChild(el("div", { class: "card-top" }, [bind(el("span", { class: "kind" }), p.kind, P + "kind"),
        bind(el("span", { class: "period" }), p.period || "", P + "period")]));
      card.appendChild(bind(el("h3"), p.title, P + "title"));
      if (p.summary) card.appendChild(bind(el("p", { class: "summary" }), p.summary, P + "summary"));

      if ((p.metrics || []).length) {
        var m = el("div", { class: "metrics", role: "group", "aria-label": UI[lang].result });
        m.style.setProperty("--n", String(Math.min(p.metrics.length, 3)));
        p.metrics.forEach(function (x, j) {
          m.appendChild(item(el("div", { class: "metric" }, [bind(el("b"), x.value, P + "metrics." + j + ".value"),
            bind(el("span"), x.label, P + "metrics." + j + ".label")]), P + "metrics", j));
        });
        card.appendChild(m);
      }

      // problem and role fold out, so the list stays easy to scan
      var dl = el("dl");
      [["problem", p.problem], ["role", p.role]].forEach(function (row) {
        if (!row[1]) return;
        var dd = el("dd");
        if (Array.isArray(row[1])) {
          var ul = el("ul");
          row[1].forEach(function (x, j) { if (t(x)) ul.appendChild(item(bind(el("li"), x, P + row[0] + "." + j), P + row[0], j)); });
          dd.appendChild(ul);
        } else bind(dd, row[1], P + row[0]);
        dl.appendChild(el("dt", { text: UI[lang][row[0]] })); dl.appendChild(dd);
      });
      if (dl.childNodes.length) {
        var dts = dl.querySelectorAll("dt").length;
        var more = el("details", { class: "more" });
        if (EDITOR || openMore[i]) more.open = true;
        more.appendChild(el("summary", { text: dts > 1 ? UI[lang].more : dl.querySelector("dt").textContent }));
        more.appendChild(dl);
        more.addEventListener("toggle", (function (k, d) { return function () { openMore[k] = d.open; }; })(i, more));
        card.appendChild(more);
      }
      // a link without an address (e.g. just added in the editor) would only reload this page
      var links = (p.links || []).filter(function (x) { return x && x.href; });
      if (links.length) {
        var lk = el("div", { class: "links" });
        links.forEach(function (x) {
          var j = p.links.indexOf(x), a = link(x.href, "", "");
          // own class: the editor's "all similar" then means link labels, not every span in the card
          a.appendChild(bind(el("span", { class: "link-text" }), t(x.label) ? x.label : x.href, P + "links." + j + ".label"));
          a.appendChild(el("span", { "aria-hidden": "true", text: " ↗" }));
          lk.appendChild(item(a, P + "links", j));
        });
        card.appendChild(lk);
      }
      if ((p.tags || []).length) {
        var tg = el("div", { class: "tags" });
        p.tags.forEach(function (x, j) { if (t(x)) tg.appendChild(item(bind(el("span", { class: "tag" }), x, P + "tags." + j), P + "tags", j)); });
        card.appendChild(tg);
      }
      box.appendChild(card);
    });
  }

  function renderSkills() {
    var list = S.skills || [], box = clear($("skill-list"));
    list.forEach(function (s, i) {
      var tg = el("div", { class: "tags" });
      (s.items || []).forEach(function (x, j) { if (t(x)) tg.appendChild(item(bind(el("span", { class: "tag" }), x, "skills." + i + ".items." + j), "skills." + i + ".items", j)); });
      box.appendChild(item(el("div", { class: "skill" }, [bind(el("h3"), s.group, "skills." + i + ".group"), tg]), "skills", i));
    });
    show("skills", list.length);
  }

  function renderTimeline() {
    var list = S.timeline || [], box = clear($("timeline-list"));
    list.forEach(function (x, i) {
      var P = "timeline." + i + ".";
      // optional "href": the title becomes a link (like about.facts)
      var what = x.href ? el("div", { class: "what" }, [bind(link(x.href, "", ""), x.what, P + "what")])
        : bind(el("div", { class: "what" }), x.what, P + "what");
      box.appendChild(item(el("li", null, [
        bind(el("div", { class: "when" }), x.when || "", P + "when"),
        what,
        t(x.desc) ? bind(el("div", { class: "desc" }), x.desc, P + "desc") : null
      ]), "timeline", i));
    });
    show("timeline", list.length);
  }

  function renderContact() {
    var p = S.profile || {}, box = clear($("contact-cta"));
    if (p.email) {
      var mail = link("mailto:" + p.email, "", "btn primary", "mail"), at = p.email.indexOf("@");
      if (at > 0) {
        mail.appendChild(document.createTextNode(p.email.slice(0, at + 1)));
        mail.appendChild(document.createElement("wbr"));
        mail.appendChild(document.createTextNode(p.email.slice(at + 1)));
      } else mail.appendChild(document.createTextNode(p.email));
      box.appendChild(mail);
    }
    if (p.github) box.appendChild(link(p.github, UI[lang].github, "btn", "github"));
    if (p.linkedin) box.appendChild(link(p.linkedin, UI[lang].linkedin, "btn", "linkedin"));
    if (p.cv) box.appendChild(link(p.cv, UI[lang].cv, "btn", "file"));
  }

  function renderUI() {
    document.documentElement.lang = lang; // the site editor also reads this to know which language a click-edit changes
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = UI[lang][n.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", UI[lang][n.getAttribute("data-i18n-aria")]); });
    var lb = $("lang-btn"), other = lang === "ko" ? "en" : "ko";
    lb.textContent = other.toUpperCase(); lb.lang = other; // its label is in the other language
    lb.setAttribute("aria-label", other.toUpperCase() + ": " + UI[lang].lang_aria); lb.title = UI[lang].lang_aria;
    var tb = $("theme-btn"); tb.setAttribute("aria-label", UI[lang].theme_aria); tb.title = UI[lang].theme_aria;
    syncTheme();
  }

  function renderAll() { renderUI(); renderHero(); renderAbout(); renderProjects(); renderSkills(); renderTimeline(); renderContact(); }

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Dark mode: a saved choice (data-theme) wins, otherwise the system setting. The button is a
  // toggle: aria-pressed="true" while dark; style.css swaps the moon and sun icons.
  var systemDark = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() { var th = document.documentElement.dataset.theme; return th ? th === "dark" : !!(systemDark && systemDark.matches); }
  function syncTheme() { $("theme-btn").setAttribute("aria-pressed", String(isDark())); }
  if (systemDark) {
    if (systemDark.addEventListener) systemDark.addEventListener("change", syncTheme);
    else if (systemDark.addListener) systemDark.addListener(syncTheme);
  }

  $("lang-btn").addEventListener("click", function () { lang = lang === "ko" ? "en" : "ko"; filter = "all"; save("lang", lang); renderAll(); });
  $("theme-btn").addEventListener("click", function () {
    var th = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = th; save("theme", th); syncTheme();
  });
  // Both section lists (header on narrow screens, side list on wide ones) mark the section being read:
  // the last visible section whose top has passed just below the header, or the last one at the page end.
  function setupScrollSpy() {
    var ids = ["about", "projects", "skills", "timeline", "contact"];
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"], .side-nav a[href^="#"]'));
    var headerNav = document.querySelector(".site-header .nav");
    var current = null, ticking = false, held = null, holdTimer = 0;
    function mark(id) {
      if (id === current) return;
      current = id;
      links.forEach(function (a) {
        if (id && a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      // narrow screens: scroll the header row sideways so the marked link is visible
      var on = headerNav && headerNav.querySelector('[aria-current="true"]');
      if (on && headerNav.scrollWidth > headerNav.clientWidth) {
        var l = on.offsetLeft - 8, r = on.offsetLeft + on.offsetWidth + 8;
        if (l < headerNav.scrollLeft) headerNav.scrollLeft = l;
        else if (r > headerNav.scrollLeft + headerNav.clientWidth) headerNav.scrollLeft = r - headerNav.clientWidth;
      }
    }
    function update() {
      ticking = false;
      var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
      var line = pad + 24, active = null;
      var visible = ids.map($).filter(function (s) { return s && !s.hidden; });
      visible.forEach(function (s) { if (s.getBoundingClientRect().top <= line) active = s.id; });
      if (visible.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = visible[visible.length - 1].id;
      mark(active);
    }
    function later() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    // a clicked link stays marked while the page scrolls to it (a short last section may never reach the line)
    links.forEach(function (a) {
      a.addEventListener("click", function () {
        held = a.getAttribute("href").slice(1); mark(held);
        clearTimeout(holdTimer); holdTimer = setTimeout(function () { held = null; }, 1200);
      });
    });
    window.addEventListener("scroll", function () {
      if (held) { clearTimeout(holdTimer); holdTimer = setTimeout(function () { held = null; }, 250); return; }
      later();
    }, { passive: true });
    window.addEventListener("resize", later);
    update();
  }
  // Wide screens pin the introduction; if it is taller than the window, let it scroll with the page instead.
  function fitHero() {
    var h = $("top");
    h.classList.remove("unstick"); // measure the intro at its natural height
    var cs = getComputedStyle(h);
    if (cs.position === "sticky" && h.offsetHeight > window.innerHeight - (parseFloat(cs.top) || 0)) h.classList.add("unstick");
  }
  window.addEventListener("resize", fitHero);
  $("lang-btn").addEventListener("click", fitHero);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero);
  // text size or spacing changes (zoom, fonts, user styles, site-editor edits) change the intro's height without a
  // resize event. Watch its parts, not the intro itself: .unstick changes the intro's own height, its parts stay the same.
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(fitHero);
    Array.prototype.forEach.call($("top").children, function (c) { ro.observe(c); });
  }

  // printing shows the folded problem/role text too
  var openedForPrint = [];
  window.addEventListener("beforeprint", function () { // may fire twice before one afterprint: keep adding
    Array.prototype.forEach.call(document.querySelectorAll("details.more"), function (d) {
      if (!d.open) { d.open = true; openedForPrint.push(d); }
    });
  });
  window.addEventListener("afterprint", function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  $("year").textContent = new Date().getFullYear();
  renderAll();
  setupScrollSpy();
  fitHero();
})();
