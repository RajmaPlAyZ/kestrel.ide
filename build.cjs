const fs = require("node:fs");
for (const line of fs.existsSync(".env") ? fs.readFileSync(".env", "utf8").split(/\r?\n/) : []) {
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
}
const docs = require("./data/docs.json"),
  releases = require("./data/releases.json");
const repo = "https://github.com/RajmaPlAyZ/Kestrel";
// Get a free access key at https://web3forms.com (enter work.aryankaul@gmail.com). Submissions are emailed there.
const web3formsKey = process.env.WEB3FORMS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY";
const latest = releases.find(
  (r) => !r.preview && r.files.some((a) => a.name.endsWith("-setup.exe")),
);
const installer = latest?.files.find((f) => f.name.endsWith("-setup.exe"));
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
const href = (file, base = "") =>
  file === "index" ? base || "./" : base + file + "/";
const brand = (base = "") =>
  `<a class="brand" href="${href("index", base)}"><img src="${base}assets/kestrel-wordmark.png" alt="Kestrel"></a>`;
function shell(file, title, content, base = "") {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><script>globalThis.__BASE__=${JSON.stringify(base)}</script><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} - Kestrel</title><meta name="description" content="Run terminal agents, edit code and review local changes in Kestrel for Windows x64."><link rel="icon" href="${base}assets/kestrel.png"><link rel="stylesheet" href="${base}style.css"><link rel="stylesheet" href="${base}extra.css"><script defer src="${base}site.js"></script></head><body class="${file}">
<header>${brand(base)}<nav id="nav">${[
    ["index", "Overview"],
    ["docs", "Docs"],
    ["releases", "Releases"],
    ["contribute", "Contribute"],
  ]
    .map(
      ([key, name]) =>
        `<a href="${href(key, base)}" ${file === key ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join(
      "",
    )}</nav><a class="git" href="${repo}">GitHub ${icon("arrow-up-right")}</a><button id="menu" aria-label="Navigation" aria-expanded="false" aria-controls="nav">${icon("menu")}</button></header>
<main>${typeof content === "function" ? content(base) : content}</main><footer>${brand(base)}<a href="${href("docs", base)}">Documentation</a><a href="${href("releases", base)}">Releases</a><a href="${href("contribute", base)}">Contribute</a><a href="${repo}/issues">Report an issue ${icon("arrow-up-right")}</a></footer></body></html>`;
}
function page(file, title, content) {
  fs.writeFileSync(`dist/${file}.html`, shell(file, title, content));
  if (file !== "index") {
    fs.mkdirSync(`dist/${file}`, { recursive: true });
    fs.writeFileSync(`dist/${file}/index.html`, shell(file, title, content, "../"));
  }
}
page("index", "Native Windows IDE", "<div id=app></div>");
page("docs", "Documentation", "<div id=app></div>");
page(
  "releases",
  "Releases",
  (base) => `<article class="archive"><h1>Releases</h1><p>Windows x64 - <a href="${href("docs", base)}#verify-a-download">How to verify your download</a></p>${releases.map((r) => `<section><h2>${esc(r.tag)} ${r === latest ? "<small>Latest</small>" : ""}<time>${esc(r.date)}</time></h2><p>${esc(r.notes.split("\n")[0] || "Early preview of Kestrel for Windows.").replaceAll("**", "")}</p>${r === latest ? "<p>Unsigned build. Windows may show an unknown publisher warning.</p>" : ""}${r.files.map((a) => `<a class="file" href="${esc(a.url)}">${icon("download")}<span>${esc(a.name)}</span><small>${a.size < 1000 ? a.size + " B" : a.size > 1e6 ? (a.size / 1e6).toFixed(1) + " MB" : Math.ceil(a.size / 1000) + " KB"}</small></a>`).join("")}<a class="notes" href="${repo}/releases/tag/${encodeURIComponent(r.tag)}">Full release notes ${icon("arrow-up-right")}</a></section>`).join("")}</article>`,
);
page(
  "contribute",
  "Contribute",
  web3formsKey === "YOUR_WEB3FORMS_ACCESS_KEY"
    ? `<article class="archive join"><h1>Build Kestrel with us.</h1>
       <p class="lead">Tell us which part of Kestrel you’d like to improve. Include a link to your work or a short description of the issue.</p>
       <a class="btn" href="mailto:work.aryankaul@gmail.com?subject=Kestrel%20contribution">Email the team ${icon("arrow-up-right")}</a></article>`
    : `<article class="archive join">
  <h1>Build Kestrel with us.</h1>
  <p class="lead">Tell us how you want to help. We read every submission and follow up by email.</p>
  <form class="join-form" id="join-form" action="https://api.web3forms.com/submit" method="POST">
    <input type="hidden" name="access_key" value="${esc(web3formsKey)}">
    <input type="hidden" name="subject" value="New Kestrel contributor submission">
    <input type="hidden" name="from_name" value="Kestrel Website">
    <input type="checkbox" name="botcheck" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="field"><span class="field-name">Name</span><input type="text" name="name" autocomplete="name" required placeholder="Your name"></label>
    <label class="field"><span class="field-name">Email</span><input type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>
    <label class="field"><span class="field-name">GitHub or portfolio</span><input type="url" name="profile" autocomplete="url" placeholder="https://github.com/you"></label>
    <label class="field"><span class="field-name">How you want to help</span>
      <select name="interest" required>
        <option value="" disabled selected>Select one</option>
        <option value="Code">Code</option>
        <option value="Design">Design</option>
        <option value="Documentation">Documentation</option>
        <option value="Testing">Testing</option>
        <option value="Other">Other</option>
      </select>
    </label>
    <label class="field field-full"><span class="field-name">A short note</span><textarea name="message" rows="5" required placeholder="What you'd like to work on, and any relevant experience."></textarea></label>
    <div class="form-actions">
      <button class="btn" type="submit">Send interest ${icon("arrow-up-right")}</button>
      <p class="form-note" id="form-note" role="status" aria-live="polite">Sends directly to the Kestrel team. No page change.</p>
    </div>
  </form>
</article>
<script>
(() => {
  const form = document.getElementById('join-form');
  const note = document.getElementById('form-note');
  if (!form || !note) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    note.textContent = 'Sending your submission...';
    note.className = 'form-note';
    try {
      const key = form.querySelector('[name="access_key"]')?.value?.trim();
      if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') throw new Error('Missing Web3Forms key. Set WEB3FORMS_KEY before building.');
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'Could not send. Check the Web3Forms key.');
      form.reset();
      note.textContent = 'Thanks. Your interest was sent to the team.';
      note.className = 'form-note ok';
      btn.textContent = 'Sent';
      setTimeout(() => { btn.disabled = false; btn.innerHTML = label; }, 2500);
    } catch (err) {
      note.textContent = err.message || 'Could not send right now. Please try again.';
      note.className = 'form-note err';
      btn.disabled = false;
      btn.innerHTML = label;
    }
  });
})();
</script>`,
);
