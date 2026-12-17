/*--------- SEARCH ---------*/
const searchBtn = document.querySelector(".searchBtn");
const searchBar = document.querySelector(".searchBar");
const searchClose = document.querySelector("#searchClose");
const searchInput = document.querySelector("#searchInput");

if (searchBtn && searchBar && searchInput) {

    searchBtn.addEventListener("click", () => {
        searchBar.classList.add("open");
        searchInput.focus();
    });

    searchClose?.addEventListener("click", () => {
        searchBar.classList.remove("open");
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            searchBar.classList.remove("open");
        }
    });
}

/*--------- CREATE WRITE / PREVIEW ---------*/

const writeTab = document.getElementById("writeTab");
const previewTab = document.getElementById("previewTab");

const writeSection = document.getElementById("writeSection");
const previewSection = document.getElementById("previewSection");

if (writeTab && previewTab && writeSection && previewSection) {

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
}

/*--------- LIVE PREVIEW ---------*/

const title = document.querySelector('[name="title"]');
const category = document.querySelector('[name="category"]');
const author = document.querySelector('[name="author"]');
const content = document.querySelector('[name="content"]');
const image = document.getElementById("image");

const previewTitle = document.getElementById("previewTitle");
const previewCategory = document.getElementById("previewCategory");
const previewAuthor = document.getElementById("previewAuthor");
const previewContent = document.getElementById("previewContent");
const previewImage = document.getElementById("previewImage");

if (title && previewTitle) {
    title.addEventListener("input", () => {
        previewTitle.textContent = title.value || "Blog Title";
    });
}

if (category && previewCategory) {
    category.addEventListener("change", () => {
        previewCategory.textContent = category.value || "Category";
    });
}

if (author && previewAuthor) {
    author.addEventListener("input", () => {
        previewAuthor.textContent = author.value || "Author";
    });
}

if (content && previewContent) {
    content.addEventListener("input", () => {
        previewContent.textContent =
            content.value || "Your blog content will appear here...";
    });
}

/*--------- IMAGE PREVIEW ---------*/

let imagePreviewURL = null;

if (image && previewImage) {
    image.addEventListener("change", () => {
        const file = image.files[0];

        if (!file) return;

        if (imagePreviewURL) {
            URL.revokeObjectURL(imagePreviewURL);
        }

        imagePreviewURL = URL.createObjectURL(file);
        previewImage.src = imagePreviewURL;
    });
}



// PREMIUM USER DROPDOWN

const userMenuBtn = document.getElementById("userMenuBtn");
const userDropdown = document.getElementById("userDropdown");

if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener("click", (event) => {
        event.stopPropagation();

        const isOpen = userDropdown.classList.toggle("show");
        userMenuBtn.setAttribute("aria-expanded", isOpen);
    });

    document.addEventListener("click", (event) => {
        if (!userDropdown.contains(event.target)) {
            userDropdown.classList.remove("show");
            userMenuBtn.setAttribute("aria-expanded", "false");
        }
    });
}

