
let educationCount = 0;

function addEducation() {
    educationCount++;

    const container = document.getElementById("educationContainer");

    const box = document.createElement("div");
    box.className = "education-box";

    box.innerHTML = `
        <h3>Qualification ${educationCount}</h3>

        <input type="text" class="degree"
        placeholder="Qualification (e.g. B.A., D.El.Ed)">

        <input type="text" class="institute"
        placeholder="School / College Name">

        <div class="grid">
            <input type="text" class="year"
            placeholder="Passing Year">

            <input type="text" class="percentage"
            placeholder="Percentage / CGPA">
        </div>

        <button type="button" class="remove-btn"
        onclick="this.parentElement.remove()">
        Remove Qualification
        </button>
    `;

    container.appendChild(box);
}

function toggleExperience() {
    const status = document.querySelector(
        'input[name="workStatus"]:checked'
    ).value;

    document.getElementById("experienceFields")
        .classList.toggle("hidden", status !== "yes");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function getValue(id) {
    return escapeHTML(document.getElementById(id).value.trim());
}

function generateResume() {
    const name = getValue("fullName");

    if (!name) {
        alert("Please enter your full name.");
        return;
    }

    const mobile = getValue("mobile");
    const email = getValue("email");
    const address = getValue("address");
    const city = getValue("city");
    const linkedin = getValue("linkedin");
    const objective = getValue("objective");
    const skills = getValue("skills");
    const languages = getValue("languages");

    const educationBoxes = document.querySelectorAll(".education-box");

    let educationHTML = "";

    educationBoxes.forEach(box => {
        const degree = escapeHTML(box.querySelector(".degree").value.trim());
        const institute = escapeHTML(box.querySelector(".institute").value.trim());
        const year = escapeHTML(box.querySelector(".year").value.trim());
        const percentage = escapeHTML(box.querySelector(".percentage").value.trim());

        if (degree || institute || year || percentage) {
            educationHTML += `
                <p>
                <strong>${degree}</strong><br>
                ${institute}<br>
                ${year} ${percentage ? "| " + percentage : ""}
                </p><br>
            `;
        }
    });

    const workStatus = document.querySelector(
        'input[name="workStatus"]:checked'
    ).value;

    let experienceHTML = "";

    if (workStatus === "yes") {
        experienceHTML = `
        <div class="resume-section">
            <h3>Work Experience</h3>
            <p><strong>${getValue("company")}</strong></p>
            <p>${getValue("duration")}</p>
        </div>`;
    }

    const preview = document.getElementById("resumePreview");

    preview.innerHTML = `
        <div class="resume-heading">
            <h1>${name}</h1>
            <p>${mobile} | ${email}</p>
            <p>${address} ${city}</p>
            <p>${linkedin}</p>
        </div>

        <div class="resume-section">
            <h3>Career Objective</h3>
            <p>${objective}</p>
        </div>

        <div class="resume-section">
            <h3>Educational Qualification</h3>
            ${educationHTML || "<p>No qualification added.</p>"}
        </div>

        ${experienceHTML}

        <div class="resume-section">
            <h3>Skills</h3>
            <p>${skills}</p>
        </div>

        <div class="resume-section">
            <h3>Languages</h3>
            <p>${languages}</p>
        </div>
    `;

    preview.classList.add("show");

    document.getElementById("resumeActions")
        .classList.remove("hidden");

    preview.scrollIntoView({behavior: "smooth"});
}

function downloadResume() {
    window.print();
}

function editResume() {
    document.getElementById("resumePreview")
        .classList.remove("show");

    document.getElementById("resumeActions")
        .classList.add("hidden");

    document.querySelector(".form-card")
        .scrollIntoView({behavior: "smooth"});
}

// Add first education field automatically
addEducation();
