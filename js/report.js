const reportForm = document.getElementById("reportForm");
const successMessage = document.getElementById("successMessage");
const reportId = document.getElementById("reportId");
const evidence = document.getElementById("evidence");

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const company = document.getElementById("company").value.trim();
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const email = document.getElementById("email").value.trim();
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (evidence.files.length > 0) {
        const file = evidence.files[0];
        if (file.size > 5 * 1024 * 1024) {
            alert("File size must be 5 MB or smaller.");
            return;
        }
    }
    if (!company || !jobTitle || !description) {
        alert("Please enter the company, job title and description. Spaces alone are not enough.");
        return;
    }
    const id = "SS" + Date.now();

    const report = {
        id: id,
        company: company,
        jobTitle: jobTitle,
        email: email,
        category: category,
        description: description,
        evidenceName: evidence.files.length > 0 ? evidence.files[0].name : "No evidence uploaded",
        date: new Date().toISOString(),
    };

    const reports = readReports();
    reports.push(report);

    try {
        localStorage.setItem("scamReports", JSON.stringify(reports));
    } catch (error) {
        alert(
            "The report could not be saved. Check that browser storage is enabled and has enough space.",
        );
        return;
    }

    reportId.textContent = "Your Report ID: " + id;
    successMessage.hidden = false;
    reportForm.reset();
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center",
    });
});
