// Static export for GitHub Pages: temporarily sets aside server-only files, builds to /out, restores them.
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, writeFileSync, rmSync } from "node:fs";

const serverOnly = ["src/app/api", "src/middleware.ts", "src/app/[locale]/[...rest]"];
const stash = ".static-stash";
rmSync(stash, { recursive: true, force: true });
mkdirSync(stash, { recursive: true });
const moved = [];
for (const p of serverOnly) {
  if (existsSync(p)) {
    const dest = `${stash}/${moved.length}`;
    renameSync(p, dest);
    moved.push([dest, p]);
  }
}
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC: "1" } });
} finally {
  for (const [dest, p] of moved) renameSync(dest, p);
  rmSync(stash, { recursive: true, force: true });
}

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
// GitHub Pages: keep folders starting with "_" (/_next) and send the root to Arabic.
writeFileSync("out/.nojekyll", "");
const redirect = (title) => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title>
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${base}/ar/">
<link rel="canonical" href="${base}/ar/"><style>body{background:#050505;color:#fff;font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0}a{color:#e30613}</style></head>
<body><p><a href="${base}/ar/">TAFRA — طفرة</a></p><script>var l=(document.cookie.match(/NEXT_LOCALE=(ar|en)/)||[])[1]||"ar";location.replace("${base}/"+l+"/");</script></body></html>`;
writeFileSync("out/index.html", redirect("TAFRA — طفرة"));
writeFileSync("out/404.html", redirect("404 — TAFRA"));
console.log("✓ Static site ready in /out (entry: out/index.html)");
