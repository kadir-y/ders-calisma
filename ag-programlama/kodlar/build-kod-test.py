#!/usr/bin/env python3
"""Kod testi sayfasını (kod-test.html) üretir.
Motor: webservis-test.html. Sorular: kodlar/kod-sorular.js. Kod parçaları: Vize Sonrası Kodlar/ (satır numarasıyla alınır).
Kullanım: python3 ag-programlama/kodlar/build-kod-test.py"""
import json, pathlib, re, subprocess

HERE = pathlib.Path(__file__).resolve().parent
AG = HERE.parent
SRC = AG / "Vize Sonrası Kodlar"
UYG = SRC / "Uygulama Katmanı Kodlar"
FILES = {
    "fs": (UYG / "1-ftp_server.java", "utf-8-sig"), "fc": (UYG / "1-ftp_client.java", "utf-8-sig"),
    "sm": (UYG / "2-smtp_client.java", "utf-8-sig"), "sn": (UYG / "3-snmp_client.java", "utf-8-sig"),
    "ht": (UYG / "4-http_client.java", "utf-8-sig"), "re": (SRC / "RestApi_Ornegi.cs", "utf-8-sig"),
    "sd": (SRC / "SDN_ornek.py", "cp1254"),
}
SRCS = {k: {"n": p.name, "l": [s.rstrip().expandtabs(4) for s in p.read_text(encoding=enc).split("\n")]}
        for k, (p, enc) in FILES.items()}
data = (HERE / "kod-sorular.js").read_text().strip()

SECS = [  # kod, filtre adı, başlık, renk
    ("FTP", "Dosya (FTP)", "Dosya aktarımı: FTP sunucu ve istemci (Java)", "--s1"),
    ("SMTP", "SMTP", "SMTP istemcisi (Java)", "--s2"),
    ("SNMP", "SNMP", "SNMP yöneticisi (Java, snmp4j)", "--s3"),
    ("HTTP", "HTTP", "HTTP istemcisi (Java)", "--s4"),
    ("REST", "REST API", "REST API istemcisi (C#)", "--s5"),
    ("SDN", "SDN", "SDN topolojisi (Python, Mininet)", "--s6"),
    ("KARMA", "Karışık", "Karışık: hangi kod, hangi protokol?", "--s7"),
]

# sorular kaynak dosyalarla tutarlı mı?
check = "const S=" + json.dumps(SRCS) + ";\n" + data + "\nconst SECS=" + json.dumps([s[0] for s in SECS]) + r""";
const err=[]; Q.forEach((q,i)=>{ const e=m=>err.push(`${i+1} (${q.sec}): ${m}`);
  if(!SECS.includes(q.sec)||!S[q.f]) e("bölüm/dosya");
  if(q.o.length!==5||new Set(q.o).size!==5) e("şıklar");
  if(!q.q||!q.exp) e("eksik alan");
  const rs=[...q.c,...(q.ac||[])].map(r=>typeof r[0]==="string"?r:[q.f,...r]);
  if(!rs.length) e("kod yok");
  rs.forEach(([f,a,b])=>{ if(!(a>=1&&b>=a&&b<=S[f].l.length)) e(`aralık ${f} ${a}-${b}`); });
  const vis=n=>rs.some(([f,a,b])=>f===q.f&&n>=a&&n<=b);
  [...(q.h||[]),...(q.ah||[])].forEach(n=>{ if(!vis(n)||!S[q.f].l[n-1].trim()) e("işaretli satır "+n); });
  if(q.b){ const [n,t]=q.b; if(!vis(n)||S[q.f].l[n-1].split(t).length!==2) e("boşluk "+t); }
  for(const t of [q.q,q.exp]) if((t.match(/`/g)||[]).length%2) e("tek ters tırnak");
}); console.log(JSON.stringify({err,n:Q.length,by:SECS.map(s=>[s,Q.filter(q=>q.sec===s).length])}));"""
res = json.loads(subprocess.run(["node", "-"], input=check, capture_output=True, text=True, check=True).stdout)
assert not res["err"], "\n".join(res["err"])

e = (AG / "webservis-test.html").read_text()

def rep(old, new):
    global e
    assert e.count(old) == 1, (old[:70], e.count(old))
    e = e.replace(old, new)

def cut(a, b, new):
    global e
    i = e.index(a); j = e.index(b, i)
    e = e[:i] + new + e[j:]

