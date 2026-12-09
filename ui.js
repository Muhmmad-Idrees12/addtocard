// ui.js - Separate file for UI enhancements without touching script.js

document.addEventListener("DOMContentLoaded", () => {
    const backBtn = document.querySelector(".btn");
    const searchInput = document.querySelector(".input");
    const categorySelect = document.querySelector("#categoryFilter");
    const sortSelect = document.querySelector("#sort");

    // Make the "Back" button reset all filters and scroll smoothly to shop top
    if (backBtn) {
        backBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            if (categorySelect) categorySelect.value = "all";
            if (sortSelect) sortSelect.value = "";

            // Trigger input event so script.js automatically shows all products
            if (searchInput) {
                searchInput.dispatchEvent(new Event("input"));
            }

            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});