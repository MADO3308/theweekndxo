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


const albumGrid = document.querySelector(".albums-grid");
    function displayAlbums() {
        albumGrid.innerHTML = albums.map(album => `
            <a href="#stories" class="album-card">
                <div class="album-cover">
                    <img
                        src="${album.cover}"
                        alt=""
                        loading="lazy"
                    >
                </div>
                <div class="album-info">
                    <h3>${album.title}</h3>
                    <span>${album.year}</span>
                </div>
            </a>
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
const details = document.getElementById("stories");
const tracklist = document.getElementById("tracklist");
let selectedAlbum = currentAlbum;
function showAlbum(index) {
    selectedAlbum = (index + albums.length) % albums.length;
    const album = albums[selectedAlbum];
    details.style.setProperty("--album-color", album.color);
    document.getElementById("album-art").src = album.cover;
    document.getElementById("album-title").textContent = album.title;
    document.getElementById("album-story").textContent = album.story;
    document.getElementById("open-album").href = album.apple;
    document.getElementById("album-meta").textContent = 
        `${album.release} . ${album.tracks.length} tracks . ${album.runtime}`;
    tracklist.replaceChildren();
    album.tracks.forEach(track => {
        const item = document.createElement("li");
        item.textContent = track;
        tracklist.append(item);
        
    });
}
document.querySelectorAll(".album-card").forEach((card, index) => {
    card.addEventListener("click", () => {
        showAlbum(index);
    });
});
document.querySelector(".featured-album").addEventListener("click", () => {
    showAlbum(currentAlbum);
});
document.getElementById("next-album").addEventListener("click", () => {
    showAlbum(selectedAlbum + 1);

});
document.getElementById("prev-album").addEventListener("click", () => {
    showAlbum(selectedAlbum - 1);
});
showAlbum(selectedAlbum);