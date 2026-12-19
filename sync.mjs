import { readFileSync, writeFileSync } from "node:fs";

const file = "data/releases.json";
const hasInstaller = (rows) =>
  rows.some(
    (r) => !r.preview && r.files.some((a) => a.name.endsWith("-setup.exe")),
  );

try {
  const rows = [];
  for (let p = 1; ; p++) {
    const headers = { "User-Agent": "kestrel-web-sync" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetch(
      "https://api.github.com/repos/RajmaPlAyZ/Kestrel/releases?per_page=100&page=" +
        p,
      { headers },
    );
    if (!response.ok) throw Error(response.statusText);
    const list = await response.json();
    for (const r of list)
      rows.push({
        tag: r.tag_name,
        date: (r.published_at || r.created_at || "").slice(0, 10),
        preview: r.prerelease || r.tag_name === "Preview",
        notes: r.body || "",
        files: (r.assets || []).map((a) => ({
          name: a.name,
          size: a.size,
          url: a.browser_download_url,
          hash: a.digest,
        })),
      });
    if (list.length < 100) break;
  }
  if (!hasInstaller(rows)) throw Error("No Windows installer found");
  writeFileSync(file, JSON.stringify(rows, null, 2) + "\n");
  console.log(`synced ${rows.length} releases`);
} catch (error) {
  try {
    const existing = JSON.parse(readFileSync(file, "utf8"));
    if (hasInstaller(existing)) {
      console.warn(`sync failed, using existing ${file}: ${error.message}`);
      process.exit(0);
    }
  } catch {}
  throw error;
}
