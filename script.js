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