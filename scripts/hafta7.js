/* ============================================================
   Web Programlama - Hafta 7 Laboratuvarı
   scripts/hafta7.js
   --------------------------------------------------------------
   İki ana etkileşim bu dosyada yer alır:
   1) Tema değiştirme (açık / koyu tema)
   2) Form verilerinden başvuru özeti üretme
   ============================================================ */


/* -----------------------------------------------------------
   1) DOM Elemanlarına Erişim
   ----------------------------------------------------------- */
const temaButonu     = document.getElementById("temaButonu");
const basvuruFormu   = document.getElementById("basvuruFormu");
const uyariAlani     = document.getElementById("uyariAlani");
const sonucAlani     = document.getElementById("sonucAlani");
const yilSpan        = document.getElementById("yil");
const temizleButonu  = document.getElementById("temizleButonu");


/* -----------------------------------------------------------
   2) Footer'a otomatik yıl bas
   ----------------------------------------------------------- */
yilSpan.textContent = new Date().getFullYear();


/* -----------------------------------------------------------
   3) TEMA DEĞİŞTİRME
   ----------------------------------------------------------- *
   Bootstrap 5.3 yerleşik tema sistemini kullanıyoruz:
   <html data-bs-theme="light"> veya <html data-bs-theme="dark">
   Buton her tıklandığında bu attribute'u değiştiriyoruz.
   ----------------------------------------------------------- */
temaButonu.addEventListener("click", function () {
  // Şu anki temayı al
  const suAnkiTema = document.documentElement.getAttribute("data-bs-theme");

  // Karşı temaya geçir
  if (suAnkiTema === "light") {
    document.documentElement.setAttribute("data-bs-theme", "dark");
    temaButonu.innerHTML = '<i class="bi bi-sun-fill"></i> Açık Tema';
    temaButonu.classList.remove("btn-outline-primary");
    temaButonu.classList.add("btn-outline-warning");
  } else {
    document.documentElement.setAttribute("data-bs-theme", "light");
    temaButonu.innerHTML = '<i class="bi bi-moon-stars"></i> Tema Değiştir';
    temaButonu.classList.remove("btn-outline-warning");
    temaButonu.classList.add("btn-outline-primary");
  }
});


/* -----------------------------------------------------------
   4) FORM SUBMIT İŞLEMİ
   ----------------------------------------------------------- *
   - event.preventDefault() ile sayfa yenilenmesi engellenir.
   - Boş alanlar kontrol edilir, eksik varsa Bootstrap alert ile
     uyarı gösterilir.
   - Tüm alanlar dolduysa başvuru özeti kart şeklinde basılır.
   ----------------------------------------------------------- */
