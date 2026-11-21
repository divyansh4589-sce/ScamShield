const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const scamCards = document.querySelectorAll(".scam-card");
const noResults = document.getElementById("noResults");

function filterScams() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const categoryValue = categoryFilter.value;
    let visibleCards = 0;

    scamCards.forEach(function (card) {
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.getAttribute("data-category");
        const matchesSearch = cardText.includes(searchValue);
        const matchesCategory = categoryValue === "all" || categoryValue === cardCategory;
        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCards++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCards === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }
}

searchInput.addEventListener("input", filterScams);
categoryFilter.addEventListener("change", filterScams);
