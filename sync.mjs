import { writeFileSync } from "node:fs";
const rows = [];
for (let p = 1; ; p++) {
  const response = await fetch(
    "https://api.github.com/repos/RajmaPlAyZ/Kestrel/releases?per_page=100&page=" +
      p,
  );
  if (!response.ok) throw Error(response.statusText);
  const list = await response.json();
  for (const r of list)
    rows.push({
      tag: r.tag_name,
      date: r.published_at.slice(0, 10),
      preview: r.prerelease || r.tag_name === "Preview",
      notes: r.body || "",
      files: r.assets.map((a) => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        hash: a.digest,
      })),
    });
  if (list.length < 100) break;
}
if (
  !rows.some(
    (r) => !r.preview && r.files.some((a) => a.name.endsWith("-setup.exe")),
  )
)
  throw Error("No Windows installer found");
writeFileSync("data/releases.json", JSON.stringify(rows, null, 2) + "\n");
