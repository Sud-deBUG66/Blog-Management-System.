/*---------search--------- */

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

/*---------  create write --------*/

const writeTab = document.getElementById("writeTab");
const previewTab = document.getElementById("previewTab");

const writeSection = document.getElementById("writeSection");
const previewSection = document.getElementById("previewSection");

writeTab.addEventListener("click", () => {

    writeTab.classList.add("active");
    previewTab.classList.remove("active");

    writeSection.style.display = "block";
    previewSection.style.display = "none";

});

previewTab.addEventListener("click", () => {

    previewTab.classList.add("active");
    writeTab.classList.remove("active");

    writeSection.style.display = "none";
    previewSection.style.display = "block";

});

/*--------- live preview --------*/
const title = document.querySelector('[name="title"]');
const category = document.querySelector('[name="category"]');
const author = document.querySelector('[name="author"]');
const content = document.querySelector('[name="content"]');
const image = document.querySelector('#image');

title.oninput = () =>
    previewTitle.textContent = title.value || "Blog Title";

category.onchange = () =>
    previewCategory.textContent = category.value || "Category";

author.oninput = () =>
    previewAuthor.textContent = author.value || "Author";

content.oninput = () =>
    previewContent.textContent =
        content.value || "Your blog content will appear here...";

image.onchange = () => {
    const file = image.files[0];
    if(file){
        previewImage.src = URL.createObjectURL(file);
    }
};