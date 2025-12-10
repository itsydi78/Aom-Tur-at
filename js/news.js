fetch("news.json")
    .then(res => res.json())
    .then(data => {
        let container = document.getElementById("news-list");
        data.reverse().forEach(news => {
            container.innerHTML += `
            <div class="news-page">
                <img src="${news.image}" alt="">
                <h3>${news.title}</h3>
                <p class="news-info">${news.date}</p>
                <a href="${news.file}" class="btn-berita">Baca Selengkapnya</a>
            </div>;
            `;
        });
    });