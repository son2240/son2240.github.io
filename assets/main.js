/* Renders content.js. One script for the home page (<body data-page="home">) and the case studies
   (<body data-page="case" data-project="slug" data-root="../../">). No build step, no dependencies. */
(function () {
  "use strict";

  var UI = {
    ko: {
      skip: "본문으로 건너뛰기", nav_projects: "프로젝트", nav_about: "소개", nav_skills: "기술", nav_timeline: "이력", nav_contact: "연락",
      nav_aria: "페이지 안 이동", more: "과정과 결과 보기", back: "모든 프로젝트", problem: "문제", role: "맡은 일", numbers: "주요 수치",
      period: "기간", tech: "기술", links: "링크", next: "다음 프로젝트", email: "이메일", cv: "이력서 (PDF)",
      noise: "노이즈", targets: "X에 넣을 분야", field_note: "X에 넣을 분야 선택. 점은 Diffusion 모델의 실제 수식대로 움직임",
      scene: "장면", compare: "비교", diff: "차이 (95% 신뢰구간)", failed: "10° 넘게 틀림",
      lang_aria: "Switch to English", theme_aria: "다크 모드", title: "AI for X: Diffusion 모델과 VLM 연구"
    },
    en: {
      skip: "Skip to content", nav_projects: "Projects", nav_about: "About", nav_skills: "Skills", nav_timeline: "Timeline", nav_contact: "Contact",
      nav_aria: "On this page", more: "Read the case study", back: "All projects", problem: "The problem", role: "My part", numbers: "Key numbers",
      period: "Period", tech: "Built with", links: "Links", next: "Next project", email: "Email", cv: "Resume (PDF)",
      noise: "Noise", targets: "Choose a field for X", field_note: "Pick a field to replace X. The dots follow the real equation behind diffusion models.",
      scene: "Scene", compare: "Comparison", diff: "Difference (95% interval)", failed: "Off by more than 10°",
      lang_aria: "한국어로 보기", theme_aria: "Dark mode", title: "AI for X: research on diffusion and vision-language models"
    }
  };

  var S = window.SITE || {}, root = document.documentElement, body = document.body;
  var PAGE = body.getAttribute("data-page") || "home", ROOT = body.getAttribute("data-root") || "";
  // The site editor's preview adds <style id="__se_live">; there the page stays still and links point at files.
  var EDITOR = !!document.getElementById("__se_live"), FILES = EDITOR || location.protocol === "file:";
  var lang = root.lang === "en" ? "en" : "ko", field = null;
  var about = document.querySelector('meta[name="description"]'), aboutKo = about ? about.content : "";

  /* ---------- helpers ---------- */
  function ui(k) { return UI[lang][k]; }
  function t(v) { // { ko, en } -> page language, falling back to the other one; numbers and strings as they are
    if (v == null) return "";
    if (typeof v === "object") v = v[lang] || v.ko || v.en || "";
    v = String(v);
    // Keep on one line: a Korean particle and the sign it follows ("30.6%" + "가"), a range ("2.8–7.9", "+0.3 ~ +2.8"),
    // "p = 0.67" and a number with its English unit ("1 cm"). Paths stay as they are, and so does everything in the
    // editor, which saves the text it finds on the page.
    return EDITOR || /^\S*\/\S*$/.test(v) ? v : v.replace(/([%)\]\u00b0])(?=[\uac00-\ud7a3])/g, "$1\u2060")
      .replace(/(\d)\u2013(?=\d)/g, "$1\u2060\u2013\u2060").replace(/ ([=~]) (?=[+\u2212]?\d)/g, "\u00a0$1\u00a0")
      .replace(/(\d) (?=(?:cm|points)\b)/g, "$1\u00a0");
  }
  function $(id) { return document.getElementById(id); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var a in attrs || {}) {
      if (a === "text") n.textContent = attrs[a]; else if (a === "class") n.className = attrs[a]; else n.setAttribute(a, attrs[a]);
    }
    (kids || []).forEach(function (k) { if (k) n.appendChild(typeof k === "string" ? document.createTextNode(k) : k); });
    return n;
  }
  // Content may carry a few inline tags written by the site editor. Only this list survives; the rest becomes text.
  var RICH = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, SPAN: 1, SMALL: 1, MARK: 1, A: 1 };
  var RICH_CSS = /^(font-size|font-family|font-weight|font-style|color|background-color|text-decoration|letter-spacing)$/;
  function safe(html) {
    var tpl = document.createElement("template");
    tpl.innerHTML = html;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.tagName === "DIV" || c.tagName === "P") { // Enter in the site editor starts a <div>: keep it as a line break
          walk(c); if (c.previousSibling) node.insertBefore(el("br"), c);
          while (c.firstChild) node.insertBefore(c.firstChild, c);
          node.removeChild(c); return;
        }
        if (c.nodeType !== 1 || !RICH[c.tagName]) { node.replaceChild(document.createTextNode(c.textContent), c); return; }
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          if (a.name === "style") {
            var keep = a.value.split(";").filter(function (d) {
              return RICH_CSS.test(d.split(":")[0].trim().toLowerCase()) && !/url\(|expression/i.test(d);
            }).join(";");
            if (keep) c.setAttribute("style", keep); else c.removeAttribute("style");
          } else if (!(c.tagName === "A" && a.name === "href" && /^(https?:|mailto:)/i.test(a.value))) c.removeAttribute(a.name);
        });
        walk(c);
      });
    })(tpl.content);
    return tpl.content;
  }
  function plain(v) {
    var s = t(v);
    if (!/<[a-z]/i.test(s)) return s;
    var d = document.createElement("div"); d.appendChild(safe(s)); return d.textContent;
  }
  // bind(): show a content value and record where it came from, so the site editor can write edits back to content.js
  function bind(n, v, path) {
    var s = t(v);
    if (/<[a-z]/i.test(s)) clear(n).appendChild(safe(s)); else n.textContent = s;
    if (path) { n.setAttribute("data-se-path", path); n.shown = n.innerHTML; }
    return n;
  }
  // the site editor changes the page and content.js, but not the texts this page was built from: take its edits over before building again
  function takeEdits() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-se-path]"), function (n) {
      if (n.innerHTML === n.shown) return;
      var keys = n.getAttribute("data-se-path").split("."), last = keys.pop(), o = keys.reduce(function (x, k) { return x[k]; }, S);
      var v = n.children.length ? n.innerHTML : n.textContent;
      if (o[last] && typeof o[last] === "object") o[last][lang] = v; else o[last] = v;
    });
  }
  function item(n, list, i) { n.setAttribute("data-se-list", list); n.setAttribute("data-se-index", String(i)); return n; }
  function url(p) { return /^(https?:|mailto:|data:|#|\/)/.test(p) ? p : ROOT + p; }
  function link(href, kids) {
    var n = el("a", { href: href }, kids);
    if (/^https?:/.test(href)) { n.target = "_blank"; n.rel = "noopener"; }
    return n;
  }
  function caseUrl(p) { return ROOT + "projects/" + p.slug + "/" + (FILES ? "index.html" : ""); }
  function many(list, fn) { return (list || []).map(fn); }
  function describe(title, english) { // the Korean description is written in the page's <head>
    document.title = title;
    if (about) about.content = lang === "ko" ? aboutKo : english;
  }

  /* ---------- figures ---------- */
  function flow(f, P) {
    var steps = f.steps || [];
    var ol = el("ol", { class: "flow" }, many(steps, function (s, i) {
      var Q = P + "steps." + i + ".";
      return item(el("li", { class: "flow-step" }, [
        el("span", { class: "flow-node", "aria-hidden": "true" }),
        el("div", { class: "flow-text" }, [bind(el("b"), s.label, Q + "label"), s.note ? bind(el("span"), s.note, Q + "note") : null]),
        s.stop ? bind(el("p", { class: "flow-stop" }), s.stop, Q + "stop") : null
      ]), P + "steps", i);
    }));
    ol.style.setProperty("--n", steps.length);
    function fit() { fitFlow(ol); }
    if (window.ResizeObserver) new ResizeObserver(fit).observe(ol); else setTimeout(fit, 0);
    return ol;
  }
  // side by side when every step gets enough room, otherwise top to bottom (always on a phone)
  function fitFlow(ol) { ol.classList.toggle("is-row", ol.clientWidth >= Math.max(380, ol.children.length * 100)); }
  function picture(f, eager) {
    var n = el("img", { src: url(t(f.src)), alt: plain(f.alt), loading: eager ? "eager" : "lazy" });
    if (f.w && f.h) { n.width = f.w; n.height = f.h; } // keeps the page from jumping while it loads
    return n;
  }
  function hud(f, P) { // the LENS glasses screen, drawn like CardView.java: 480 x 480, green on black
    return el("div", { class: "hud" }, many(f.cards, function (c, i) {
      var Q = P + "cards." + i + ".", now = i ? "14:03:01" : "14:02:31";
      var foot = el("p", { class: "hud-foot" }, [el("span", { text: c.idle ? "" : "탭: 확인" }), el("span", { text: now }), el("span", { text: c.idle ? c.idle + " · LENS" : "● LENS" })]);
      return item(el("div", null, [
        el("div", { class: "hud-screen" + (c.idle ? " is-idle" : ""), lang: "ko" }, c.idle ? [el("p", { class: "hud-body", text: c.idle }), foot]
          : [el("div", { class: "hud-card" }, [el("p", { class: "hud-head", text: c.head }), el("p", { class: "hud-body", text: c.body }), el("p", { class: "hud-body", text: c.where }), el("p", { class: "hud-body", text: "→ " + c.action })]), foot]),
        bind(el("p", { class: "hud-note" }), c.note, Q + "note")]), P + "cards", i);
    }));
  }
  function marks(kids) { return el("div", { class: "plot", "aria-hidden": "true" }, kids); }
  function mark(cls, left, width) {
    var n = el("i", { class: cls }); n.style.left = left + "%"; if (width != null) n.style.width = width + "%"; return n;
  }
  function axis(ticks, pos, label) {
    return el("div", { class: "axis", "aria-hidden": "true" }, ticks.map(function (v) {
      var s = el("span", { text: label(v) }); s.style.left = pos(v) + "%"; return s;
    }));
  }
  // On a narrow page the rows turn into a grid, which makes some browsers forget this is a table. The roles keep it one.
  function th(cls, text, path, scope) { var n = el("th", { class: cls, scope: scope || "col", role: scope ? "rowheader" : "columnheader" }); return path ? bind(n, text, path) : (n.textContent = text, n); }
  function td(cls, kids) { return el("td", { class: cls, role: "cell" }, kids); }
  function tr(cells) { return el("tr", { role: "row" }, cells); }
  function table(cls, headCells, rows) {
    return el("div", { class: "plot-wrap" }, [el("table", { class: "plot-table" + cls, role: "table" }, [el("thead", { role: "rowgroup" }, [tr(headCells)]), el("tbody", { role: "rowgroup" }, rows)])]);
  }
  function dumbbell(f, P) { // two methods per row on a log scale
    var lo = Math.log10(f.min), hi = Math.log10(f.max);
    function pos(v) { return (Math.log10(v) - lo) / (hi - lo) * 100; }
    var grid = f.ticks.map(function (v) { return ["g", pos(v)]; }).concat([["g limit", pos(f.threshold)]]);
    var rows = many(f.rows, function (r) {
      var a = pos(r.a), b = pos(r.b);
      return tr([
        th("name", t(r.label), null, "row"),
        td("plot-cell", [marks(grid.map(function (g) { return mark(g[0], g[1]); }).concat([
          mark("bar", Math.min(a, b), Math.abs(a - b)), mark("dot base", b), mark("dot" + (r.a > f.threshold ? " over" : ""), a)]))]),
        td("num", [r.a.toFixed(r.a < 10 ? 2 : 1) + f.unit]), td("num", [r.b.toFixed(2) + f.unit])
      ]);
    });
    var legend = el("p", { class: "legend" }, [
      el("span", null, [el("i"), bind(el("span"), f.a, P + "a")]), el("span", null, [el("i", { class: "over" }), ui("failed")]),
      el("span", null, [el("i", { class: "base" }), bind(el("span"), f.b, P + "b")])]);
    return el("div", null, [legend, table("", [th("name", ui("scene")), td("plot-cell", [axis(f.ticks, pos, function (v) { return v + f.unit; })]), th("num", t(f.a)), th("num", t(f.b))], rows)]);
  }
  function signed(v, d) { return (v > 0 ? "+" : v < 0 ? "−" : "") + (d ? Math.abs(v).toFixed(d) : Math.abs(v)); } // a true minus sign
  function decimals(list) { return list.reduce(function (n, v) { return Math.max(n, (String(v).split(".")[1] || "").length); }, 0); }
  function interval(f, P) { // a difference with its confidence interval, against zero
    function pos(v) { return (v - f.min) / (f.max - f.min) * 100; }
    var d = decimals([].concat.apply([], (f.rows || []).map(function (r) { return [r.value, r.lo, r.hi]; }))); // "3.20" next to "2.99"
    var rows = many(f.rows, function (r, i) {
      return tr([
        th("name", r.label, P + "rows." + i + ".label", "row"),
        td("plot-cell", [marks(f.ticks.map(function (v) { return mark("g" + (v === 0 ? " zero" : ""), pos(v)); })
          .concat([mark("bar ci", pos(r.lo), pos(r.hi) - pos(r.lo)), mark("dot", pos(r.value))]))]),
        td("num", [el("b", { text: signed(r.value, d) }), " [" + signed(r.lo, d) + ", " + signed(r.hi, d) + "]"])
      ]);
    });
    return table(" is-tall", [th("name", ui("compare")), td("plot-cell", [axis(f.ticks, pos, signed)]), th("num", ui("diff"))], rows);
  }
  function figure(f, P, cls, eager) {
    if (!f) return null;
    var inner = f.type === "flow" ? flow(f, P) : f.type === "hud" ? hud(f, P) : f.type === "dumbbell" ? dumbbell(f, P) : f.type === "interval" ? interval(f, P)
      : f.src ? picture(f, eager) : null;
    if (!inner) return null;
    return el("figure", { class: cls || "" }, [el("div", { class: "fig-body" + (f.src ? "" : " pad") }, [inner]),
      f.caption ? bind(el("figcaption"), f.caption, P + "caption") : null]);
  }
  function numbers(p, P, cls) {
    if (!(p.metrics || []).length) return null;
    return el("dl", { class: cls, "aria-label": ui("numbers") }, many(p.metrics, function (m, j) {
      return item(el("div", null, [bind(el("dt"), m.value, P + "metrics." + j + ".value"), bind(el("dd"), m.label, P + "metrics." + j + ".label")]), P + "metrics", j);
    }));
  }
  function projectLinks(p, P) {
    return many((p.links || []).filter(function (x) { return x && x.href; }), function (x) {
      return item(link(x.href, [bind(el("span"), x.label || x.href, P + "links." + p.links.indexOf(x) + ".label")]), P + "links", p.links.indexOf(x));
    });
  }

  /* ---------- home ---------- */
  function renderHero() {
    var p = S.profile || {}, h = bind($("headline"), p.headline, "profile.headline"), big = h.querySelector("strong");
    if (big && !EDITOR) { // the last word of "AI for X" is the part that changes
      var words = big.textContent.trim().split(" "), x = words.pop();
      clear(big).appendChild(document.createTextNode(words.join(" ") + " "));
      big.appendChild(el("span", { class: "x", id: "x-word", text: x }));
    }
    bind($("lead"), p.lead, "profile.lead");
    var box = clear($("hero-links"));
    if (p.email) box.appendChild(link("mailto:" + p.email, [ui("email")]));
    if (p.github) box.appendChild(link(p.github, ["GitHub"]));
    if (p.linkedin) box.appendChild(link(p.linkedin, ["LinkedIn"]));
    if (p.cv) box.appendChild(link(url(p.cv), [ui("cv")]));
    renderTargets("X");
  }
  function renderTargets(on) {
    var box = clear($("targets")), note = $("field-note");
    var options = [{ word: "X" }].concat((S.projects || []).filter(function (p) { return p.x; }).map(function (p) { return { word: plain(p.x), project: p }; }));
    options.forEach(function (o) {
      var b = el("button", { type: "button", "aria-pressed": String(o.word === on), text: o.word });
      b.addEventListener("click", function () {
        many(box.children && Array.prototype.slice.call(box.children), function (c) { c.setAttribute("aria-pressed", String(c === b)); });
        if ($("x-word")) $("x-word").textContent = o.word;
        if (field) field.word(o.word);
        clear(note);
        if (o.project) note.appendChild(link(caseUrl(o.project), [plain(o.project.title)])); else note.textContent = ui("field_note");
      });
      box.appendChild(b);
    });
    note.textContent = ui("field_note");
  }
  function renderProjects() {
    var list = S.projects || [], groups = [], box = clear($("project-list"));
    list.forEach(function (p) {
      var k = t(p.kind), g = groups.filter(function (x) { return x.kind === k; })[0];
      if (!g) groups.push(g = { kind: k, items: [] });
      g.items.push(p);
    });
    groups.forEach(function (g, n) {
      box.appendChild(el("section", { class: "group", "aria-labelledby": "group-" + n }, [el("h2", { id: "group-" + n, text: g.kind })].concat(g.items.map(function (p) {
        var i = list.indexOf(p), P = "projects." + i + ".", go = el("a", { href: caseUrl(p) }), fig = figure(p.cover, P + "cover.", "work-fig");
        // the picture opens the case study too; the title stays the link for the keyboard and screen readers
        if (fig && !EDITOR) fig.firstChild.appendChild(el("a", { class: "cover-link", href: caseUrl(p), tabindex: "-1", "aria-hidden": "true" }));
        return item(el("article", { class: "work" }, [
          el("div", { class: "work-head" }, [el("h3", null, [bind(go, p.title, P + "title")]), bind(el("p"), p.summary, P + "summary")]),
          fig,
          el("div", { class: "work-foot" }, [numbers(p, P, "ledger"),
            el("p", { class: "work-links" }, [el("a", { href: caseUrl(p), "aria-label": plain(p.title) + ": " + ui("more"), text: ui("more") })].concat(projectLinks(p, P)))])
        ]), "projects", i);
      }))));
    });
  }
  function rows(box, list, name, make) { clear(box); many(list, function (x, i) { box.appendChild(item(make(x, name + "." + i + "."), name, i)); }); }
  function show(id, on) {
    $(id).hidden = !on;
    Array.prototype.forEach.call(document.querySelectorAll('.nav a[href="#' + id + '"]'), function (a) { a.hidden = !on; });
  }
  function renderAbout() {
    var a = S.about || {}, box = clear($("about-text"));
    many(a.paragraphs, function (p, i) { box.appendChild(item(bind(el("p"), p, "about.paragraphs." + i), "about.paragraphs", i)); });
    rows($("facts"), a.facts, "about.facts", function (f, P) {
      return el("li", null, [bind(el("span", { class: "k" }), f.k, P + "k"), bind(f.href ? link(f.href) : el("span"), f.v, P + "v")]);
    });
    show("about", (a.paragraphs || []).length || (a.facts || []).length);
    rows($("skill-list"), S.skills, "skills", function (s, P) {
      return el("li", null, [bind(el("b"), s.group, P + "group"), el("span", { class: "items" }, many(s.items, function (x, j) { return item(bind(el("span"), x, P + "items." + j), P + "items", j); }))]);
    });
    show("skills", (S.skills || []).length);
    rows($("timeline-list"), S.timeline, "timeline", function (x, P) {
      return el("li", null, [bind(el("span", { class: "k" }), x.when || "", P + "when"),
        el("div", null, [x.href ? bind(link(x.href), x.what, P + "what") : bind(el("b"), x.what, P + "what"), t(x.desc) ? bind(el("span", { class: "desc" }), x.desc, P + "desc") : null])]);
    });
    show("timeline", (S.timeline || []).length);
    var p = S.profile || {}, mail = clear($("contact-mail")), at = (p.email || "").indexOf("@");
    if (at > 0) { // a long address may only wrap after "@"
      var m = link("mailto:" + p.email, [p.email.slice(0, at + 1), el("wbr"), p.email.slice(at + 1)]); m.className = "mail"; mail.appendChild(m);
    }
  }

  /* ---------- case study ---------- */
  function points(list, path) { // one fact per line; a fact on its own needs no bullet
    var alone = (list || []).length === 1;
    var lines = many(list, function (x, i) { return item(bind(el(alone ? "p" : "li"), x, path + "." + i), path, i); });
    return alone ? lines[0] : el("ul", { class: "points" }, lines);
  }
  function chapter(title, kids, titlePath) {
    return el("section", { class: "chapter" }, [titlePath ? bind(el("h2"), title, titlePath) : el("h2", { text: title }), el("div", { class: "prose" }, kids)]);
  }
  function renderCase() {
    var list = S.projects || [], slug = body.getAttribute("data-project"), i = -1, main = clear($("case"));
    list.forEach(function (x, k) { if (x.slug === slug) i = k; });
    if (i < 0) { main.appendChild(el("p", null, [el("a", { href: ROOT || "./", text: ui("back") })])); return; }
    var p = list[i], P = "projects." + i + ".", home = ROOT + (FILES ? "index.html" : "");
    describe(plain(p.title) + " | " + (plain((S.profile || {}).name) || "son2240"), plain(p.summary));
    var links = projectLinks(p, P), next = list[(i + 1) % list.length];
    function meta(k, v) { return el("div", null, [el("dt", { text: ui(k) }), v]); }
    main.appendChild(el("header", { class: "case-head" }, [
      el("a", { class: "back", href: home + "#projects", text: ui("back") }),
      bind(el("h1"), p.title, P + "title"), bind(el("p", { class: "lead" }), p.summary, P + "summary"),
      el("dl", { class: "case-meta" }, [t(p.period) ? meta("period", bind(el("dd"), p.period, P + "period")) : null,
        (p.tags || []).length ? meta("tech", el("dd", { class: "items" }, many(p.tags, function (x, j) { return item(bind(el("span"), x, P + "tags." + j), P + "tags", j); }))) : null,
        links.length ? meta("links", el("dd", { class: "items" }, links.map(function (a) { return el("span", null, [a]); }))) : null])]));
    var cover = figure(p.cover, P + "cover.", "", true), n = numbers(p, P, "case-numbers");
    if (cover) main.appendChild(cover);
    if (n) main.appendChild(n);
    if ((p.problem || []).length) main.appendChild(chapter(ui("problem"), [points(p.problem, P + "problem")]));
    many(p.story, function (c, j) {
      var Q = P + "story." + j + ".";
      main.appendChild(item(chapter(c.title, [(c.body || []).length ? points(c.body, Q + "body") : null, figure(c.figure, Q + "figure.")], Q + "title"), P + "story", j));
    });
    if ((p.role || []).length) main.appendChild(chapter(ui("role"), [points(p.role, P + "role")]));
    if (next && next !== p) main.appendChild(el("a", { class: "next", href: caseUrl(next) }, [el("span", { text: ui("next") }), el("b", { text: plain(next.title) })]));
    var mail = (S.profile || {}).email;
    if (mail) main.appendChild(el("p", { class: "case-end" }, [ui("email") + " ", link("mailto:" + mail, [mail])]));
  }

  /* ---------- page chrome ---------- */
  function renderChrome() {
    root.lang = lang; // the site editor reads this to know which language a click-edit changes
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (n) { n.textContent = ui(n.getAttribute("data-i18n")); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (n) { n.setAttribute("aria-label", ui(n.getAttribute("data-i18n-aria"))); });
    var strip = $("notice"); // the line above the header; an empty text in content.js removes it
    if (strip) { bind(strip, S.notice || "", "notice"); strip.hidden = !t(S.notice); }
    var name = t((S.profile || {}).name) ? S.profile.name : "son2240";
    bind($("brand"), name, "profile.name"); bind($("foot-name"), name, "profile.name");
    var other = lang === "ko" ? "en" : "ko", b = $("lang-btn");
    b.textContent = other.toUpperCase(); b.lang = other; b.title = ui("lang_aria"); b.setAttribute("aria-label", other.toUpperCase() + ": " + ui("lang_aria"));
    $("theme-btn").setAttribute("aria-label", ui("theme_aria")); $("theme-btn").title = ui("theme_aria");
    if (PAGE === "home") describe(plain(name) + " | " + ui("title"), plain((S.profile || {}).lead));
    syncTheme();
  }
  function render() {
    renderChrome();
    if (PAGE === "home") { renderHero(); renderProjects(); renderAbout(); } else renderCase();
  }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function saved(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var system = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() { var v = root.getAttribute("data-theme"); return v ? v === "dark" : !!(system && system.matches); }
  function syncTheme() { $("theme-btn").setAttribute("aria-pressed", String(isDark())); if (field) field.recolor(); }
  if (system && system.addEventListener) system.addEventListener("change", syncTheme);

  // the header marks the section under it; a clicked link stays marked while the page scrolls there
  function spy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]')), held = null, timer = 0, waiting = false;
    function mark(id) { links.forEach(function (a) { if (id && a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }
    function update() {
      waiting = false;
      var line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 88) + 24, on = null;
      links.forEach(function (a) { var s = $(a.getAttribute("href").slice(1)); if (s && !s.hidden && s.getBoundingClientRect().top <= line) on = s.id; });
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 4 && window.scrollY > 0) on = links[links.length - 1].getAttribute("href").slice(1);
      mark(on);
    }
    links.forEach(function (a) { a.addEventListener("click", function () { held = a.getAttribute("href").slice(1); mark(held); clearTimeout(timer); timer = setTimeout(function () { held = null; }, 1200); }); });
    window.addEventListener("scroll", function () {
      if (held) { clearTimeout(timer); timer = setTimeout(function () { held = null; }, 250); return; }
      if (!waiting) { waiting = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  var BLOCKS = ".hero, .work, .split, .case-head, .case-numbers, .chapter, .chapter .prose > p, .points > li, .chapter figure";
  function setLang(next) { // the page is built again, so the block the reader was at goes back to the same height
    var at = -1, top = 0;
    Array.prototype.forEach.call(document.querySelectorAll(BLOCKS), function (n, i) {
      var y = n.getBoundingClientRect().top;
      if (y <= 100) { at = i; top = y; }
    });
    lang = next; save("lang", lang);
    if (/[?&]lang=/.test(location.search)) { // otherwise a reload would undo the choice
      try { history.replaceState(null, "", location.pathname + location.search.replace(/([?&]lang=)\w*/, "$1" + lang) + location.hash); } catch (e) {}
    }
    render();
    Array.prototype.forEach.call(document.querySelectorAll(".flow"), fitFlow); // their height counts before the place is restored
    if (field) field.word("X");
    var block = document.querySelectorAll(BLOCKS)[at];
    function hold() { window.scrollBy({ top: block.getBoundingClientRect().top - top, behavior: "instant" }); }
    if (block && window.scrollY > 0) { hold(); requestAnimationFrame(function () { requestAnimationFrame(hold); }); } // again once everything has its layout
  }
  function switchLang() { if (EDITOR) takeEdits(); setLang(lang === "ko" ? "en" : "ko"); }
  // the site editor's preview keeps clicks for itself, so there the button listens one step earlier and lets the editor store an unfinished edit first
  if (EDITOR) $("lang-btn").addEventListener("pointerup", function () { setTimeout(switchLang, 0); });
  else $("lang-btn").addEventListener("click", switchLang);
  $("theme-btn").addEventListener("click", function () { var v = isDark() ? "light" : "dark"; root.setAttribute("data-theme", v); save("theme", v); syncTheme(); });
  window.addEventListener("pageshow", function (e) { // "Back" can restore this page as it was: take over what was chosen since
    if (!e.persisted) return;
    var l = saved("lang"), v = saved("theme");
    if (v && v !== root.getAttribute("data-theme")) { root.setAttribute("data-theme", v); syncTheme(); }
    if ((l === "ko" || l === "en") && l !== lang) setLang(l);
  });
  $("year").textContent = new Date().getFullYear();
  render();
  if (PAGE === "home") {
    var slider = $("noise");
    if (window.DenoiseField) {
      field = window.DenoiseField($("cloud"), function (v) { slider.value = v; });
      slider.addEventListener("input", function () { field.noise(Number(slider.value)); });
      field.start(!EDITOR);
      if (document.fonts && document.fonts.load) { // the web font loads without holding up the page, so draw the word again when it is there
        var css = document.querySelector('link[href*="pretendard"]'), redraw = function () { document.fonts.load('800 40px "Pretendard Variable"', "X").then(field.refont); };
        redraw();
        if (css) css.addEventListener("load", redraw);
      }
    }
    spy();
  }
})();
