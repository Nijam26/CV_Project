const CV_STORAGE_KEYS = {
    data: "cvData-v2",
    photo: "cvPhoto-v2",
    appearance: "cvAppearance-v1"
};

const CV_PAGE_SETUP = {
    pdfMarginMm: 12.7,
    wordWidthTwips: 11906,
    wordHeightTwips: 16838,
    wordMarginTwips: 720,
    wordHeaderFooterTwips: 360
};

// Event delegation keeps photo uploads working after a saved CV is restored.
document.addEventListener("change", function (event) {
    if (!event.target || event.target.id !== "photoInput") {
        return;
    }

    const file = event.target.files && event.target.files[0];
    if (!file) {
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        const photo = document.getElementById("profilePhoto");
        if (photo) {
            photo.src = reader.result;
        }
        localStorage.setItem(CV_STORAGE_KEYS.photo, reader.result);
    };
    reader.readAsDataURL(file);
});

function uploadPhoto() {
    const input = document.getElementById("photoInput");
    if (input) {
        input.click();
    }
}

// Add a new skill badge.
function addSkill(button, type) {
    const skillName = prompt(`Enter new ${type} skill:`);
    if (!skillName || !skillName.trim()) {
        return;
    }

    const skillsContainer = button.previousElementSibling;
    if (!skillsContainer) {
        return;
    }

    const newBadge = document.createElement("span");
    newBadge.className = "badge";
    newBadge.contentEditable = "true";
    newBadge.textContent = skillName.trim();

    attachRemoveOnDoubleClick(newBadge, "Delete this skill?");

    skillsContainer.appendChild(newBadge);
    saveCV();
}

// Add a new language with its proficiency level.
function addLanguage() {
    const language = prompt("Enter the new language (e.g., Arabic):");
    if (!language || !language.trim()) {
        return;
    }

    const level = prompt(
        "Enter proficiency level (e.g., Native, Fluent, Conversational):",
        "Conversational"
    );
    if (!level || !level.trim()) {
        return;
    }

    const languageList = document.querySelector(".language-list");
    if (!languageList) {
        return;
    }

    const languageItem = document.createElement("div");
    languageItem.className = "language-item";

    const languageName = document.createElement("span");
    languageName.textContent = language.trim();

    const proficiency = document.createElement("strong");
    proficiency.textContent = level.trim();

    languageItem.append(languageName, proficiency);
    attachRemoveOnDoubleClick(languageItem, "Delete this language?");
    languageList.appendChild(languageItem);
    saveCV();
}

function addExperience(button) {
    const section = button.closest(".section");
    if (!section) {
        return;
    }

    const title = prompt("Enter job title (e.g., Store Supervisor):");
    if (!title || !title.trim()) {
        return;
    }

    const company = prompt(
        "Enter company and location (e.g., Azim Group, Chattogram). Leave blank if not needed:"
    );
    if (company === null) {
        return;
    }

    const dateRange = prompt(
        "Enter dates (e.g., July 2023 – Present). Leave blank if not needed:"
    );
    if (dateRange === null) {
        return;
    }

    const experience = document.createElement("div");
    experience.className = "timeline-item";

    const head = document.createElement("div");
    head.className = "timeline-head";

    const titleElement = document.createElement("strong");
    titleElement.textContent = title.trim();
    head.appendChild(titleElement);

    if (dateRange.trim()) {
        const dateElement = document.createElement("span");
        dateElement.className = "timeline-date";
        dateElement.textContent = dateRange.trim();
        head.appendChild(dateElement);
    }

    experience.appendChild(head);

    if (company.trim()) {
        const companyElement = document.createElement("p");
        companyElement.className = "timeline-org";
        companyElement.textContent = company.trim();
        experience.appendChild(companyElement);
    }

    const responsibilities = document.createElement("ul");
    responsibilities.className = "bullet-list";

    const placeholder = document.createElement("li");
    placeholder.textContent = "Add a responsibility or achievement...";
    responsibilities.appendChild(placeholder);
    experience.appendChild(responsibilities);

    section.insertBefore(experience, button);
    saveCV();
}

function addEducation(button) {
    const section = button.closest(".section");
    const educationList = section?.querySelector(".education-list");
    if (!educationList) {
        return;
    }

    const degree = prompt("Enter degree or program (e.g., MBA in Accounting):");
    if (!degree || !degree.trim()) {
        return;
    }

    const detail = prompt(
        "Enter institution and result (e.g., National University · GPA 3.5). Leave blank if not needed:"
    );
    if (detail === null) {
        return;
    }

    const educationItem = document.createElement("div");
    educationItem.className = "education-item";

    const degreeElement = document.createElement("strong");
    degreeElement.textContent = degree.trim();
    educationItem.appendChild(degreeElement);

    if (detail.trim()) {
        const detailElement = document.createElement("span");
        detailElement.textContent = detail.trim();
        educationItem.appendChild(detailElement);
    }

    educationList.appendChild(educationItem);
    saveCV();
}

function addProject(button) {
    const section = button.closest(".section");
    const bulletList = section?.querySelector(".bullet-list");
    if (!bulletList) {
        return;
    }

    const itemText = prompt("Enter a project or volunteering item:");
    if (!itemText || !itemText.trim()) {
        return;
    }

    const item = document.createElement("li");
    item.textContent = itemText.trim();
    bulletList.appendChild(item);
    saveCV();
}

function addCertification(button) {
    const section = button.closest(".section");
    const certificationList = section?.querySelector(".sidebar-list");
    if (!certificationList) {
        return;
    }

    const itemText = prompt("Enter a certification or training item (e.g., Certificate Name – Provider):");
    if (!itemText || !itemText.trim()) {
        return;
    }

    const item = document.createElement("li");
    item.textContent = itemText.trim();
    certificationList.appendChild(item);
    saveCV();
}

function attachRemoveOnDoubleClick(element, confirmationMessage) {
    element.ondblclick = function () {
        if (confirm(confirmationMessage)) {
            this.remove();
            saveCV();
        }
    };
}

