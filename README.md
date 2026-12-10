# DevVault — Teknik Kaynak ve Öğrenme Takip Platformu

**DevVault**, yazılım geliştiricilerin ve siber güvenlik araştırmacılarının inceledikleri teknik makaleleri, araçları, dokümantasyonları ve çalışma notlarını kategorilere, öncelik seviyelerine ve ilerleme durumlarına göre yönetebilecekleri modern bir kişisel bilgi ve kaynak yönetim uygulamasıdır.

Bu proje, **TNC Group Software Persona** mesleki geliştirme programının **2. Hafta: Web Geliştirme (JavaScript / ReactJS)** bitirme projesi kapsamında geliştirilmiştir.

---

## Öne Çıkan Özellikler

* **Tam Kapsamlı CRUD İşlemleri:**
  * **Ekleme (Create):** Başlık, URL bağlantısı, kategori, öncelik seviyesi, çalışma durumu ve teknik notlarla yeni kaynak kaydı oluşturma.
  * **Listeleme (Read):** Kayıtlı kaynakları ilerleme istatistikleriyle birlikte kart yapısında görüntüleme.
  * **Güncelleme (Update):** Mevcut kayıtları form üzerinden düzenleme veya kart üzerindeki durum rozetine tıklayarak (`Okunacak` → `İnceleniyor` → `Tamamlandı`) tek tıkla durum güncelleme.
  * **Silme (Delete):** İstenmeyen kayıtları listeden anında kaldırma.
* **Kalıcı Veri Depolama (LocalStorage):** Tarayıcı yenilense dahi tüm kayıtlar yerel depolamada korunur.
* **Canlı Arama ve Çoklu Filtreleme:** Başlık/not içeriğine göre anlık arama yapma; kategori ve çalışma durumuna göre dinamik filtreleme.
* **İlerleme İstatistik Paneli:** Toplam, okunacak, incelenen ve tamamlanan kaynak sayıları ile genel tamamlama yüzdesi.
* **JSON Dışa Aktarma:** Kayıtlı tüm teknik kaynak arşivini tek tıkla `.json` formatında yedekleme.

---

## Kullanılan Teknolojiler ve Mimari

* **Kütüphane & Dil:** React 18, TypeScript, Vite
* **Stil & Arayüz:** Tailwind CSS
* **Veri Yönetimi:** React Hooks (`useState`, `useEffect`, `useMemo`) & Browser `LocalStorage`

### Proje Klasör Yapısı

```text
devvault-web/
├── screenshots/
│   ├── 01-genel-gorunum.png
│   ├── 02-kaynak-ekleme.png
│   └── 03-guncelleme-ve-filtreleme.png
├── src/
│   ├── Components/
│   │   ├── ResourceCard.tsx
│   │   ├── ResourceForm.tsx
│   │   └── StatsPanel.tsx
│   ├── Interfaces/
│   │   └── Resource.ts
│   ├── Pages/
│   │   └── DashboardPage.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
└── README.md