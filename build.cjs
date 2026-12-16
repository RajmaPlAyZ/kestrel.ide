const fs = require("node:fs");
const docs = require("./data/docs.json"),
  releases = require("./data/releases.json");
const repo = "https://github.com/RajmaPlAyZ/Kestrel";
const latest = releases.find(
  (r) => !r.preview && r.files.some((a) => a.name.endsWith("-setup.exe")),
);
const installer = latest.files.find((f) => f.name.endsWith("-setup.exe"));
fs.mkdirSync("dist", { recursive: true });
fs.cpSync("assets", "dist/assets", { recursive: true });
for (const [pkg, font] of [
  ["@fontsource-variable/dm-sans", "dm-sans-latin-wght-normal"],
  ["@fontsource/instrument-serif", "instrument-serif-latin-400-italic"],
  ["lucide-static", ""],
]) {
  const root = "node_modules/" + pkg;
  if (font)
    fs.copyFileSync(`${root}/files/${font}.woff2`, `dist/assets/${font}.woff2`);
  fs.copyFileSync(
    root + "/LICENSE",
    `dist/assets/${pkg.split("/").pop()}-license.txt`,
  );
}
for (const file of ["style.css", "extra.css"])
  fs.copyFileSync(file, "dist/" + file);
const icon = (name) =>
  fs
    .readFileSync(`node_modules/lucide-static/icons/${name}.svg`, "utf8")
    .replace("<svg", '<svg aria-hidden="true"');
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const brand = `<a class="brand" href="index.html"><img src="assets/kestrel-wordmark.png" alt="Kestrel"></a>`;
const download = `<a class="btn" href="${esc(installer.url)}">${icon("download")} Download for Windows</a>`;
function page(file, title, content) {
  fs.writeFileSync(
    `dist/${file}.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Kestrel</title><meta name="description" content="Run terminal agents, edit code and review local changes in Kestrel for Windows x64."><link rel="icon" href="assets/kestrel.png"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="extra.css"><script defer src="site.js"></script></head><body class="${file}">
<header>${brand}<nav id="nav">${[
      ["index", "Overview"],
      ["docs", "Docs"],
      ["releases", "Releases"],
    ]
      .map(
        ([key, name]) =>
          `<a href="${key}.html" ${file === key ? 'aria-current="page"' : ""}>${name}</a>`,
      )
      .join(
        "",
      )}</nav><a class="git" href="${repo}">GitHub ${icon("arrow-up-right")}</a><button id="menu" aria-label="Navigation" aria-expanded="false" aria-controls="nav">${icon("menu")}</button></header>
<main>${content}</main><footer>${brand}<a href="docs.html">Documentation</a><a href="releases.html">Releases</a><a href="${repo}/issues">Report an issue ${icon("arrow-up-right")}</a></footer></body></html>`,
  );
}
page("index", "Native Windows IDE", "<div id=app></div>");
page("docs", "Documentation", "<div id=app></div>");
page(
  "releases",
  "Releases",
  `<article class="archive"><h1>Releases</h1><p>Windows x64 · <a href="docs.html#verify-a-download">How to verify your download</a></p>${releases.map((r) => `<section><h2>${esc(r.tag)} ${r === latest ? "<small>Latest</small>" : ""}<time>${esc(r.date)}</time></h2><p>${esc(r.notes.split("\n")[0] || "Early preview of Kestrel for Windows.").replaceAll("**", "")}</p>${r === latest ? "<p>Unsigned build. Windows may show an unknown publisher warning.</p>" : ""}${r.files.map((a) => `<a class="file" href="${esc(a.url)}">${icon("download")}<span>${esc(a.name)}</span><small>${a.size < 1000 ? a.size + " B" : a.size > 1e6 ? (a.size / 1e6).toFixed(1) + " MB" : Math.ceil(a.size / 1000) + " KB"}</small></a>`).join("")}<a class="notes" href="${repo}/releases/tag/${encodeURIComponent(r.tag)}">Full release notes ${icon("arrow-up-right")}</a></section>`).join("")}</article>`,
);
