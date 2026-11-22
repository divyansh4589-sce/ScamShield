
const checkerForm = document.getElementById("checkerForm");
const resultBox = document.getElementById("result");
const riskScore = document.getElementById("riskScore");
const riskTitle = document.getElementById("riskTitle");
const riskMessage = document.getElementById("riskMessage");
const warningList = document.getElementById("warningList");
const resetBtn = document.getElementById("resetBtn");

const jobUrl = document.getElementById("jobUrl");
const checkLinkBtn = document.getElementById("checkLinkBtn");
const linkResult = document.getElementById("linkResult");

// Risk points for each question
const riskPoints = {
    payment: 35,
    email: 25,
    salary: 15,
    interview: 15,
    description: 10,
};

// Check Job Post Link
checkLinkBtn.addEventListener("click", function () {
    const enteredUrl = jobUrl.value.trim();

    linkResult.textContent = "";

    if (enteredUrl === "") {
        linkResult.textContent = "Please enter a job post link first.";
        return;
    }

    try {
        const parsedUrl = new URL(enteredUrl);

        if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
            linkResult.textContent = "Please enter a valid HTTP or HTTPS link.";
            return;
        }

        const hostname = parsedUrl.hostname.toLowerCase();
        const warnings = [];

        if (parsedUrl.protocol !== "https:") {
            warnings.push("This link does not use HTTPS.");
        }

        const shorteners = [
            "bit.ly",
            "tinyurl.com",
            "t.co",
            "is.gd",
            "cutt.ly",
            "rb.gy"
        ];

        if (shorteners.includes(hostname)) {
            warnings.push("This link uses a URL shortening service.");
        }

        // Check IP address
        const ipPattern = /^\d{1,3}(\.\d{1,3}){3}$/;

        if (ipPattern.test(hostname)) {
            warnings.push("This website uses an IP address instead of a domain name.");
        }

        if (hostname.includes("xn--")) {
            warnings.push("This domain uses internationalized characters. Verify it carefully.");
        }

        if (parsedUrl.username || parsedUrl.password) {
            warnings.push("This URL contains unusual login information.");
        }

        if (warnings.length > 0) {
            linkResult.textContent = "Warning: " + warnings.join(" ");
        } else {
            linkResult.textContent =
                "No obvious suspicious URL patterns found. The actual website has not been verified.";
        }

    } catch (error) {
        linkResult.textContent = "Please enter a valid URL.";
    }
});


// Analyze Job Offer
checkerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    const warnings = [];

    const formData = new FormData(checkerForm);

    // Check Job Post URL
    const enteredUrl = formData.get("jobUrl").trim();

    if (enteredUrl !== "") {
        try {
            const parsedUrl = new URL(enteredUrl);
            const hostname = parsedUrl.hostname.toLowerCase();

            const urlWarnings = [];

            if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
                urlWarnings.push("The link does not use a valid HTTP or HTTPS protocol.");
            }

            if (parsedUrl.protocol !== "https:") {
                urlWarnings.push("The link does not use HTTPS.");
            }

            const shorteners = [
                "bit.ly",
                "tinyurl.com",
                "t.co",
                "is.gd",
                "cutt.ly",
                "rb.gy"
            ];

            if (shorteners.includes(hostname)) {
                urlWarnings.push("The link uses a URL shortening service. Check the final destination carefully.");
            }

            const ipPattern = /^\d{1,3}(\.\d{1,3}){3}$/;

            if (ipPattern.test(hostname)) {
                urlWarnings.push("The website uses an IP address instead of a normal domain name.");
            }

            if (hostname.includes("xn--")) {
                urlWarnings.push("The domain uses internationalized characters. Verify its spelling carefully.");
            }

            if (parsedUrl.username || parsedUrl.password) {
                urlWarnings.push("The URL contains unusual login information.");
            }

            if (urlWarnings.length === 0) {
                warnings.push(
                    "Link check: No obvious suspicious URL patterns were found. The actual webpage has not been verified."
                );
            } else {
                urlWarnings.forEach(function (warning) {
                    warnings.push("Link warning: " + warning);
                });
            }

        } catch (error) {
            warnings.push("The job post URL could not be checked.");
        }
    }

    // Question 1: Payment
    if (formData.get("payment") === "yes") {
        score += riskPoints.payment;
        warnings.push("Recruiter is asking for upfront payment.");
    }

    // Question 2: Email
    if (formData.get("email") === "no") {
        score += riskPoints.email;
        warnings.push("Recruiter email is not verified.");
    }

    // Question 3: Salary
    if (formData.get("salary") === "yes") {
        score += riskPoints.salary;
        warnings.push("Salary promise appears unusually high.");
    }

    // Question 4: Interview
    if (formData.get("interview") === "no") {
        score += riskPoints.interview;
        warnings.push("No proper interview process was followed.");
    }

    // Question 5: Job Description
    if (formData.get("description") === "no") {
        score += riskPoints.description;
        warnings.push("Job description is unclear.");
    }

    // Check unknown answers
    const unknownAnswers = [
        formData.get("payment"),
        formData.get("email"),
        formData.get("salary"),
        formData.get("interview"),
        formData.get("description")
    ].filter(function (value) {
        return value === "unknown";
    }).length;

    if (unknownAnswers > 0) {
        warnings.push(
            "Some details are unknown. Verify them before trusting the offer; unknown answers do not add points to this score."
        );
    }

    // Display Risk Score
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

    // Check if all answers are unknown
    if (unknownAnswers === 5) {
        riskTitle.textContent = "Not enough information";
        riskMessage.textContent =
            "All answers are unknown. This score cannot tell you how risky the offer is.";
        riskScore.style.color = "#925006";
    }

    // Display Warnings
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

    // Show Result
    resultBox.hidden = false;

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// Reset Checker
resetBtn.addEventListener("click", function () {
    checkerForm.reset();

    resultBox.hidden = true;

    warningList.innerHTML = "";
    riskScore.textContent = "";
    linkResult.textContent = "";
});
