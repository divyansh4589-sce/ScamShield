const checkerForm = document.getElementById("checkerForm");
const resultBox = document.getElementById("result");
const riskScore = document.getElementById("riskScore");
const riskTitle = document.getElementById("riskTitle");
const riskMessage = document.getElementById("riskMessage");
const warningList = document.getElementById("warningList");
const resetBtn = document.getElementById("resetBtn");

const riskPoints = {
    payment: 35,
    email: 25,
    salary: 15,
    interview: 15,
    description: 10,
};

checkerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let score = 0;
    const warnings = [];
    const formData = new FormData(checkerForm);
    if (formData.get("payment") === "yes") {
        score += riskPoints.payment;
        warnings.push("Recruiter is asking for upfront payment.");
    }
    if (formData.get("email") === "no") {
        score += riskPoints.email;
        warnings.push("Recruiter email is not verified.");
    }
    if (formData.get("salary") === "yes") {
        score += riskPoints.salary;
        warnings.push("Salary promise appears unusually high.");
    }
    if (formData.get("interview") === "no") {
        score += riskPoints.interview;
        warnings.push("No proper interview process was followed.");
    }
    if (formData.get("description") === "no") {
        score += riskPoints.description;
        warnings.push("Job description is unclear.");
    }

    const unknownAnswers = Array.from(formData.values()).filter(function (value) {
        return value === "unknown";
    }).length;
    if (unknownAnswers > 0) {
        warnings.push(
            "Some details are unknown. Verify them before trusting the offer; unknown answers do not add points to this score.",
        );
    }

    riskScore.textContent = score + "/100";
    if (score >= 60) {
        riskTitle.textContent = "Elevated Risk";
        riskMessage.textContent =
            "Multiple warning signs were identified. Verify the employer independently before proceeding.";
        riskScore.style.color = "#dc2626";
    } else if (score >= 30) {
        riskTitle.textContent = "Moderate Risk";
        riskMessage.textContent =
            "Some warning signs were identified. Investigate the employer and verify the offer.";
        riskScore.style.color = "#925006";
    } else {
        riskTitle.textContent = "Lower Risk Indicators";
        riskMessage.textContent =
            "Fewer warning signs were identified. This does not guarantee that the job offer is genuine.";
        riskScore.style.color = "#13734f";
    }

    warningList.innerHTML = "";
    if (warnings.length === 0) {
        warningList.innerHTML =
            '<div class="warning-item safe-item">No warning signs were selected in this assessment.</div>';
    } else {
        warnings.forEach(function (warning) {
            const item = document.createElement("div");
            item.className = "warning-item";
            item.textContent = warning;
            warningList.appendChild(item);
        });
    }
    if (unknownAnswers === 5) {
        riskTitle.textContent = "Not enough information";
        riskMessage.textContent =
            "All answers are unknown. This score cannot tell you how risky the offer is.";
        riskScore.style.color = "#925006";
    }

    resultBox.hidden = false;
    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center",
    });
});

resetBtn.addEventListener("click", function () {
    checkerForm.reset();
    resultBox.hidden = true;

    warningList.innerHTML = "";
    riskScore.textContent = "";
});
