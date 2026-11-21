const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
    const isOpen = navLinks.classList.contains("show");
    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i> Close'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i> Menu';
});

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

// Both report pages use the same browser-storage key.
function readReports() {
    try {
        const saved = JSON.parse(localStorage.getItem("scamReports")) || [];
        if (
            !Array.isArray(saved) ||
            saved.some(function (report) {
                return !report || typeof report !== "object";
            })
        ) {
            throw new Error("Invalid report data");
        }
        return saved;
    } catch (error) {
        alert(
            "Saved reports could not be read. Browser storage may be unavailable or the saved data may be damaged. No changes were made.",
        );
        throw error;
    }
}
