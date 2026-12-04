#!/usr/bin/env python3
"""Ağ Programlama satır satır yazma sayfalarını üretir.
Motor: ileri_mikro/code.html (aynı satır motoru). Veri: kodlar/satir-veri.js. Kaynaklar: kodlar/*.c, ../TCP&UDP Soket Uygulaması/*.java
Kullanım: python3 ag-programlama/kodlar/build-satir.py   (repo kökünden ya da herhangi bir yerden)"""
import json, pathlib, re, subprocess

HERE = pathlib.Path(__file__).resolve().parent
AG = HERE.parent
ROOT = AG.parent
JAVA = AG / "TCP&UDP Soket Uygulaması"

SOURCES = {f: HERE / f for f in ["arpgonder.c", "icmpgonder.c", "ping_server.c", "ping_client.c", "tcp_server.c", "tcp_client.c"]}
SOURCES.update({f: JAVA / f for f in ["TCPSunucu.java", "TCPIstemci.java", "UDPSunucu.java", "UDPIstemci.java"]})
RAW = {k: p.read_text().replace("\r", "") for k, p in SOURCES.items()}

engine = (ROOT / "ileri_mikro/code.html").read_text()
data = (HERE / "satir-veri.js").read_text().strip()

def rep(s, old, new, count=1):
    n = s.count(old)
    assert n == count, (old[:60], n)
    return s.replace(old, new)

e = engine
# renk: ileri mikro kırmızısı yerine ağ programlama mavisi (üç blok)
e = rep(e, "--accent: #b8202f; --accent-soft: #fbe6e8;", "--accent: #1d5fc4; --accent-soft: #e2edfa;")
e = rep(e, "--accent: #ff7a86; --accent-soft: #3a1c21;", "--accent: #6aa5ff; --accent-soft: #17283d;", 2)
e = rep(e, '<a class="back" href="index.html">← İleri Mikroişlemciler</a>', '<a class="back" href="index.html">← Ağ Programlama</a>')
e = rep(e, "İleri Mikroişlemciler · Satır satır yazma", "BSM 451 Ağ Programlama · Satır satır yazma")
e = rep(e, 'const KEY = "mikro-satir-v1";', 'const KEY = "ag-satir-v1";')
# motor değişiklikleri
e = rep(e, 'RAW[t.raw].replace(/\\r/g, "")', 'RAW[t.raw].replace(/\\r/g, "").replace(/^\\s*\\n/, "")')
e = rep(e, '''    const k = raw.indexOf("//");
    const code = (k < 0 ? raw : raw.slice(0, k)).replace(/\\s+$/, "");
    const cmt = k < 0 ? "" : raw.slice(k);''', '''    let inl = "";   // satır içi /* … */ yorumları yazılmaz, ipucu olur
    raw = raw.replace(/\\s*\\/\\*.*?\\*\\//g, m => { inl += " " + m.trim(); return ""; });
    const k = raw.indexOf("//");
    const code = (k < 0 ? raw : raw.slice(0, k)).replace(/\\s+$/, "");
    const cmt = ((k < 0 ? "" : raw.slice(k)) + inl).trim();''')
e = rep(e, "/^\\s*#include/.test(code);", "/^\\s*#include/.test(code) || /^\\s*import\\s/.test(code);")
e = rep(e, "note = note || (key && ((t.notes && t.notes[key]) || COMMON[key])) || undefined;",
        "note = note || (key && ((t.notes && Object.hasOwn(t.notes, key) && t.notes[key]) || (Object.hasOwn(COMMON, key) && COMMON[key]))) || undefined;")
e = rep(e, "  if (row.note) out.push(`<p>${row.note}</p>`);", """  if (row.note) out.push(`<p>${row.note}</p>`);
  const pm = t.fields && row.code.match(/packet\\[(\\d+)\\]\\s*=[^=]/);
  if (pm) {
    const b = +pm[1], f = t.fields.find(f => b >= f[0] && b < f[0] + f[1]);
    if (f) out.push(`<p><b>Bayt ${b}</b> · ${f[2]} (bayt ${f[0]}${f[1] > 1 ? "–" + (f[0] + f[1] - 1) : ""}): ${f[3]}</p>`);
  }""")
e = rep(e, "const d = (t.vars && t.vars[id]) || GL[id];",
        "const d = (t.vars && Object.hasOwn(t.vars, id) && t.vars[id]) || (Object.hasOwn(GL, id) && GL[id]);")
# veri bölümü
start = e.index("<script>\nconst G2024") + len("<script>\n")
end = e.index('const PAGE = "c1";')
block = data + "\n\nconst RAW = " + json.dumps(RAW, ensure_ascii=False).replace("</", "<\\/") + ";\n\n"
e = e[:start] + block + e[end:]

# görevleri node ile oku: sayfa listesi ve dizin için satır sayıları
script = e[e.index("<script>") + 8:e.index("const card = document")]
js = script.replace('const PAGE = "c1";', 'const PAGE = "";') + """
console.log(JSON.stringify(TASKS.map(t => ({id: t.id, page: t.page, title: t.title, group: t.group, src: t.src,
  total: rowsOf(t).filter(r => !r.fixed).length}))));"""
js = "const localStorage = {getItem(){return null}, setItem(){}};\n" + js
out = subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout
tasks = json.loads(out)

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

for t in tasks:
    h = e.replace('const PAGE = "c1";', f'const PAGE = "{t["id"]}";')
    h = re.sub(r"<title>.*?</title>", f"<title>{esc(t['title'])}</title>", h, count=1)
    h = re.sub(r"<h1>.*?</h1>", f"<h1>{esc(t['title'])}</h1>", h, count=1)
    (AG / t["page"]).write_text(h)
    print(f'{t["page"]:28} {t["total"]:4} satır')
(HERE / "satir-ozet.json").write_text(json.dumps(tasks, ensure_ascii=False, indent=1))