// Add a new editable section before the footer.
function addNewSection() {
    const sectionTitle = prompt("Enter section title (e.g., 'Awards', 'Publications'):");
    if (!sectionTitle || !sectionTitle.trim()) {
        return;
    }

    const newSection = document.createElement("section");
    newSection.className = "section";
    newSection.contentEditable = "true";

    const heading = document.createElement("h2");
    heading.textContent = sectionTitle.trim();

    const bulletList = document.createElement("ul");
    bulletList.className = "bullet-list";

    const firstItem = document.createElement("li");
    firstItem.textContent = "Add your first bullet point...";
    bulletList.appendChild(firstItem);

    newSection.append(heading, bulletList);

    const footer = document.querySelector(".footer");
    if (!footer) {
        return;
    }

    footer.parentNode.insertBefore(newSection, footer);
    saveCV();
}

function saveCV() {
    const cv = document.getElementById("cv");
    if (!cv) {
        return;
    }

    localStorage.setItem(CV_STORAGE_KEYS.data, cv.innerHTML);
    alert("CV saved successfully!");
}

function resetCV() {
    if (confirm("Are you sure you want to reset? This will clear your saved CV and photo.")) {
        ["cvData", "cvPhoto", CV_STORAGE_KEYS.data, CV_STORAGE_KEYS.photo].forEach((key) => {
            localStorage.removeItem(key);
        });
        location.reload();
    }
}

function loadCV() {
    const cv = document.getElementById("cv");
    const savedCV = localStorage.getItem(CV_STORAGE_KEYS.data);
    if (!cv || !savedCV) {
        return;
    }

    cv.innerHTML = savedCV;
    ensureLanguageButton();
    ensureSectionAddButtons();
    reattachEventListeners();
}

function createAddButton(onclick, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-item-btn";
    button.contentEditable = "false";
    button.setAttribute("onclick", onclick);
    button.textContent = label;
    return button;
}

function ensureLanguageButton() {
    const languageList = document.querySelector(".language-list");
    if (!languageList) {
        return;
    }

    const existingButton = languageList.parentElement.querySelector('button[onclick="addLanguage()"]');
    if (existingButton) {
        return;
    }

    const addButton = createAddButton("addLanguage()", "+ Add Language");
    languageList.insertAdjacentElement("afterend", addButton);
}

function ensureSectionAddButtons() {
    const cv = document.getElementById("cv");
    if (!cv) {
        return;
    }

    cv.querySelectorAll(".section").forEach((section) => {
        const hasTimelineItem = Boolean(section.querySelector(".timeline-item"));
        if (hasTimelineItem && !section.querySelector('button[onclick="addExperience(this)"]')) {
            section.appendChild(createAddButton("addExperience(this)", "+ Add Experience"));
        }

        const educationList = section.querySelector(".education-list");
        if (educationList && !section.querySelector('button[onclick="addEducation(this)"]')) {
            educationList.insertAdjacentElement(
                "afterend",
                createAddButton("addEducation(this)", "+ Add Education")
            );
        }

        const sidebarList = section.querySelector(".sidebar-list");
        if (sidebarList && !section.querySelector('button[onclick="addCertification(this)"]')) {
            sidebarList.insertAdjacentElement(
                "afterend",
                createAddButton("addCertification(this)", "+ Add Certification")
            );
        }
    });

    const projectsSection = Array.from(cv.querySelectorAll(".main-column > .section")).find(
        (section) => cleanText(section.querySelector("h2")?.textContent).toLowerCase() === "projects & volunteering"
    );

    if (projectsSection && !projectsSection.querySelector('button[onclick="addProject(this)"]')) {
        const bulletList = projectsSection.querySelector(".bullet-list");
        if (bulletList) {
            bulletList.insertAdjacentElement(
                "afterend",
                createAddButton("addProject(this)", "+ Add Project / Volunteering")
            );
        }
    }
}

function reattachEventListeners() {
    const photoFrame = document.querySelector(".photo-frame");
    if (photoFrame) {
        photoFrame.onclick = uploadPhoto;
    }

    attachRemovalHandlers();
}

function attachRemovalHandlers() {
    document.querySelectorAll(".badge").forEach((badge) => {
        attachRemoveOnDoubleClick(badge, "Delete this skill?");
    });

    document.querySelectorAll(".language-item").forEach((languageItem) => {
        attachRemoveOnDoubleClick(languageItem, "Delete this language?");
    });
}

function downloadPDF() {
    const cv = document.getElementById("cv");
    if (!cv || typeof html2pdf === "undefined") {
        alert("The PDF library is still loading. Please try again in a moment.");
        return;
    }

    const opt = {
        margin: CV_PAGE_SETUP.pdfMarginMm,
        filename: "MD_Sakhawat_Hossain_CV.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: {
            mode: ["css", "legacy"],
            avoid: [".header", ".section", ".timeline-item", ".education-item", ".footer"]
        }
    };

    cv.classList.add("is-exporting");
    Promise.resolve(html2pdf().set(opt).from(cv).save())
        .catch((error) => {
            console.error(error);
            alert("Could not create the PDF.");
        })
        .finally(() => cv.classList.remove("is-exporting"));
}

const WORD_FONT = "'Segoe UI', Arial, sans-serif";
const WORD_MAIN_HEADING_STYLE = `margin:0 0 6px 0; padding:0 0 3px 0; border-bottom:1px solid #e1e9f0; font-family:${WORD_FONT}; font-size:12pt; line-height:1.2; font-weight:bold; color:#0a2034; page-break-after:avoid;`;
const WORD_SIDEBAR_HEADING_STYLE = `margin:0 0 5px 0; font-family:${WORD_FONT}; font-size:8.5pt; line-height:1.2; font-weight:bold; color:#0b5c57; letter-spacing:0.5pt; page-break-after:avoid;`;

function cleanText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
}

