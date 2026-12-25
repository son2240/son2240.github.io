// Checks the site without a browser: node tools/check.mjs
// content.js parses as strict JSON, every text has Korean and English, every file and page it names exists,
// and the <head> of each project page says what content.js says (link previews and search robots read only the head).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const source = readFileSync(join(root, "content.js"), "utf8");
const start = source.search(/^window\.SITE\s*=/m);
const site = JSON.parse(source.slice(source.indexOf("=", start) + 1).trim().replace(/;$/, ""));

(function walk(value, path) {
  if (!value || typeof value !== "object") return;
  if ("ko" in value || "en" in value) {
    if (Boolean(value.ko) !== Boolean(value.en)) problems.push(`${path}: only one language is filled in`);
    return;
  }
  if (value.type === "image") { // src is one path, or { ko, en } for a screenshot per language
    for (const src of typeof value.src === "string" ? [value.src] : Object.values(value.src || {})) {
      if (!/^(https?:|data:)/.test(src) && !existsSync(join(root, src))) problems.push(`${path}.src: ${src} does not exist`);
    }
    if (!value.alt || !value.alt.ko) problems.push(`${path}.alt: describe the picture`);
  }
  for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
})(site, "");

const FIGURES = ["image", "flow", "interval", "dumbbell", "hud"];
const korean = (v) => String((v && v.ko) || "").replace(/<[^>]+>/g, "").replace(/\u00a0/g, " ");
site.projects.forEach((p, i) => {
  for (const key of ["slug", "kind", "title", "summary"]) if (!(typeof p[key] === "string" ? p[key] : korean(p[key]))) problems.push(`projects.${i}.${key} is missing`);
  for (const [name, list] of [["problem", p.problem], ["role", p.role], ...(p.story || []).map((c, j) => [`story.${j}.body`, c.body])]) if (list && !Array.isArray(list)) problems.push(`projects.${i}.${name}: write a list, one fact per line`);
  for (const f of [p.cover, ...(p.story || []).map((c) => c.figure)]) if (f && !FIGURES.includes(f.type)) problems.push(`projects.${i}: unknown figure type "${f.type}" (use ${FIGURES.join(", ")})`);
});
const cv = site.profile.cv;
if (cv && !/^https?:/.test(cv) && !existsSync(join(root, cv))) problems.push(`profile.cv: ${cv} does not exist`);

const slugs = site.projects.map((p) => p.slug);
if (new Set(slugs).size !== slugs.length) problems.push("projects: two projects share a slug");
const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
for (const slug of slugs) {
  const page = join(root, "projects", slug, "index.html");
  if (!existsSync(page)) { problems.push(`projects/${slug}/index.html is missing`); continue; }
  const html = readFileSync(page, "utf8"), project = site.projects.find((p) => p.slug === slug);
  const read = (re) => ((html.match(re) || [])[1] || "").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const data = JSON.parse((html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s) || [])[1] || "{}");
  const address = `https://son2240.github.io/projects/${slug}/`, title = `${korean(project.title)} | son2240`, summary = korean(project.summary);
  for (const [what, found, wanted] of [
    ["<title>", read(/<title>(.*?)<\/title>/), title], ["og:title", read(/property="og:title" content="(.*?)"/), title],
    ["description", read(/name="description" content="(.*?)"/), summary], ["og:description", read(/property="og:description" content="(.*?)"/), summary],
    ["canonical", read(/rel="canonical" href="(.*?)"/), address], ["og:url", read(/property="og:url" content="(.*?)"/), address],
    ["JSON-LD url", data.url, address], ["JSON-LD description", data.description, project.summary.en || project.summary]
  ]) if (found !== wanted) problems.push(`projects/${slug}/index.html: ${what} should be "${wanted}"`);
  if (!html.includes(`data-project="${slug}"`)) problems.push(`projects/${slug}/index.html shows another project`);
  if (!sitemap.includes(`/projects/${slug}/`)) problems.push(`sitemap.xml: /projects/${slug}/ is missing`);
}
for (const dir of readdirSync(join(root, "projects"))) if (!slugs.includes(dir)) problems.push(`projects/${dir}/ has no project in content.js`);

const pages = ["index.html", "404.html", ...slugs.map((s) => `projects/${s}/index.html`)].filter((p) => existsSync(join(root, p)));
for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  for (const [, link] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|data:|mailto:)/.test(link)) continue;
    let target = link.startsWith("/") ? join(root, link) : resolve(root, dirname(page), link);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, "index.html");
    if (!existsSync(target)) problems.push(`${page}: ${link} does not exist`);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
}

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`ok: ${slugs.length} projects, ${pages.length} pages`);