basvuruFormu.addEventListener("submit", function (event) {
  // Sayfa yenilenmesini engelle
  event.preventDefault();

  // Form değerlerini al
  const adSoyad      = document.getElementById("adSoyad").value.trim();
  const email        = document.getElementById("email").value.trim();
  const telefon      = document.getElementById("telefon").value.trim();
  const etkinlikTuru = document.getElementById("etkinlikTuru").value;
  const seviye       = document.getElementById("seviye").value;
  const kisaNot      = document.getElementById("not").value.trim();
  const kvkk         = document.getElementById("kvkk").checked;

  // Eksik alanları topla
  const eksikler = [];
  if (!adSoyad)      eksikler.push("Ad Soyad");
  if (!email)        eksikler.push("E-posta");
  if (!telefon)      eksikler.push("Telefon");
  if (!etkinlikTuru) eksikler.push("Etkinlik Türü");
  if (!seviye)       eksikler.push("Katılım Seviyesi");
  if (!kvkk)         eksikler.push("KVKK Onayı");

  // Basit e-posta format kontrolü (eğer e-posta girildiyse)
  const emailGecerli = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  /* ------- 4.1) HATA DURUMU: Eksik veya hatalı alan ------- */
  if (eksikler.length > 0 || (email && !emailGecerli)) {
    let mesaj = "<strong>Lütfen aşağıdaki sorunları düzelt:</strong><ul class='mb-0 mt-2'>";

    if (eksikler.length > 0) {
      eksikler.forEach(function (alan) {
        mesaj += "<li>" + alan + " alanı boş bırakılamaz.</li>";
      });
    }

    if (email && !emailGecerli) {
      mesaj += "<li>Geçerli bir e-posta adresi giriniz.</li>";
    }

    mesaj += "</ul>";

    // Uyarıyı göster
    uyariAlani.innerHTML = mesaj;
    uyariAlani.classList.remove("d-none");

    // Sonuç alanını başlangıç durumuna çek
    sonucAlani.innerHTML = `
      <div class="alert alert-warning text-center mb-0">
        Başvuru tamamlanamadı. Lütfen formu kontrol et.
      </div>
    `;

    // Uyarı bölümüne kaydır
    uyariAlani.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  /* ------- 4.2) BAŞARI DURUMU: Tüm alanlar dolu ------- */
  // Önceki uyarıyı gizle
  uyariAlani.classList.add("d-none");
  uyariAlani.innerHTML = "";

  // Başvuru tarih bilgisi
  const tarih = new Date().toLocaleString("tr-TR");

  // Sonuç alanına Bootstrap kart bas
  sonucAlani.innerHTML = `
    <div class="card shadow-sm rounded-4 border-0">
      <div class="card-header bg-success text-white rounded-top-4">
        <i class="bi bi-check-circle-fill"></i>
        Başvurun başarıyla alındı!
      </div>
      <div class="card-body">
        <h5 class="card-title mb-3">${adSoyad}</h5>

        <ul class="list-group list-group-flush mb-3">
          <li class="list-group-item d-flex justify-content-between">
            <span class="text-secondary">E-posta</span>
            <span class="fw-semibold">${email}</span>
          </li>
          <li class="list-group-item d-flex justify-content-between">
            <span class="text-secondary">Telefon</span>
            <span class="fw-semibold">${telefon}</span>
          </li>
          <li class="list-group-item d-flex justify-content-between">
            <span class="text-secondary">Etkinlik</span>
            <span class="fw-semibold">${etkinlikTuru}</span>
          </li>
          <li class="list-group-item d-flex justify-content-between">
            <span class="text-secondary">Seviye</span>
            <span class="fw-semibold">${seviye}</span>
          </li>
          ${
            kisaNot
              ? `<li class="list-group-item">
                   <div class="text-secondary mb-1">Notun</div>
                   <div>${kisaNot}</div>
                 </li>`
              : ""
          }
          <li class="list-group-item d-flex justify-content-between">
            <span class="text-secondary">Başvuru Tarihi</span>
            <span class="fw-semibold">${tarih}</span>
          </li>
        </ul>

        <div class="d-flex flex-wrap gap-2">
          <span class="badge text-bg-success">KVKK Onaylandı</span>
          <span class="badge text-bg-primary">Kayıt Tamamlandı</span>
        </div>
      </div>
    </div>
  `;

  // Sonuç alanına kaydır
  sonucAlani.scrollIntoView({ behavior: "smooth", block: "start" });
});


/* -----------------------------------------------------------
   5) FORM TEMİZLEME
   ----------------------------------------------------------- *
   Temizle butonuna basıldığında uyarı ve sonuç alanı da
   sıfırlanmalı (sadece reset yetmez).
   ----------------------------------------------------------- */
temizleButonu.addEventListener("click", function () {
  uyariAlani.classList.add("d-none");
  uyariAlani.innerHTML = "";

  sonucAlani.innerHTML = `
    <div class="alert alert-info text-center mb-0">
      Henüz başvuru yapılmadı. Formu doldurup gönderdiğinde özet burada
      görünecek.
    </div>
  `;
});
