const searchBtn = document.querySelector(".searchBtn");
const searchBar = document.querySelector(".searchBar");
const searchClose = document.querySelector("#searchClose");
const pageContent = document.querySelector(".page-content");
const searchInput = document.querySelector("#searchInput");

searchBtn.addEventListener("click", () => {
    searchBar.classList.add("open");
    pageContent.classList.add("hide");
    searchInput.focus();
});

searchClose.addEventListener("click", () => {
    searchBar.classList.remove("open");
    pageContent.classList.remove("hide");
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        searchBar.classList.remove("open");
        pageContent.classList.remove("hide");
    }
});