function escapeWordHtml(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getProfilePhotoDataUrl() {
    const photo = document.getElementById("profilePhoto");
    if (!photo) {
        return "";
    }

    const source = photo.currentSrc || photo.src;
    if (source && source.startsWith("data:")) {
        return source;
    }

    if (photo.complete && photo.naturalWidth) {
        try {
            const canvas = document.createElement("canvas");
            canvas.width = photo.naturalWidth;
            canvas.height = photo.naturalHeight;

            const context = canvas.getContext("2d");
            context.drawImage(photo, 0, 0);
            return canvas.toDataURL("image/jpeg", 0.92);
        } catch (error) {
            console.error("Could not prepare the profile photo for Word export.", error);
        }
    }

    return "";
}

function buildWordMainHeading(title) {
    return `<h2 style="${WORD_MAIN_HEADING_STYLE}"><span style="color:#0f766e; font-weight:bold;">|</span>&nbsp;${escapeWordHtml(title)}</h2>`;
}

function buildWordSidebarHeading(title) {
    return `<h3 style="${WORD_SIDEBAR_HEADING_STYLE}"><span style="color:#0f766e;">&mdash;</span>&nbsp;${escapeWordHtml(title.toUpperCase())}</h3>`;
}

function buildWordBulletList(items, fontSize = "9pt") {
    const listItems = Array.from(items)
        .map((item) => cleanText(item.textContent))
        .filter(Boolean);

    if (!listItems.length) {
        return "";
    }

    return `<ul style="margin:2px 0 0 0; padding-left:16px;">${listItems.map((text) => `<li style="margin:0 0 3px 0; font-family:${WORD_FONT}; font-size:${fontSize}; line-height:1.35; color:#3e5267;">${escapeWordHtml(text)}</li>`).join("")}</ul>`;
}

function buildWordSidebarHtml(cv) {
    return Array.from(cv.querySelectorAll(".sidebar > .section")).map((section) => {
        const heading = cleanText(section.querySelector("h2")?.textContent);
        const skillBadges = Array.from(section.querySelectorAll(".skills-container .badge"));
        const languageItems = Array.from(section.querySelectorAll(".language-item"));
        const listItems = Array.from(section.querySelectorAll("li"));
        let content = "";

        if (skillBadges.length) {
            content = skillBadges
                .map((badge) => cleanText(badge.textContent))
                .filter(Boolean)
                .map((label) => `<span style="display:inline-block; margin:0 3px 4px 0; padding:2px 6px; border:1px solid #d6e6e4; background-color:#ffffff; color:#23495a; font-family:${WORD_FONT}; font-size:8pt;">${escapeWordHtml(label)}</span>`)
                .join(" ");
        } else if (languageItems.length) {
            content = `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${languageItems.map((item) => {
                const language = cleanText(item.querySelector("span")?.textContent);
                const level = cleanText(item.querySelector("strong")?.textContent);
                return `<tr>
                    <td style="padding:2px 0; font-family:${WORD_FONT}; font-size:8.5pt; color:#12263d;">${escapeWordHtml(language)}</td>
                    <td align="right" style="padding:2px 0;"><span style="background-color:#e7f4f2; color:#0b5c57; font-family:${WORD_FONT}; font-size:7.5pt; padding:2px 5px;">${escapeWordHtml(level)}</span></td>
                </tr>`;
            }).join("")}</table>`;
        } else if (listItems.length) {
            content = buildWordBulletList(listItems, "8.5pt");
        } else {
            const paragraphs = Array.from(section.querySelectorAll("p"))
                .map((paragraph) => cleanText(paragraph.textContent))
                .filter(Boolean);
            content = paragraphs.map((text) => `<p style="margin:0 0 4px 0; font-family:${WORD_FONT}; font-size:8.5pt; line-height:1.4; color:#3e5267;">${escapeWordHtml(text)}</p>`).join("");
        }

        return `<div style="page-break-inside:avoid; margin:0 0 12px 0;">
            ${heading ? buildWordSidebarHeading(heading) : ""}
            ${content}
        </div>`;
    }).join("");
}

function buildWordMainHtml(cv) {
    return Array.from(cv.querySelectorAll(".main-column > .section")).map((section) => {
        const heading = cleanText(section.querySelector("h2")?.textContent);
        const headingHtml = heading ? buildWordMainHeading(heading) : "";

        if (section.classList.contains("section--summary")) {
            const summary = cleanText(section.querySelector("p")?.textContent);
            return `<div style="page-break-inside:avoid; margin:0 0 12px 0;">
                <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                    <tr>
                        <td width="4" bgcolor="#0f766e" style="width:4px; background-color:#0f766e;"></td>
                        <td bgcolor="#f2faf8" style="background-color:#f2faf8; padding:10px 12px;">
                            ${headingHtml}
                            <p style="margin:0; font-family:${WORD_FONT}; font-size:9pt; line-height:1.45; color:#3e5267;">${escapeWordHtml(summary)}</p>
                        </td>
                    </tr>
                </table>
            </div>`;
        }

        if (section.querySelector(".timeline-item")) {
            const experienceHtml = Array.from(section.querySelectorAll(".timeline-item")).map((item) => {
                const title = cleanText(item.querySelector(".timeline-head strong")?.textContent);
                const date = cleanText(item.querySelector(".timeline-date")?.textContent);
                const company = cleanText(item.querySelector(".timeline-org")?.textContent);
                const bullets = buildWordBulletList(item.querySelectorAll(".bullet-list > li"), "9pt");

                return `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin:0 0 10px 0; page-break-inside:avoid;">
                    <tr>
                        <td width="3" bgcolor="#0f766e" style="width:3px; background-color:#0f766e;"></td>
                        <td style="padding-left:10px;">
                            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                                <tr>
                                    <td style="font-family:${WORD_FONT}; font-size:10pt; font-weight:bold; color:#12263d;">${escapeWordHtml(title)}</td>
                                    ${date ? `<td align="right" style="white-space:nowrap;"><span style="background-color:#e7f4f2; color:#0b5c57; font-family:${WORD_FONT}; font-size:8pt; padding:2px 6px;">${escapeWordHtml(date)}</span></td>` : ""}
                                </tr>
                            </table>
                            ${company ? `<p style="margin:2px 0 5px 0; font-family:${WORD_FONT}; font-size:8.5pt; font-weight:bold; color:#5f7286;">${escapeWordHtml(company)}</p>` : ""}
                            ${bullets}
                        </td>
                    </tr>
                </table>`;
            }).join("");

            return `<div style="page-break-inside:avoid; margin:0 0 12px 0;">${headingHtml}${experienceHtml}</div>`;
        }

        if (section.querySelector(".education-list")) {
            const educationHtml = `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${Array.from(section.querySelectorAll(".education-item")).map((item, index) => {
                const degree = cleanText(item.querySelector("strong")?.textContent);
                const detail = cleanText(item.querySelector("span")?.textContent);

                return `<tr>
                    <td width="2" bgcolor="#cfe5e1" style="width:2px; background-color:#cfe5e1;"></td>
                    <td style="padding:${index === 0 ? "0" : "4px"} 0 6px 8px;">
                        <p style="margin:0; font-family:${WORD_FONT}; font-size:9pt; font-weight:bold; color:#12263d;">${escapeWordHtml(degree)}</p>
                        ${detail ? `<p style="margin:1px 0 0 0; font-family:${WORD_FONT}; font-size:8.5pt; color:#5f7286;">${escapeWordHtml(detail)}</p>` : ""}
                    </td>
                </tr>`;
            }).join("")}</table>`;

            return `<div style="page-break-inside:avoid; margin:0 0 12px 0;">${headingHtml}${educationHtml}</div>`;
        }

        const bullets = buildWordBulletList(section.querySelectorAll(".bullet-list > li"), "9pt");
        const paragraphs = Array.from(section.children)
            .filter((child) => child.tagName === "P")
            .map((paragraph) => cleanText(paragraph.textContent))
            .filter(Boolean)
            .map((text) => `<p style="margin:0 0 5px 0; font-family:${WORD_FONT}; font-size:9pt; line-height:1.45; color:#3e5267;">${escapeWordHtml(text)}</p>`)
            .join("");

        let fallbackText = "";
        if (!bullets && !paragraphs) {
            fallbackText = cleanText(section.textContent.replace(heading, ""));
        }

        return `<div style="page-break-inside:avoid; margin:0 0 12px 0;">
            ${headingHtml}
            ${paragraphs}
            ${bullets}
            ${fallbackText ? `<p style="margin:0; font-family:${WORD_FONT}; font-size:9pt; line-height:1.45; color:#3e5267;">${escapeWordHtml(fallbackText)}</p>` : ""}
        </div>`;
    }).join("");
}

function buildWordHeader(cv) {
    const eyebrow = cleanText(cv.querySelector(".header .eyebrow")?.textContent) || "Curriculum Vitae";
    const name = cleanText(cv.querySelector(".header h1")?.textContent) || "Your Name";
    const role = cleanText(cv.querySelector(".header h3")?.textContent);
    const contacts = Array.from(cv.querySelectorAll(".header .contact-item"))
        .map((item) => cleanText(item.textContent))
        .filter(Boolean);
    const photo = getProfilePhotoDataUrl();

    const contactsHtml = contacts.length
        ? `<p style="margin:9px 0 0 0; font-family:${WORD_FONT}; font-size:8.5pt; line-height:1.5; color:#e8f0f7;">${contacts.map((item) => `<span style="color:#e8f0f7;">${escapeWordHtml(item)}</span>`).join('<span style="color:#7dd3c8;">&nbsp;&nbsp;&bull;&nbsp;&nbsp;</span>')}</p>`
        : "";
    const photoCell = photo
        ? `<td width="27%" valign="middle" align="center" bgcolor="#0d4d52" style="width:27%; background-color:#0d4d52; padding:18px 16px; text-align:center;"><img src="${escapeWordHtml(photo)}" width="120" height="120" alt="Profile Photo" style="display:block; width:120px; height:120px; border:3px solid #ffffff; margin:0 auto;" /></td>`
        : `<td width="27%" valign="top" bgcolor="#0d4d52" style="width:27%; background-color:#0d4d52;">&nbsp;</td>`;

    return `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; page-break-inside:avoid; background-color:#0a2034;">
        <tr>
            <td width="73%" valign="top" bgcolor="#0a2034" style="width:73%; background-color:#0a2034; padding:22px 24px; color:#ffffff;">
                <p style="margin:0 0 7px 0; font-family:${WORD_FONT}; font-size:8pt; font-weight:bold; letter-spacing:1.2pt; color:#e0b568;">${escapeWordHtml(eyebrow.toUpperCase())}</p>
                <h1 style="margin:0; font-family:${WORD_FONT}; font-size:26pt; line-height:1.05; font-weight:bold; color:#ffffff;">${escapeWordHtml(name)}</h1>
                ${role ? `<p style="margin:7px 0 0 0; font-family:${WORD_FONT}; font-size:11pt; color:#d6e5f2;"><span style="color:#e0b568;">&mdash;</span>&nbsp;${escapeWordHtml(role)}</p>` : ""}
                ${contactsHtml}
            </td>
            ${photoCell}
        </tr>
    </table>`;
}

function buildWordHtml() {
    const cv = document.getElementById("cv");
    if (!cv) {
        return "";
    }

    const headerHtml = buildWordHeader(cv);
    const sidebarHtml = buildWordSidebarHtml(cv);
    const mainHtml = buildWordMainHtml(cv);
    const footer = cleanText(cv.querySelector(".footer")?.textContent);
    const footerHtml = footer
        ? `<p style="margin:14px 0 0 0; padding-top:8px; border-top:1px solid #e1e9f0; text-align:center; font-family:${WORD_FONT}; font-size:8pt; color:#5f7286; page-break-inside:avoid;">${escapeWordHtml(footer)}</p>`
        : "";
    const documentTitle = cleanText(cv.querySelector(".header h1")?.textContent) || "CV";

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeWordHtml(documentTitle)} - CV</title>
<style>
    body { margin:0; padding:0; font-family:${WORD_FONT}; font-size:10pt; color:#12263d; }
    p { margin:0; }
    h1, h2, h3 { margin:0; }
    table { border-collapse:collapse; }
    td { vertical-align:top; }
    ul { margin:0; padding-left:16px; }
    li { margin:0 0 2px 0; }
</style>
</head>
<body>
${headerHtml}
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; page-break-inside:auto; background-color:#ffffff;">
    <tr>
        <td width="30%" valign="top" bgcolor="#f5f8fb" style="width:30%; background-color:#f5f8fb; padding:16px 14px; border-right:1px solid #e1e9f0;">
            ${sidebarHtml || "&nbsp;"}
        </td>
        <td width="70%" valign="top" style="width:70%; padding:18px 18px 12px 20px;">
            ${mainHtml || "&nbsp;"}
            ${footerHtml}
        </td>
    </tr>
</table>
</body>
</html>`;
}

async function applyWordA4PageSetup(blob) {
    if (typeof JSZip === "undefined") {
        throw new Error("JSZip is not available.");
    }

    const zip = await JSZip.loadAsync(await blob.arrayBuffer());
    const documentFile = zip.file("word/document.xml");
    if (!documentFile) {
        throw new Error("The Word document contents are missing.");
    }

    let documentXml = await documentFile.async("string");
    const pageSizeTag = `<w:pgSz w:w="${CV_PAGE_SETUP.wordWidthTwips}" w:h="${CV_PAGE_SETUP.wordHeightTwips}" w:orient="portrait" />`;

    if (/<w:pgSz\b[^>]*\/>/i.test(documentXml)) {
        documentXml = documentXml.replace(/<w:pgSz\b[^>]*\/>/i, pageSizeTag);
    } else {
        documentXml = documentXml.replace(/<w:pgMar\b/i, `${pageSizeTag}\n      <w:pgMar`);
    }

    zip.file("word/document.xml", documentXml);
    return zip.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
}

async function downloadWord() {
    if (typeof htmlDocx === "undefined" || typeof saveAs === "undefined" || typeof JSZip === "undefined") {
        alert("The Word export libraries are still loading. Please try again in a moment.");
        return;
    }

    try {
        const html = applyWordPalette(buildWordHtml(), getActivePalette());
        const rawBlob = htmlDocx.asBlob(html, {
            orientation: "portrait",
            margins: {
                top: CV_PAGE_SETUP.wordMarginTwips,
                right: CV_PAGE_SETUP.wordMarginTwips,
                bottom: CV_PAGE_SETUP.wordMarginTwips,
                left: CV_PAGE_SETUP.wordMarginTwips,
                header: CV_PAGE_SETUP.wordHeaderFooterTwips,
                footer: CV_PAGE_SETUP.wordHeaderFooterTwips
            }
        });
        const a4Blob = await applyWordA4PageSetup(rawBlob);
        saveAs(a4Blob, "MD_Sakhawat_Hossain_CV.docx");
    } catch (error) {
        console.error("Could not create the Word document.", error);
        alert("Could not create the Word document.");
    }
}

function convertImageToBase64(img) {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);

    const dataURL = canvas.toDataURL("image/jpeg");
    img.src = dataURL;

    localStorage.setItem(CV_STORAGE_KEYS.photo, dataURL);
}

/* ==========================================================================
   Appearance: themes, canvas backgrounds and custom colours
   ========================================================================== */

const THEME_SOURCES = {
    slate: {
        name: "Executive Slate",
        deep: "#0a2034",
        navy: "#123a58",
        accent: "#0f766e",
        accentStrong: "#0b5c57",
        accentSoft: "#e7f4f2",
        accentBright: "#7dd3c8",
        accentBorder: "#d6e6e4",
        badgeText: "#23495a",
        gold: "#e0b568",
        sidebarBg: "#f5f8fb",
        bgTop: "#f4f8fb",
        bgBottom: "#e5edf5",
        ink: "#12263d",
        inkSoft: "#3e5267",
        muted: "#5f7286",
        line: "#e1e9f0",
        lineSoft: "#edf2f7",
        headerStart: "#071c2f",
        headerMid: "#0d2f49",
        headerEnd: "#0c5757",
        headerGlow: "rgba(38, 166, 154, 0.36)"
    },
    sapphire: {
        name: "Midnight Sapphire",
        deep: "#071a33",
        navy: "#153b6b",
        accent: "#2563eb",
        gold: "#d9b36a",
        sidebarBg: "#f5f7fc",
        bgTop: "#f4f7fc",
        bgBottom: "#e6edf7",
        ink: "#10213b",
        inkSoft: "#3a4d69",
        muted: "#5e6f8a",
        line: "#e0e7f2",
        lineSoft: "#edf1f8",
        headerStart: "#06152b",
        headerMid: "#0d2a4f",
        headerEnd: "#1a4b8a"
    },
    forest: {
        name: "Forest Atelier",
        deep: "#0b2119",
        navy: "#194433",
        accent: "#2f855a",
        gold: "#d4b36a",
        sidebarBg: "#f4f8f5",
        bgTop: "#f4f8f4",
        bgBottom: "#e5eee7",
        ink: "#14271f",
        inkSoft: "#3b5246",
        muted: "#5f7468",
        line: "#e0e9e2",
        lineSoft: "#edf3ee",
        headerStart: "#071a12",
        headerMid: "#113022",
        headerEnd: "#1d5b3c"
    },
    burgundy: {
        name: "Burgundy Editorial",
        deep: "#2a0f1b",
        navy: "#5a1f34",
        accent: "#9d2f4f",
        gold: "#d9b26b",
        sidebarBg: "#faf5f6",
        bgTop: "#faf5f6",
        bgBottom: "#f0e4e8",
        ink: "#2a1820",
        inkSoft: "#5a4048",
        muted: "#7c626b",
        line: "#eee1e5",
        lineSoft: "#f7eff2",
        headerStart: "#1e0a12",
        headerMid: "#3a1323",
        headerEnd: "#6a1f38"
    },
    graphite: {
        name: "Graphite & Gold",
        deep: "#191b20",
        navy: "#343a44",
        accent: "#b7791f",
        gold: "#e0b568",
        sidebarBg: "#f7f7f7",
        bgTop: "#f7f7f8",
        bgBottom: "#eceef1",
        ink: "#1f232a",
        inkSoft: "#484f59",
        muted: "#6b727d",
        line: "#e4e6ea",
        lineSoft: "#f0f1f3",
        headerStart: "#111317",
        headerMid: "#22262d",
        headerEnd: "#4b3a22"
    },
    plum: {
        name: "Plum Noir",
        deep: "#1d1230",
        navy: "#4b2a63",
        accent: "#7c3aed",
        gold: "#d9b26b",
        sidebarBg: "#f9f6fc",
        bgTop: "#f8f5fc",
        bgBottom: "#ece5f5",
        ink: "#241a34",
        inkSoft: "#51445f",
        muted: "#75668a",
        line: "#e9e1f2",
        lineSoft: "#f4f0f9",
        headerStart: "#140a20",
        headerMid: "#2a163f",
        headerEnd: "#52248a"
    }
};

const PAGE_BACKGROUNDS = [
    { id: "aurora", name: "Soft Aurora", sample: "#e5edf5" },
    { id: "mist", name: "Cool Mist", sample: "#e8eef4" },
    { id: "sand", name: "Warm Sand", sample: "#eee1d0" },
    { id: "ivory", name: "Ivory Paper", sample: "#ece5d9" },
    { id: "graphite", name: "Night Graphite", sample: "#0b121a" }
];

const PAGE_BACKGROUND_IDS = PAGE_BACKGROUNDS.map((background) => background.id);
const DEFAULT_APPEARANCE = {
    theme: "slate",
    pageBg: "aurora",
    customAccent: null,
    customBackground: null
};

let activePalette = null;
let currentAppearance = { ...DEFAULT_APPEARANCE };

function clampChannel(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
}

function normalizeHexColor(value) {
    if (typeof value !== "string") {
        return null;
    }

    const candidate = value.trim();
    if (/^#[0-9a-f]{6}$/i.test(candidate)) {
        return candidate.toLowerCase();
    }
    if (/^#[0-9a-f]{3}$/i.test(candidate)) {
        return "#" + candidate.slice(1).split("").map((char) => char + char).join("").toLowerCase();
    }
    return null;
}

function hexToRgb(value) {
    const hex = normalizeHexColor(value) || "#000000";
    const number = parseInt(hex.slice(1), 16);
    return {
        r: (number >> 16) & 255,
        g: (number >> 8) & 255,
        b: number & 255
    };
}

function rgbToHex(r, g, b) {
    return "#" + [r, g, b]
        .map((value) => clampChannel(value).toString(16).padStart(2, "0"))
        .join("");
}

function rgbString(value) {
    const color = hexToRgb(value);
    return `${color.r}, ${color.g}, ${color.b}`;
}

function rgbaFromHex(value, alpha) {
    const color = hexToRgb(value);
    return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function mixHex(colorA, colorB, weightB) {
    const first = hexToRgb(colorA);
    const second = hexToRgb(colorB);
    const weight = Math.max(0, Math.min(1, weightB));
    return rgbToHex(
        first.r * (1 - weight) + second.r * weight,
        first.g * (1 - weight) + second.g * weight,
        first.b * (1 - weight) + second.b * weight
    );
}

function darkenHex(value, amount) {
    return mixHex(value, "#000000", amount);
}

function relativeLuminance(value) {
    const color = hexToRgb(value);
    const channels = [color.r, color.g, color.b].map((channel) => {
        const normalized = channel / 255;
        return normalized <= 0.04045
            ? normalized / 12.92
            : Math.pow((normalized + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function ensureReadableAccent(value) {
    let amount = 0.18;
    let result = darkenHex(value, amount);
    while (relativeLuminance(result) > 0.1 && amount < 0.85) {
        amount += 0.04;
        result = darkenHex(value, amount);
    }
    return result;
}

function buildTheme(id, source) {
    const accent = normalizeHexColor(source.accent) || "#0f766e";
    const accentStrong = normalizeHexColor(source.accentStrong) || ensureReadableAccent(accent);
    const accentSoft = normalizeHexColor(source.accentSoft) || mixHex(accent, "#ffffff", 0.9);
    const accentBright = normalizeHexColor(source.accentBright) || mixHex(accent, "#ffffff", 0.58);
    const accentBorder = normalizeHexColor(source.accentBorder) || mixHex(accent, "#ffffff", 0.82);
    const badgeText = normalizeHexColor(source.badgeText) || accentStrong;
    const headerGlow = source.headerGlow || rgbaFromHex(accentBright, 0.36);

    return {
        id,
        name: source.name,
        swatch: {
            deep: normalizeHexColor(source.deep),
            accent,
            gold: normalizeHexColor(source.gold)
        },
        tokens: {
            deep: normalizeHexColor(source.deep),
            navy: normalizeHexColor(source.navy),
            accent,
            accentStrong,
            accentSoft,
            accentBright,
            accentBorder,
            badgeText,
            gold: normalizeHexColor(source.gold),
            sidebarBg: normalizeHexColor(source.sidebarBg),
            bgTop: normalizeHexColor(source.bgTop),
            bgBottom: normalizeHexColor(source.bgBottom),
            ink: normalizeHexColor(source.ink),
            inkSoft: normalizeHexColor(source.inkSoft),
            muted: normalizeHexColor(source.muted),
            line: normalizeHexColor(source.line),
            lineSoft: normalizeHexColor(source.lineSoft),
            headerStart: normalizeHexColor(source.headerStart),
            headerMid: normalizeHexColor(source.headerMid),
            headerEnd: normalizeHexColor(source.headerEnd),
            headerGlow,
            accentRgb: rgbString(accent),
            navyRgb: rgbString(source.navy),
            deepRgb: rgbString(source.deep),
            goldRgb: rgbString(source.gold)
        }
    };
}

const THEMES = {};
Object.entries(THEME_SOURCES).forEach(([id, source]) => {
    THEMES[id] = buildTheme(id, source);
});

function withCustomAccent(palette, customAccent) {
    const accent = normalizeHexColor(customAccent);
    if (!accent) {
        return palette;
    }

    const accentStrong = ensureReadableAccent(accent);
    const accentSoft = mixHex(accent, "#ffffff", 0.9);
    const accentBright = mixHex(accent, "#ffffff", 0.58);
    const accentBorder = mixHex(accent, "#ffffff", 0.82);

    return {
        ...palette,
        tokens: {
            ...palette.tokens,
            accent,
            accentStrong,
            accentSoft,
            accentBright,
            accentBorder,
            badgeText: accentStrong,
            accentRgb: rgbString(accent),
            headerEnd: accentStrong,
            headerGlow: rgbaFromHex(accentBright, 0.36)
        }
    };
}

function getActivePalette() {
    if (!activePalette) {
        const base = THEMES[currentAppearance.theme] || THEMES.slate;
        activePalette = currentAppearance.customAccent
            ? withCustomAccent(base, currentAppearance.customAccent)
            : base;
    }
    return activePalette;
}

function tokenToCssVariable(key) {
    return `--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

function applyPaletteToRoot(palette) {
    const root = document.documentElement;
    Object.entries(palette.tokens).forEach(([key, value]) => {
        if (value) {
            root.style.setProperty(tokenToCssVariable(key), String(value));
        }
    });
    root.dataset.theme = palette.id;

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", palette.tokens.deep);
    }
}

function buildCustomPageBackground(color) {
    const normalized = normalizeHexColor(color) || "#e5edf5";
    return `radial-gradient(900px 520px at 8% -8%, rgba(var(--accent-rgb), 0.16), transparent 65%), linear-gradient(180deg, ${normalized} 0%, ${darkenHex(normalized, 0.08)} 100%)`;
}

function pageNoteColorFor(color) {
    const normalized = normalizeHexColor(color) || "#e5edf5";
    return relativeLuminance(normalized) < 0.35 ? "#d6e2ef" : "#50647a";
}

function applyPageBackground() {
    const root = document.documentElement;
    if (currentAppearance.pageBg === "custom" && currentAppearance.customBackground) {
        root.dataset.pageBg = "custom";
        root.style.setProperty("--page-bg", buildCustomPageBackground(currentAppearance.customBackground));
        root.style.setProperty("--page-note-color", pageNoteColorFor(currentAppearance.customBackground));
        return;
    }

    const preset = PAGE_BACKGROUNDS.find((background) => background.id === currentAppearance.pageBg) || PAGE_BACKGROUNDS[0];
    currentAppearance.pageBg = preset.id;
    root.dataset.pageBg = preset.id;
    root.style.removeProperty("--page-bg");
    root.style.removeProperty("--page-note-color");
}

function applyAppearance() {
    const base = THEMES[currentAppearance.theme] || THEMES.slate;
    currentAppearance.theme = base.id;

    const palette = currentAppearance.customAccent
        ? withCustomAccent(base, currentAppearance.customAccent)
        : base;

    activePalette = palette;
    applyPaletteToRoot(palette);
    applyPageBackground();
    syncAppearanceControls();
}

function renderAppearanceOptions() {
    const themeGrid = document.getElementById("themeGrid");
    const backgroundGrid = document.getElementById("backgroundGrid");
    if (!themeGrid || !backgroundGrid) {
        return;
    }

    themeGrid.replaceChildren(...Object.values(THEMES).map((theme) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "theme-option";
        button.dataset.theme = theme.id;
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => selectTheme(theme.id));

        const swatch = document.createElement("span");
        swatch.className = "theme-swatch";
        swatch.setAttribute("aria-hidden", "true");

        [theme.swatch.deep, theme.swatch.accent, theme.swatch.gold].forEach((color) => {
            const segment = document.createElement("span");
            segment.style.background = color;
            swatch.appendChild(segment);
        });

        const name = document.createElement("span");
        name.className = "theme-name";
        name.textContent = theme.name;
        button.append(swatch, name);
        return button;
    }));

    backgroundGrid.replaceChildren(...PAGE_BACKGROUNDS.map((background) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "background-option";
        button.dataset.pageBg = background.id;
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => selectPageBackground(background.id));

        const swatch = document.createElement("span");
        swatch.className = `background-swatch background-swatch--${background.id}`;
        swatch.setAttribute("aria-hidden", "true");

        const name = document.createElement("span");
        name.textContent = background.name;
        button.append(swatch, name);
        return button;
    }));
}

