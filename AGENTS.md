# Geliştirme kuralları

- Önce mevcut mimariyi, Git durumunu ve ilgili dokümantasyonu incele. Kullanıcı değişikliklerini koru; küçük ve geri alınabilir değişiklikler yap.
- Astro’nun statik, minimum JavaScript yaklaşımını ve mevcut tasarımı koru. Gereksiz dependency veya refactor ekleme; TypeScript strict kalsın.
- Proje içerikleri merkezi veri kaynağından gelsin. Onaylı 11 proje, sıralama, ekip atıfları ve görsel gizlilik kararları açık talimat olmadan değişmesin. Gizli kod, kişisel veri ve onaysız görsel yayınlama.
- Varsayılan dil Türkçe (`/`), İngilizce `/en/` altındadır. Eski `/tr/` bağlantılarını koru; dil eşleşmeleri, metadata ve sitemap birlikte güncellensin.
- Hazır CV dosyalarını yeniden üretme veya değiştirme. Yalnızca onaylı PDF’leri birebir kopyala; her dil kendi dosyasına bağlansın.
- Erişilebilirlik, klavye kullanımı, reduced motion, mobil taşma ve görsel oranlarını kontrol et. Placeholder, kullanılmayan kod veya boş public bölüm bırakma.
- Bitirmeden typecheck, lint, format kontrolü, build, içerik ve Playwright testlerini çalıştır. UI değişikliklerinde gerçek tarayıcı görüntülerini ve Lighthouse’u doğrula; yapılamayanları açıkça raporla. Testleri zayıflatma.
- Feature dallarını güncel main üzerinden oluştur; v1.2.0 dalı `feat/portfolio-v1.2.0`. Anlamlı Conventional Commits kullan. Commit/push yalnızca açık kullanıcı yetkisiyle yapılır. Main’e merge, force push ve production deployment için ayrıca açık izin gerekir.
- Sonucu kısa Türkçe raporla: önemli dosyalar, kontroller, commit/push/PR durumu ve gerçek eksikler. Yerel inceleme çıktıları public repository dışında kalsın.

- Git işlemlerinden önce sahiplik/remote, hedef HEAD, yerel değişiklikler, worktree ve açık PR bağımlılıklarını doğrula. İlişkili işi mümkün olduğunca tek dal/PR'da tamamla; gerekli CI güncel HEAD'e ait olsun. Kontroller sonrası anlamlı aşamalarda toplu push yap. Ücretli koşu veya bütçe değişikliği ayrı yetki gerektirir.
- Merge sonrası yalnız tamamen entegre, açık PR tabanı/aktif worktree ilişkisi olmayan görev dalını yetki kapsamında temizle; SHA/içerik eşdeğerliğini doğrulayıp geri yükleme ref'ini sakla. İlgisiz dalları, araştırma geçmişini, yayın etiketlerini ve teslim referanslarını koru.
