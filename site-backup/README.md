# Uzm. Dr. İsmet Öncü — Web Sitesi Yedeği (`site-backup`)

Bu klasör, [`https://www.uzmdrismetoncu.com/`](https://www.uzmdrismetoncu.com/) adresindeki mevcut DoktorTakvimi / DocPlanner tabanlı tek sayfa sitenin (Template `14`, tema `blue_beige`) yeni web sitesi tasarımında kullanılmak üzere alınmış eksiksiz ve yapılandırılmış yedeğidir.

## Klasör Yapısı

```text
site-backup/
├── README.md                          # Bu rehber dosya
├── site-data.json                     # Programatik kullanım için yapılandırılmış tüm veri (UTF-8)
├── content.md                         # İnsan ve AI okunabilir tam metin içeriği
├── raw/
│   ├── index.html                     # Ana sayfanın birebir HTML yedeği
│   └── slots-325448.json              # Randevu takvimi API yanıtı (/slots/325448)
└── assets/
    ├── avatar/
    │   └── dr-ismet-oncu-avatar.jpg   # Doktor profil fotoğrafı (333x333 px)
    ├── gallery/
    │   ├── gallery-01.jpg ... 05.jpg  # Galeri fotoğrafları (5 adet)
    └── theme-reference/
        ├── bg-intro.jpg               # Mevcut şablon giriş arka planı
        ├── bg-contact.jpg             # Mevcut şablon iletişim arka planı
        ├── bg-sign.jpg                # Mevcut şablon CTA arka planı
        └── favicon.png                # Mevcut favicon
```

## Veri Özeti

| Bölüm | Adet / Değer |
| --- | --- |
| Eğitim / Okullar | 2 |
| Bilinen Diller | 1 (`İngilizce`) |
| Telefon Hatları | 2 |
| Sosyal Medya | 1 (`@dr.ismetoncu`) |
| Hizmetler | 55 |
| İlgi Alanları | 110 |
| Galeri Görselleri | 5 |
| Avatar Çözünürlüğü | 333×333 px (14909 bayt) |

## Yeni Site Yapımında Kullanım

- **Kod/Şablon (Next.js, Astro, Vite vb.) için:** Doğrudan `site-data.json` dosyasını import ederek tüm metinleri, hizmetleri, ilgi alanlarını, iletişim bilgilerini ve görsel yollarını kullanabilirsiniz.
- **İçerik İncelemesi için:** `content.md` dosyası tüm bölümleri eksiksiz ve numaralı biçimde listeler.

## Yeni Site Öncesi Doktor ile Teyit Edilecek İçerik Notları

1. **Hakkımda Yazım Hataları (`bio_raw`):** Orijinal metin yedekte birebir korunmuştur; yeni yayında doktor onayıyla düzeltilmesi önerilen ifadeler:
   - `ardindan` → `ardından`
   - `80.olarak` → `80.'si olarak`
   - `Batmanda` → `Batman'da`
   - `oltayla` → `olarak` (anlam bozukluğu / otomatik klavye düzeltmesi)
   - `2018 den` → `2018'den`
2. **İlgi Alanları Tekrarları ve Büyük/Küçük Harf Tutarsızlığı:**
   - `prematürite` (#30) ve `Prematürite` (#49) birebir aynı terimin tekrarıdır; ayrıca `solunum yolu enfeksiyonları`, `anemi`, `lenf bezi hastalıkları`, `hematolojik hastalıklar` gibi bazı öğeler küçük harfle başlamaktadır.
3. **Hizmetler Listesi Benzer / Tekrarlayan Başlıklar:**
   - Listede `Randevu`, `Normal Randevu`, `Çocuk Sağlığı Ve Hastalıkları Randevusu`; `Aşı Takibi`, `Aşı takvimi`; `Yeni Doğan`, `Yenidoğan Takibi`; `Çocuk beslenme`, `Çocuk beslenme bozuklukları`, `Çocuk beslenme bozuklukları izleme` gibi birbirine çok yakın kalemler bulunmaktadır. Yeni tasarımda kategorize edilmesi (örn. *Sağlam Çocuk Takibi*, *Tanı ve Testler*, *Tedavi ve İşlemler*) UX açısından faydalı olacaktır.
4. **SEO Meta Açıklaması:** Mevcut sitede `<meta name="description" content=""/>` boştur; yeni sitede Adana / Çukurova çocuk doktoru odaklı meta açıklama eklenmelidir.
5. **Randevu Akışı:** Mevcut sitede DoktorTakvimi bağlantısı (`https://www.doktortakvimi.com/ismet-oncu/cocuk-sagligi-ve-hastaliklari/adana?utm_source=website&utm_medium=website&utm_campaign=website#highlight-calendar-130279`) ve hastane telefonları (`+90 850 333 0388` / `+90 850 333 0344`) yer almaktadır. WhatsApp randevu hattı veya doğrudan form eklenip eklenmeyeceği teyit edilmelidir.
6. **Görsel Kalitesi:** Mevcut S3 görselleri (özellikle avatar `333×333 px` ve bazı galeri fotoğrafları) düşük/orta çözünürlüktedir; yeni modern tasarımda yüksek çözünürlüklü yeni fotoğraflar istenebilir.
