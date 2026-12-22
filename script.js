// =====================================
// PROJECT CATEGORY FILTER
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const categoryFilter = document.getElementById("projectCategory");
    const projectCards = document.querySelectorAll(".project-card");

    if (!categoryFilter) {
        console.error("Project category dropdown not found!");
        return;
    }

    categoryFilter.addEventListener("change", function () {

        const selectedCategory = this.value;

        projectCards.forEach(function (card) {

            const projectCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});
// COPY CONTACT DETAILS

function copyContact(value, button) {

    navigator.clipboard.writeText(value).then(function () {

        // Show copied state
        button.innerHTML = "✓";
        button.classList.add("copied");

        // Reset after 1.5 seconds
        setTimeout(function () {
            button.innerHTML = "▢";
            button.classList.remove("copied");
        }, 1500);

    }).catch(function () {
        alert("Unable to copy. Please copy manually.");
    });

}