function syncAppearanceControls() {
    document.querySelectorAll(".theme-option").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.theme === currentAppearance.theme));
    });

    document.querySelectorAll(".background-option").forEach((button) => {
        button.setAttribute("aria-pressed", String(currentAppearance.pageBg === button.dataset.pageBg));
    });

    const accentInput = document.getElementById("customAccent");
    const accentValue = document.getElementById("customAccentValue");
    const resetAccentButton = document.getElementById("resetAccentButton");
    if (accentInput && accentValue && activePalette) {
        const accent = currentAppearance.customAccent || activePalette.tokens.accent;
        accentInput.value = accent;
        accentValue.textContent = accent;
        if (resetAccentButton) {
            resetAccentButton.disabled = !currentAppearance.customAccent;
        }
    }

    const backgroundInput = document.getElementById("customBackground");
    const backgroundValue = document.getElementById("customBackgroundValue");
    if (backgroundInput && backgroundValue) {
        const activeBackground = PAGE_BACKGROUNDS.find((background) => background.id === currentAppearance.pageBg);
        const background = currentAppearance.pageBg === "custom" && currentAppearance.customBackground
            ? currentAppearance.customBackground
            : activeBackground?.sample || PAGE_BACKGROUNDS[0].sample;
        backgroundInput.value = background;
        backgroundValue.textContent = background;
    }
}

