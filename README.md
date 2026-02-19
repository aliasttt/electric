# Ömer Usta Elektrik – Kurumsal Web Sitesi

Kayseri / Melikgazi bölgesi için modern, responsive kurumsal elektrikçi web sitesi. Sadece HTML, CSS ve JavaScript ile yazılmıştır.

## Özellikler

- **Ana sayfa:** Hero, hizmet önizleme, neden biz, istatistik sayaçları, müşteri yorumları carousel, acil servis CTA
- **Hizmetler:** Her hizmet için ayrı bölüm, sağ-sol alternatif layout, görsel + açıklama + CTA
- **Hakkımızda:** Hikaye, misyon/vizyon, çalışma süreci (timeline)
- **Referanslar:** Galeri grid, Arıza / Montaj / Uydu / Aydınlatma filtreleme, hover zoom
- **İletişim:** Harita embed, floating label form, hizmet seçimi dropdown

## Tasarım

- **Fontlar:** Montserrat (başlık), Inter (içerik) – Google Fonts
- **Renkler:** #0D1B2A (lacivert), #FFD60A (sarı vurgu), koyu mavi gradient
- **Animasyonlar:** Scroll reveal, kart hover, buton glow, carousel, sayaç animasyonu

## Çalıştırma

Projeyi yerel sunucuda açmak için:

1. Klasöre gidin: `cd electric`
2. Örneğin Python ile: `python -m http.server 8080`
3. Tarayıcıda: `http://localhost:8080`

Veya doğrudan `index.html` dosyasını çift tıklayarak açabilirsiniz (bazı özellikler için yerel sunucu daha iyidir).

## Özelleştirme

- **Telefon / WhatsApp:** Tüm sayfalarda `0555 123 45 67` ve `905551234567` metinlerini kendi numaranızla değiştirin.
- **Harita:** İletişim sayfasındaki Google Maps iframe `src` değerini, Google Maps’ten alacağınız kendi konum embed linki ile değiştirin.
- **Görseller:** Unsplash linkleri kullanılıyor; isterseniz `img` src’leri kendi görsellerinize yönlendirilebilir.

## Dosya Yapısı

```
electric/
├── index.html          # Ana sayfa
├── hizmetler.html      # Hizmetler
├── hakkimizda.html     # Hakkımızda
├── referanslar.html    # Referanslar / Galeri
├── iletisim.html       # İletişim
├── css/
│   └── style.css       # Tüm stiller
├── js/
│   └── script.js       # Navbar, carousel, sayaç, reveal, galeri filtre, form
└── README.md
```

## Tarayıcı Desteği

Modern tarayıcılar (Chrome, Firefox, Safari, Edge). Mobil uyumludur (hamburger menü, floating arama/WhatsApp butonları).
