const menuBtn = document.querySelector(".menu-btn");
const menuIcon = document.querySelector(".menu-btn .icon");
const nav = document.querySelector("nav");
function toggleMenu() {
    const isOpen = nav.classList.toggle("active");
    menuIcon.textContent = isOpen ? "close" : "menu";
    menuBtn.setAttribute("aria-expanded", isOpen);
}
menuBtn.addEventListener("click", toggleMenu);
nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        if (nav.classList.contains("active")) {
            toggleMenu();
        }
    });
});
const albums = [
    {
        title: "Kiss Land",
        year:2013,
        cover: "assets/0.webp"
    },
    {
        title: "Beauty Behind the Madness",
        year:2015,
        cover: "assets/1.webp"
    },
    {
        title: "Starboy",
        year: 2016,
        cover: "assets/2.webp"
    },
    {
        title: "After Hours",
        year: 2020,
        cover: "assets/3.webp"
    },
    {
        title: "Dawn FM",
        year: 2022,
        cover: "assets/4.webp"
    },
    {
        title: "Hurry Up Tomorrow",
        year: 2025,
        cover: "assets/5.webp"
    }
];
const albumsGird = document.querySelector(".albums-grid");
function displayAlbums() {
    albumsGird.innerHTML = albums.map(album => `
            <article class="album-card">
                <div class="album-cover">
                    <img
                        src="${album.cover}"
                        alt="${album.title}"
                        loading="lazy"
                    >
                </div>
                <div class="album-info">
                    <h3>${album.title}</h3>
                    <span>${album.year}</span>
                </div>
            </article>

        `).join("");
}
displayAlbums();
const featureImage = document.querySelector(".vinyl img");
const featureTitle = document.querySelector(".featured-album h3");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let currentAlbum = 3;
function updateFeaturedAlbum() {
    const album = albums[currentAlbum];
    featureImage.src = album.cover;
    featureImage.alt = album.title;
    featureTitle.textContent = album.title;
}
nextBtn.addEventListener("click", () => {
    currentAlbum++;
    if (currentAlbum >=albums.length) {
        currentAlbum = 0;
    }
    updateFeaturedAlbum();
});
prevBtn.addEventListener("click", () => {
    currentAlbum--;
    if (currentAlbum < 0) {
        currentAlbum = albums.length -1;
    }
    updateFeaturedAlbum();
});
updateFeaturedAlbum();