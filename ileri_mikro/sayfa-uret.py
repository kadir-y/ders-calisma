#!/usr/bin/env python3
"""İleri Mikro satır satır sayfalarını code.html'den üretir.

code.html ana kopyadır: motor, sözlük ve vize/kod görevleri orada düzenlenir.
Final görevleri ve sözlük eki finaller-veri.js'te; betik bunu code.html'deki
// FINALLER-BAS … // FINALLER-SON arasına koyar. Sonra:
  1. node ile her görevin her satırını kendi kodu ve alternatifleriyle state() üzerinden
     dener ("g" dönmeli), satır sayılarını alır;
  2. TASKS'taki her sayfayı code.html'in kopyası olarak yazar (<title>, <h1>, PAGE farklı);
  3. index.html'deki <!-- GRUPLAR --> … <!-- /GRUPLAR --> arasını görev gruplarından yeniden kurar.
Çalıştır: python3 ileri_mikro/sayfa-uret.py
"""
import html, json, re, subprocess, sys
from pathlib import Path

D = Path(__file__).resolve().parent
master = D / "code.html"
s = master.read_text(encoding="utf-8")

veri = (D / "finaller-veri.js").read_text(encoding="utf-8").rstrip() + "\n"
s, n = re.subn(r"// FINALLER-BAS\n.*?// FINALLER-SON\n",
               lambda m: "// FINALLER-BAS\n" + veri + "// FINALLER-SON\n", s, flags=re.S)
assert n == 1, "code.html'de FINALLER-BAS/SON işareti yok"
master.write_text(s, encoding="utf-8")

# --- node ile doğrulama ve özet ---
script = s[s.index("<script>") + 8 : s.index('const card = document.getElementById("task");')]
check = r"""
const out = [], bad = [];
for (const t of TASKS) {
  const rows = rowsOf(t);
  rows.forEach((r, i) => { if (!r.fixed) r.targets.forEach(x => { if (state(r, x) !== "g") bad.push(t.id + ":" + (i + 1)); }); });
  out.push({ id: t.id, page: t.page, group: t.group, title: t.title, src: t.src, tags: t.tags || [], total: rows.filter(r => !r.fixed).length });
}
const ids = TASKS.map(t => t.id), pages = TASKS.map(t => t.page);
if (new Set(ids).size !== ids.length || new Set(pages).size !== pages.length) bad.push("tekrarlanan id/page");
console.log(JSON.stringify({ out, bad }));
"""
r = subprocess.run(["node", "-"], input="var localStorage; var document;\n" + script + check,
                   capture_output=True, text=True)
if r.returncode:
    sys.exit(r.stderr)
res = json.loads(r.stdout)
if res["bad"]:
    sys.exit("state() 'g' dönmeyen satırlar: " + ", ".join(res["bad"]))
tasks = res["out"]

# --- sayfalar ---
for t in tasks:
    p = s
    title = html.escape(t["title"], quote=False)
    p = re.sub(r"<title>.*?</title>", lambda m: f"<title>{title}</title>", p, count=1)
    p = re.sub(r"<h1>.*?</h1>", lambda m: f"<h1>{title}</h1>", p, count=1)
    p = re.sub(r'const PAGE = ".*?";', f'const PAGE = "{t["id"]}";', p, count=1)
    (D / t["page"]).write_text(p, encoding="utf-8")

# --- dizin ---
groups = {}
for t in tasks:
    groups.setdefault(t["group"], []).append(t)
e = lambda x: html.escape(x, quote=True)
parts = []
for g, ts in groups.items():
    rows = []
    for k, t in enumerate(ts, 1):
        tags = "".join(f'<i class="tag">{e(x)}</i>' for x in t["tags"])
        rows.append(
            f'      <li data-tags="{e(" ".join(t["tags"]))}"><a class="row" href="{e(t["page"])}"><span class="no">{k}</span>'
            f'<span class="ti"><b>{e(t["title"])}</b><span>{e(t["src"])}{tags}</span></span>'
            f'<span class="cnt" data-id="{e(t["id"])}" data-total="{t["total"]}">{t["total"]} satır</span></a></li>')
    parts.append(f'  <section class="grp">\n    <h2>{e(g)}</h2>\n    <ul>\n' + "\n".join(rows) + "\n    </ul>\n  </section>")
ix = D / "index.html"
i = ix.read_text(encoding="utf-8")
i, n = re.subn(r"<!-- GRUPLAR -->\n.*?<!-- /GRUPLAR -->",
               lambda m: "<!-- GRUPLAR -->\n" + "\n".join(parts) + "\n  <!-- /GRUPLAR -->", i, flags=re.S)
assert n == 1, "index.html'de GRUPLAR işareti yok"
ix.write_text(i, encoding="utf-8")

print(f"{len(tasks)} sayfa yazıldı, {len(groups)} grup:")
for g, ts in groups.items():
    print(f"  {g}: {len(ts)} sayfa, {sum(t['total'] for t in ts)} satır")
