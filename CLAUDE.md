# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proje

Sakarya Üniversitesi dersleri için test ve alıştırma sayfaları. `main` dalı GitHub Pages ile doğrudan yayınlanır: https://kadir-y.github.io/ders-calisma/ (`.nojekyll` var, Jekyll işlemesi yok). Sayfaların dili Türkçe, commit mesajları da Türkçe ve `Ders adı: ne yapıldı` biçiminde.

Build, lint, test ya da paket yöneticisi yok. Her sayfa tek dosyalık HTML: CSS ve JS dosyanın içinde, dışarıdan yalnızca Google Fonts yükleniyor. Önizlemek için dosyayı tarayıcıda açmak ya da kökte `python -m http.server` çalıştırmak yeterli.

## Yapı

- Kökteki `index.html` ders listesi, her ders klasörünün kendi `index.html` dizini var. Linkler klasöre değil dosyaya verilir (`ileri_mikro/index.html`, `../index.html`), yoksa dosya tarayıcıda yerel açıldığında çalışmaz. Yeni ders: klasör aç, kök `index.html` listesine satır ekle, `README.md` tablosunu güncelle. Soru sayıları hem kök dizinde hem README'de elle yazılı; soru eklenip çıkarılınca ikisi de güncellenmeli.
- `ag-programlama/` (BSM 451): `*-test.html` çoktan seçmeli testler (`webservis-test.html` = Hafta 8); `kod-N-*.html` (C) ve `java-N-*.html` (Java) satır satır yazma sayfaları. Kaynaklar: `kodlar/*.c` (hocanın C kodları; arp/icmp/ping masaüstündeki orijinallerden, tcp olanlar "TCP Server-Client C Kodu" PDF'inden), `TCP&UDP Soket Uygulaması/*.java`. Eski `bosluk-*.html` atölyeleri kullanıcının isteğiyle satır satır sisteme geçirildi; git geçmişinde duruyor.
- `guc_elektrongi_ve_elektrik_makineleri_laboratuvarı/`: Elektrik Makineleri Lab. deney föyünden 6 test (`deneyN-*.html`). Ağ Programlama test motoru; `q.s` slayt yerine föy bölümü ("1.2.2"), `q.q` HTML alabilir (`<sub>`), açıklama `<div class="exp">` içinde adım listesi (`<ol>`, `.f` formül, `.res` sonuç) taşıyabilir. Sayısal sorular bölüm başına tek bir örnek ölçüm setini izler (dosyanın başındaki yorumda); bir değeri değiştirirsen o setten türeyen bütün soruları güncelle. Föyde ölçüm verisi yok: bu sayılar hesap alıştırması için seçilmiş örneklerdir ve soruda öyle sunulur. Föyden alınan kısım yöntem ve formüllerdir.
- `finansal-okuryazarlik/` (SAU 751): `oran-analizi-deneme.html` deneme sınavı.
- `ileri_mikro/` (İleri Mikroişlemciler, TM4C123): satır satır yazma sayfaları. `vize-2024-s1…s4.html`, `vize-2021-s1.html`, `vize-2021-s1-timer.html`, `vize-2021-s3.html` vize soruları; `code.html`, `code2.html`…`code9.html` derste yazdırılan dosyaların kendisi; `code7-duzeltilmis.html`, `code8-tamamlanmis.html` düzeltilmiş çözümler. Kaynaklar aynı klasörde: derste yazdırılan kodlar `code.txt`–`code9.txt`, eski vizeler `ileri2026_paylasim/` (2021.pdf, ilerimikro2024.docx; gitignore'da). Bu ders için başka kaynak kullanılmıyor. (Eski kod okuma testi, adres ve kod atölyeleri kullanıcının isteğiyle kaldırıldı; git geçmişinde `7fd149b`.)

Sayfalar bir artifact şablonundan geliyor: `<title>` ve font linkleri `<body>` içinde duruyor. Renkler `:root` üzerinde token olarak tanımlı; koyu tema hem `@media (prefers-color-scheme: dark)` altında `:root:not([data-theme="light"])` ile hem de `:root[data-theme="dark"]` ile iki kez tanımlanıyor. Yeni renk eklerken üç bloğa da ekle.

## Sayfa motorları

**Ağ Programlama testleri** (`*-test.html`): Sorular `const Q = [...]` dizisinde, alanlar `{sec, p, s, q, o, quote, exp, k?}`. `o[0]` her zaman doğru cevap; şıklar `seeded()` ile soru sırasına göre sabit karıştırılıyor. `p`/`s` hocanın PDF sayfası ve slayt numarası, `quote` slayttan birebir alıntı, `k` "klasiğe de yarar" rozeti. Soru sayısı `grep -c '^{sec:' dosya.html` ile sayılabilir.

**Ağ Programlama satır satır yazma** (`kod-*.html`, `java-*.html`): İleri Mikro motorunun kopyası, 10 sayfa birebir aynı; yalnızca `<title>`, `<h1>` ve `const PAGE` farklı. Sayfaları elle düzenleme, `python3 ag-programlama/kodlar/build-satir.py` ile yeniden üret. Motor `ileri_mikro/code.html`'den alınıyor, veri `kodlar/satir-veri.js`'te (GL sözlüğü, paket alan haritaları `F_ARP`/`F_ICMP`, `COMMON`, `TASKS`), kaynak kodlar diskten `RAW`'a gömülüyor. Betik ayrıca `kodlar/satir-ozet.json`'a satır sayılarını yazar; `ag-programlama/index.html`'deki `data-total` değerleri buradan elle güncellenir. İleri Mikro motoruna göre farklar (betik uyguluyor): satır içi `/* … */` yazılmaz, ipucu olur; `import` satırları hazır gösterilir; `packet[N] =` satırlarında bilgi kutusu görevin `fields` haritasından baytın alanını gösterir; sözlük aramaları `Object.hasOwn` ile.

**Oran analizi deneme sınavı**: Sorular `const Q` dizisinde, alanlar `{s, t, tb, q, ...}`; `a` doğru şıkkın karıştırılmadan önceki sırası, şıklar her açılışta rastgele karıştırılıyor. Tablo 1 ve el yazısı not ipuçları base64 görsel olarak dosyaya gömülü (dosya bu yüzden ~1 MB; tamamını okuma, `grep -n` ile ilgili satıra git). İpucu verisi soru dizisinden ayrı tutuluyor:
- `QH[i]`: i. sorunun el yazısı not anahtarları → `HL` (①–⑮ etiketleri) ve `HI` (kırpılmış not görselleri).
- `QS[i]`: i. sorunun slayt alıntısı anahtarları → `SL` (`d` sunum, `n` slayt no, `f` formül, `q` alıntı). `!` ile başlayan anahtarlar `SLN`'deki "slaytta geçmiyor" notlarına gider.

`QH` ve `QS` soru sırasına göre indeksli paralel diziler. Soru eklerken, silerken ya da sıralarken ikisi de aynı şekilde güncellenmeli, uzunlukları `Q` ile eşit kalmalı.

**İleri Mikro satır satır yazma**: 18 sayfa birebir aynı; yalnızca `<title>`, `<h1>` ve `const PAGE = "…"` satırı farklı. Her dosyada bütün görevler (`TASKS`) ve `code*.txt` dosyalarının metni (`RAW`) bulunuyor. Ortak koddaki bir düzeltme 18 dosyaya da aynen uygulanmalı; sonra `diff vize-2024-s1.html code.html` yalnızca o üç satırı göstermeli. Bir `code*.txt` değişirse `RAW` içindeki metni de bütün dosyalarda güncelle.
- Görev alanları: `id`, `page` (dosya adı), `group` (dizindeki başlık), `title`, `src`, `text`, isteğe bağlı `circuit`, `given`, `vars`. `TASKS` sırası sayfaların önceki/sonraki sırasıdır.
- Kod iki biçimde verilir. Vize görevlerinde `L` satır listesi: `[kod, not?, başka kabul edilen yazımlar?]`. Kod dosyası görevlerinde `raw: "codeN.txt"`, satır notları `notes` içinde, anahtar satırın boşlukları atılmış kodu; `#include` notları ortak `COMMON` sözlüğünde.
- Satırdaki `//` sonrası ipucu olarak gösterilir, yazılmaz. `{ }`, `#include`, yorum ve `/* */` blok satırları hazır gösterilir. Karşılaştırmada bütün boşluklar atılır, büyük/küçük harf duyarlı. Durum `state()` ile: hedefin önekiyse sarı, ortak önekten sonra `TOL` (3) ve üstü karakter fazlaysa kırmızı, tam eşitse yeşil.
- Bilgi kutusu `infoHtml()` ile kurulur: satırın notu, satırdaki her ad için görevin `vars` sözlüğü ya da genel `GL` sözlüğü, `0x`/`0b` sayıların bit açılımı, port adreslerinin maske/pin çözümü.
- Görev değiştirdikten sonra her satırın kendi kodu ve alternatifleri `state()` ile "g" dönmeli. Ders dizinindeki (`ileri_mikro/index.html`) `data-total` satır sayıları elle yazılı; satır eklenip çıkarılınca güncellenmeli.

## Kayıt

Cevaplar yalnızca `localStorage`'da tutuluyor, sunucu yok. Anahtarlar: testlerde `kN-test-v1`, Ağ Programlama satır satır sayfalarında `ag-satir-v1`, Elektrik Makineleri testlerinde `elmak-dN-v1`, deneme sınavında `oran-deneme-v4`, İleri Mikro'da `mikro-satir-v1` (görev başına satır girdileri `inp`, bakılan satırlar `peek`, dizinde gösterilen ilerleme `sum`). Kaydedilen veri soru sırasına bağlı; soru seti değişince eski cevapların yanlış sorulara eşlenmemesi için anahtardaki sürüm numarasını artır.

## İçerik kaynağı

Sorular hocanın slaytlarına ve öğrencinin el yazısı notlarına dayanıyor; alıntılar ve sayfa/slayt numaraları bu kaynaklardan birebir alınmış. Kaynakta olmayan bilgi uydurma: daha önce kurgusal bir tablo bölümü bu yüzden kaldırıldı. `.gitignore` ders materyallerini (pdf, pptx, docx, jpg) repoya almıyor ve bu kopyada da yoklar; kaynakla karşılaştırma gerekiyorsa kullanıcıdan istenmeli. Ancak deneme sınavına gömülü görseller sitede herkese açık yayınlanıyor.
