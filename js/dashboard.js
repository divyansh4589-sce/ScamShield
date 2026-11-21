const reports = readReports();

function deleteReport(id) {
    const updatedReports = reports.filter(function (report) {
        return report.id !== id;
    });
    try {
        localStorage.setItem("scamReports", JSON.stringify(updatedReports));
    } catch (error) {
        alert("The report could not be deleted. Check your browser storage settings.");
        return;
    }
    location.reload();
}

function formatDate(date) {
    const newDate = new Date(date);
    if (Number.isNaN(newDate.getTime())) {
        return "Unknown date";
    }
    const day = String(newDate.getDate()).padStart(2, "0");
    const month = String(newDate.getMonth() + 1).padStart(2, "0");
    const year = String(newDate.getFullYear()).slice(-2);
    return day + "/" + month + "/" + year;
}

const totalReports = document.getElementById("totalReports");
const totalCategories = document.getElementById("totalCategories");
const latestReport = document.getElementById("latestReport");
const reportTable = document.getElementById("reportTable");
const emptyMessage = document.getElementById("emptyMessage");

totalReports.textContent = reports.length;

const categories = [];
reports.forEach(function (report) {
    if (!categories.includes(report.category)) {
        categories.push(report.category);
    }
});
totalCategories.textContent = categories.length;

if (reports.length > 0) {
    latestReport.textContent = formatDate(reports[reports.length - 1].date);
} else {
    latestReport.textContent = "None";
}

if (reports.length === 0) {
    emptyMessage.hidden = false;
} else {
    emptyMessage.hidden = true;
    reports
        .slice()
        .reverse()
        .forEach(function (report) {
            const row = document.createElement("tr");
            const values = [
                report.id,
                report.company,
                report.jobTitle,
                report.category,
                formatDate(report.date),
            ];
            const labels = ["Report ID", "Company", "Job Title", "Category", "Date"];
            values.forEach(function (value, index) {
                const cell = document.createElement("td");
                cell.textContent = value;
                cell.dataset.label = labels[index];
                row.appendChild(cell);
            });
            const actionCell = document.createElement("td");
            actionCell.dataset.label = "Action";
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.setAttribute("aria-label", "Delete report " + report.id);
            deleteButton.classList.add("delete-btn");
            deleteButton.addEventListener("click", function () {
                if (confirm("Are you sure you want to delete this report?")) {
                    deleteReport(report.id);
                }
            });
            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);
            reportTable.appendChild(row);
        });
}

const categoryCounts = Object.create(null);
reports.forEach(function (report) {
    if (categoryCounts[report.category]) {
        categoryCounts[report.category]++;
    } else {
        categoryCounts[report.category] = 1;
    }
});

const chartLabels = Object.keys(categoryCounts);
const chartValues = Object.values(categoryCounts);
const chartCanvas = document.getElementById("categoryChart");
const chartSummary = document.getElementById("chartSummary");
chartSummary.textContent = reports.length
    ? chartLabels
          .map(function (label, index) {
              return label + ": " + chartValues[index];
          })
          .join("; ")
    : "No reports to chart yet.";

if (chartCanvas && typeof Chart !== "undefined" && reports.length > 0) {
    new Chart(chartCanvas, {
        type: "doughnut",
        data: {
            labels: chartLabels,
            datasets: [
                {
                    label: "Reports",
                    data: chartValues,
                    backgroundColor: [
                        "#1d5fbf",
                        "#13734f",
                        "#925006",
                        "#7346a6",
                        "#b42318",
                        "#526078",
                    ],
                    borderColor: "#fff",
                    borderWidth: 2,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
        },
    });
} else if (chartCanvas) {
    chartCanvas.parentElement.hidden = true;
}
