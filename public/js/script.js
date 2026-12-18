/*--------- NAVBAR SEARCH ---------*/

const navbarSearch = document.querySelector(".navbar-search");

if (navbarSearch) {
    navbarSearch.addEventListener("submit", (e) => {
        const searchInput = navbarSearch.querySelector('input[name="searchTerm"]');

        if (!searchInput.value.trim()) {
            e.preventDefault();
            searchInput.focus();
        }
    });
}


/*--------- CREATE WRITE / PREVIEW ---------*/

const writeTab = document.getElementById("writeTab");
const previewTab = document.getElementById("previewTab");

const writeSection = document.getElementById("writeSection");
const previewSection = document.getElementById("previewSection");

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


// UPDATE PREVIEW

function updatePreview() {

    if (previewTitle && title) {
        previewTitle.textContent = title.value || "Your post title will appear here";
    }

    if (previewCategory && category) {
        previewCategory.textContent = category.value || "Category";
    }

    if (previewAuthor && author) {
        previewAuthor.textContent = "By " + (author.value || "Author");
    }

    if (previewContent && content) {
        previewContent.textContent =
            content.value || "Your blog content will appear here...";
    }
}


// SWITCH TO WRITE TAB

if (writeTab && previewTab && writeSection && previewSection) {

    writeTab.addEventListener("click", () => {

        writeTab.classList.add("active");
        previewTab.classList.remove("active");

        writeSection.style.display = "block";
        previewSection.style.display = "none";

    });


    // SWITCH TO PREVIEW TAB

    previewTab.addEventListener("click", () => {

        updatePreview();

        writeTab.classList.remove("active");
        previewTab.classList.add("active");

        writeSection.style.display = "none";
        previewSection.style.display = "block";

    });

}


/*--------- LIVE PREVIEW ---------*/

title?.addEventListener("input", updatePreview);
category?.addEventListener("change", updatePreview);
author?.addEventListener("input", updatePreview);
content?.addEventListener("input", updatePreview);


/*--------- IMAGE PREVIEW ---------*/

let imagePreviewURL = null;

if (image && previewImage) {

    image.addEventListener("change", () => {

        const file = image.files[0];

        if (imagePreviewURL) {
            URL.revokeObjectURL(imagePreviewURL);
            imagePreviewURL = null;
        }

        if (!file) {
            previewImage.removeAttribute("src");
            previewImage.style.display = "none";
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            image.value = "";
            previewImage.removeAttribute("src");
            previewImage.style.display = "none";
            return;
        }

        imagePreviewURL = URL.createObjectURL(file);

        previewImage.src = imagePreviewURL;
        previewImage.style.display = "block";

    });

}


/*--------- PREMIUM USER DROPDOWN ---------*/

const userMenuBtn = document.getElementById("userMenuBtn");
const userDropdown = document.getElementById("userDropdown");

if (userMenuBtn && userDropdown) {

    userMenuBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        const isOpen = userDropdown.classList.toggle("show");

        userMenuBtn.setAttribute("aria-expanded", isOpen);

    });


    document.addEventListener("click", (event) => {

        if (
            !userDropdown.contains(event.target) &&
            !userMenuBtn.contains(event.target)
        ) {

            userDropdown.classList.remove("show");

            userMenuBtn.setAttribute("aria-expanded", "false");

        }

    });

}



/* MANAGE POSTS CATEGORY FILTER */

const categoryFilter = document.getElementById("categoryFilter");
const managePostCards = document.querySelectorAll(".manage-post-card");

if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {

        const selectedCategory = categoryFilter.value.toLowerCase();

        managePostCards.forEach(card => {

            const postCategory = card.dataset.category.toLowerCase();

            if (
                selectedCategory === "all" ||
                selectedCategory === postCategory
            ) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }

        });
    });
}


/*--------- PASSWORD SHOW / HIDE ---------*/

document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", () => {

        const input = button.parentElement.querySelector("input");

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";

        button.innerHTML = isPassword
            ? '<i class="fa-regular fa-eye-slash"></i>'
            : '<i class="fa-regular fa-eye"></i>';

        button.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

    });

});



document.addEventListener("DOMContentLoaded", () => {

    const deleteForms = document.querySelectorAll(".delete-post-form");

    deleteForms.forEach((form) => {

        form.addEventListener("submit", (event) => {

            const confirmDelete = confirm(
                "Are you sure you want to delete this post?"
            );

            if (!confirmDelete) {
                event.preventDefault();
            }

        });

    });

});