TITLE = "Kod Testi: Uygulama Katmanı, REST ve SDN"
rep("<title>Web Servis, API ve Mikroservis Testi</title>", f"<title>{TITLE}</title>")
rep(".empty { text-align: center;", """.code {
  margin: 0 0 14px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); overflow: hidden;
}
.code .fn { font: 600 12px/1 var(--font-mono); color: var(--muted); padding: 8px 12px; border-bottom: 1px solid var(--line); }
.code pre { margin: 0; padding: 8px 0; overflow-x: auto; font: 13px/1.6 var(--font-mono); tab-size: 4; }
.code .in { display: inline-block; min-width: 100%; }
.code .ln { display: block; padding-right: 14px; white-space: pre; }
.code .ln i { display: inline-block; width: 3.4em; padding-right: 1em; text-align: right; font-style: normal; color: var(--muted); user-select: none; }
.code .ln.hl { background: var(--accent-soft); box-shadow: inset 3px 0 0 var(--accent); }
.code .gap { color: var(--muted); }
.code .blank { display: inline-block; width: 7em; height: 1.25em; vertical-align: text-bottom; border: 1.5px dashed var(--accent); border-radius: 4px; background: var(--surface); }
.code mark { background: var(--mark); color: var(--mark-ink); border-radius: 2px; padding: 0 2px; }
.opt.mono > span:last-child { font: 14px/1.55 var(--font-mono); white-space: pre-wrap; overflow-wrap: anywhere; }
.opt > span:last-child { min-width: 0; overflow-wrap: anywhere; }
.fb .code { margin: 0; }
.empty { text-align: center;""")
cut('<header class="wrap intro">', '<div class="bar">', f"""<header class="wrap intro">
  <div class="eyebrow">BSM 451 Ağ Programlama · Kodlar</div>
  <h1>{TITLE}</h1>
  <p>Hocanın verdiği 7 koddan şıklı sorular: FTP sunucu ve istemci, SMTP, SNMP, HTTP, REST API (C#) ve SDN (Mininet). Kod parçaları dosyalardan satır numarasıyla birebir alındı. Bir şıkkı seçince doğru cevap ve kısa açıklaması açılır.</p>
  <div class="legend">
    <span><b style="color:var(--accent)">Mavi satır</b> = sorudaki işaretli satır</span>
    <span><mark>sarı vurgu</mark> = boşluğa gelen kod</span>
  </div>
</header>

""")
cut('      <button class="chip" data-sec="WS"', '      <span class="sep"></span>\n      <button class="chip" id="f-wrong"',
    "".join(f'      <button class="chip" data-sec="{k}" aria-pressed="false">{n}</button>\n' for k, n, _, _ in SECS))
srcs_js = json.dumps(SRCS, ensure_ascii=False).replace("</", "<\\/")
cut("// o[0] her zaman doğru cevaptır;", "const LETTERS", f"const SRC = {srcs_js};\n\n{data}\n\n"
    + "const SEC_COLOR = " + json.dumps({k: f"var({c})" for k, _, _, c in SECS}) + ";\n"
    + "const SEC_NAME = " + json.dumps({k: t for k, _, t, _ in SECS}, ensure_ascii=False) + ";\n")
rep('const KEY = "k8-test-v1";', 'const KEY = "kod-test-v1";')
rep("function render(){", r"""function fmt(s){ return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"); }

// Kod parçası: aralıklar dosyaya göre gruplanır, arası atlanan satırlar ⋮ ile gösterilir
function codeHtml(q, ranges, open){
  const groups = [];
  ranges.forEach(r => {
    const [f, a, b] = typeof r[0] === "string" ? r : [q.f, ...r];
    const g = groups[groups.length - 1];
    if (g && g.f === f) g.r.push([a, b]); else groups.push({f, r: [[a, b]]});
  });
  return groups.map(g => {
    const L = SRC[g.f].l, all = g.r.flatMap(([a, b]) => L.slice(a - 1, b)).filter(s => s.trim());
    const ind = Math.min(...all.map(s => s.match(/^ */)[0].length));
    const rows = g.r.map(([a, b], k) => {
      let out = k ? `<span class="ln gap"><i>⋮</i></span>` : "";
      for (let n = a; n <= b; n++) {
        const own = g.f === q.f, s = L[n - 1];
        const hl = own && ((q.h || []).includes(n) || (open && (q.ah || []).includes(n)));
        let h;
        if (own && q.b && q.b[0] === n) {
          const [x, y] = s.split(q.b[1]);
          h = esc(x.slice(ind)) + (open ? `<mark>${esc(q.b[1])}</mark>` : `<span class="blank" role="img" aria-label="boşluk"></span>`) + esc(y);
        } else h = esc(s.slice(ind));
        out += `<span class="ln${hl ? " hl" : ""}"><i>${n}</i>${h}</span>`;
      }
      return out;
    }).join("");
    const name = q.gizli && !open ? "" : `<div class="fn">${esc(SRC[g.f].n)}</div>`;
    return `<div class="code">${name}<pre tabindex="0"><span class="in">${rows}</span></pre></div>`;
  }).join("");
}

function render(){""")
rep('<span class="src">PDF s.${q.p} · Slayt ${q.s}</span>', '${q.gizli ? "" : `<span class="src">${esc(SRC[q.f].n)}</span>`}')
rep("<h3>${esc(q.q)}</h3>", "<h3>${fmt(q.q)}</h3>\n    ${codeHtml(q, q.c, open)}")
rep('b.className = "opt"; b.type', 'b.className = "opt" + (q.m ? " mono" : ""); b.type')
rep("b.lastChild.textContent = q.o[orig];", "if (q.m) b.lastChild.textContent = q.o[orig]; else b.lastChild.innerHTML = fmt(q.o[orig]);")
cut('      <blockquote class="quote">', "`;\n    el.appendChild(fb);", '      ${q.ac ? codeHtml(q, q.ac, true) : ""}\n      <p class="exp">${fmt(q.exp)}</p>')
(AG / "kod-test.html").write_text(e)
print(res["n"], "soru", dict(res["by"]))