function loadAppearanceSetting() {
    currentAppearance = { ...DEFAULT_APPEARANCE };

    try {
        const saved = localStorage.getItem(CV_STORAGE_KEYS.appearance);
        if (!saved) {
            return;
        }

        const stored = JSON.parse(saved);
        if (!stored || typeof stored !== "object") {
            return;
        }

        if (typeof stored.theme === "string" && THEMES[stored.theme]) {
            currentAppearance.theme = stored.theme;
        }

        const customAccent = normalizeHexColor(stored.customAccent);
        if (customAccent) {
            currentAppearance.customAccent = customAccent;
        }

        if (stored.pageBg === "custom") {
            const customBackground = normalizeHexColor(stored.customBackground);
            if (customBackground) {
                currentAppearance.pageBg = "custom";
                currentAppearance.customBackground = customBackground;
            }
        } else if (PAGE_BACKGROUND_IDS.includes(stored.pageBg)) {
            currentAppearance.pageBg = stored.pageBg;
        }
    } catch (error) {
        console.error("Could not load appearance settings.", error);
    }
}

function saveAppearanceSetting() {
    try {
        localStorage.setItem(CV_STORAGE_KEYS.appearance, JSON.stringify(currentAppearance));
    } catch (error) {
        console.error("Could not save appearance settings.", error);
    }
}

