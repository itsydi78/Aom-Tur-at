function searchSite() {
    let q = document.getElementById("searchInput").value.toLowerCase().trim();

    // CARI KATA KUNCI DAN ARAHKAN KE HALAMAN
    if (q=== "") {
        alert("Masukan kata kunci pencarian");
        return;
    }
    if (q.includes("beranda") || q.includes("home")) {
        window.location.href = "/home.html";
    }
    else if (q.includes("profil") || q.includes("tentang")) {
        window.location.href = "/profil.html";
    }
    else if (q.includes("portofolio") || q.includes("kegiatan")) {
        window.location.href = "/portofolio.html";
    }
    else if (q.includes("kontak") || q.includes("hubungi")) {
        window.location.href = "/kontak.html";
    }
    else if (q.includes("berita") || q.includes("pasanggiri")) {
        window.location.href = "/news/news.html";
    }
    else {
        alert("Maaf, data yang anda cari tidak ditemukan");
    }
}