function selectTheme(themeId) {
    if (!THEMES[themeId]) {
        return;
    }
    currentAppearance.theme = themeId;
    applyAppearance();
    saveAppearanceSetting();
}

function selectPageBackground(backgroundId) {
    if (!PAGE_BACKGROUND_IDS.includes(backgroundId)) {
        return;
    }
    currentAppearance.pageBg = backgroundId;
    currentAppearance.customBackground = null;
    applyAppearance();
    saveAppearanceSetting();
}

function setCustomBackground(color) {
    const background = normalizeHexColor(color);
    if (!background) {
        return;
    }
    currentAppearance.pageBg = "custom";
    currentAppearance.customBackground = background;
    applyAppearance();
    saveAppearanceSetting();
}

function setCustomAccent(color) {
    const accent = normalizeHexColor(color);
    if (!accent) {
        return;
    }
    currentAppearance.customAccent = accent;
    applyAppearance();
    saveAppearanceSetting();
}

function resetCustomAccent() {
    if (!currentAppearance.customAccent) {
        return;
    }
    currentAppearance.customAccent = null;
    applyAppearance();
    saveAppearanceSetting();
}

function resetAppearance() {
    if (!confirm("Reset the CV theme and page background to their defaults?")) {
        return;
    }

    currentAppearance = { ...DEFAULT_APPEARANCE };
    try {
        localStorage.removeItem(CV_STORAGE_KEYS.appearance);
    } catch (error) {
        console.error("Could not clear appearance settings.", error);
    }
    applyAppearance();
}

function openAppearance() {
    const dialog = document.getElementById("appearanceDialog");
    if (!dialog) {
        return;
    }

    syncAppearanceControls();
    if (dialog.open) {
        return;
    }

    if (typeof dialog.showModal === "function") {
        try {
            dialog.showModal();
            return;
        } catch (error) {
            console.error("Could not open the appearance dialog.", error);
        }
    }

    dialog.setAttribute("open", "");
}

function closeAppearance() {
    const dialog = document.getElementById("appearanceDialog");
    if (!dialog) {
        return;
    }

    if (dialog.open && typeof dialog.close === "function") {
        dialog.close();
        return;
    }

    dialog.removeAttribute("open");
}

function initAppearance() {
    loadAppearanceSetting();
    renderAppearanceOptions();
    applyAppearance();

    const dialog = document.getElementById("appearanceDialog");
    if (dialog && dialog.dataset.backdropBound !== "true") {
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                closeAppearance();
            }
        });
        dialog.dataset.backdropBound = "true";
    }
}

function applyWordPalette(html, palette) {
    const tokens = palette.tokens;
    const replacements = {
        "#0a2034": tokens.deep,
        "#0d4d52": tokens.headerEnd,
        "#e0b568": tokens.gold,
        "#7dd3c8": tokens.accentBright,
        "#f5f8fb": tokens.sidebarBg,
        "#0b5c57": tokens.accentStrong,
        "#0f766e": tokens.accent,
        "#e7f4f2": tokens.accentSoft,
        "#e1e9f0": tokens.line,
        "#3e5267": tokens.inkSoft,
        "#5f7286": tokens.muted,
        "#d6e6e4": tokens.accentBorder,
        "#23495a": tokens.badgeText,
        "#f2faf8": mixHex(tokens.accent, "#ffffff", 0.93),
        "#cfe5e1": tokens.accentBorder,
        "#12263d": tokens.ink,
        "#d6e5f2": mixHex(tokens.headerMid, "#ffffff", 0.78),
        "#e8f0f7": mixHex(tokens.headerMid, "#ffffff", 0.88)
    };
    const pattern = new RegExp(Object.keys(replacements).join("|"), "gi");
    return html.replace(pattern, (match) => replacements[match.toLowerCase()] || match);
}

function initCV() {
    loadCV();

    const img = document.getElementById("profilePhoto");
    if (!img) {
        return;
    }

    const savedPhoto = localStorage.getItem(CV_STORAGE_KEYS.photo);
    if (savedPhoto) {
        img.src = savedPhoto;
    } else {
        const storeDefaultPhoto = () => convertImageToBase64(img);
        if (img.complete && img.naturalWidth) {
            storeDefaultPhoto();
        } else {
            img.addEventListener("load", storeDefaultPhoto, { once: true });
        }
    }

    attachRemovalHandlers();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        initAppearance();
        initCV();
    });
} else {
    initAppearance();
    initCV();
}
