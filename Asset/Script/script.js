
function uploadPhoto(){
    document.getElementById("photoInput").click();
}

document.getElementById("photoInput").addEventListener("change", function(e){
    const file = e.target.files[0];
    if(file){
        const reader = new FileReader();
        reader.onload = () => {
            document.getElementById("profilePhoto").src = reader.result;
            localStorage.setItem("cvPhoto", reader.result);
        };
        reader.readAsDataURL(file);
    }
});

// Add new skill badge
function addSkill(button, type) {
    const skillName = prompt(`Enter new ${type} skill:`);
    if (skillName && skillName.trim()) {
        const skillsContainer = button.previousElementSibling;
        const newBadge = document.createElement('span');
        newBadge.className = 'badge';
        newBadge.contentEditable = 'true';
        newBadge.textContent = skillName.trim();
        
        // Make badge deletable on double click
        newBadge.ondblclick = function() {
            if (confirm('Delete this skill?')) {
                this.remove();
                saveCV();
            }
        };
        
        skillsContainer.appendChild(newBadge);
        saveCV();
    }
}

// Add new section
function addNewSection() {
    const sectionTitle = prompt("Enter section title (e.g., 'Awards', 'Publications'):");
    if (sectionTitle && sectionTitle.trim()) {
        const newSection = document.createElement('div');
        newSection.className = 'section';
        newSection.contentEditable = 'true';
        newSection.innerHTML = `
            <h2>${sectionTitle.trim()}</h2>
            <p>Add your content here...</p>
        `;
        
        // Insert before footer
        const footer = document.querySelector('.footer');
        footer.parentNode.insertBefore(newSection, footer);
        saveCV();
    }
}

function saveCV(){
    localStorage.setItem("cvData", document.getElementById("cv").innerHTML);
    alert("CV saved successfully!");
}

function resetCV(){
    if (confirm('Are you sure you want to reset? This will clear all saved data.')) {
        localStorage.clear();
        location.reload();
    }
}

function loadCV(){
    if(localStorage.getItem("cvData")){
        document.getElementById("cv").innerHTML = localStorage.getItem("cvData");
        
        // Reattach event listeners after loading
        reattachEventListeners();
    }
    if(localStorage.getItem("cvPhoto")){
        document.getElementById("profilePhoto").src = localStorage.getItem("cvPhoto");
    }
}

function reattachEventListeners() {
    // Reattach photo upload
    const photoFrame = document.querySelector('.photo-frame');
    if (photoFrame) {
        photoFrame.onclick = uploadPhoto;
    }
    
    // Reattach skill delete on double click
    document.querySelectorAll('.badge').forEach(badge => {
        badge.ondblclick = function() {
            if (confirm('Delete this skill?')) {
                this.remove();
                saveCV();
            }
        };
    });
}

function downloadPDF(){
  const opt = {
    margin: 0,
    filename: 'My_CV.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: { scale: 3, useCORS: true },
    jsPDF: { format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(document.getElementById("cv")).save();
}

function downloadWord() {
    const cv = document.getElementById("cv").cloneNode(true);
    
    // Remove buttons and upload text
    cv.querySelectorAll('.add-skill-btn').forEach(btn => btn.remove());
    cv.querySelectorAll('.upload-text').forEach(txt => txt.remove());
    
    // Fix image positioning for Word export
    const photoFrame = cv.querySelector('.photo-frame');
    const photoImg = cv.querySelector('#profilePhoto');
    
    if (photoFrame && photoImg) {
        const parentPhoto = photoFrame.parentElement;
        parentPhoto.innerHTML = '';
        
        const img = document.createElement('img');
        img.src = photoImg.src;
        img.style.cssText = `
            width: 130px;
            height: 160px;
            object-fit: cover;
            border-radius: 12px;
            border: 4px solid rgba(255, 255, 255, 0.7);
            display: block;
            float: right;
            margin-left: 20px;
        `;
        
        parentPhoto.appendChild(img);
    }
    
    // Get all styles
    let styles = "";
    for (const sheet of document.styleSheets) {
        try {
            for (const rule of sheet.cssRules) {
                styles += rule.cssText;
            }
        } catch (e) {}
    }
    
    // Additional inline styles for Word
    const additionalStyles = `
        .photo { float: right !important; margin-left: 20px !important; }
        .header-content { display: block !important; }
        .info { display: inline-block !important; width: 65% !important; }
        img { max-width: 130px !important; max-height: 160px !important; }
        .add-skill-btn { display: none !important; }
        .upload-text { display: none !important; }
    `;
    
    const html = `
    <html>
    <head>
    <meta charset="utf-8">
    <style>${styles}${additionalStyles}</style>
    </head>
    <body>${cv.outerHTML}</body>
    </html>
    `;
    
    const blob = htmlDocx.asBlob(html);
    saveAs(blob, "MD_Sakhawat_Hossain_CV.docx");
}

function convertImageToBase64(img) {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);

    const dataURL = canvas.toDataURL("image/jpeg");
    img.src = dataURL;

    localStorage.setItem("cvPhoto", dataURL);
}

window.onload = function(){
    const img = document.getElementById("profilePhoto");

    if(localStorage.getItem("cvPhoto")){
        img.src = localStorage.getItem("cvPhoto");
    } else {
        img.onload = () => convertImageToBase64(img);
    }

    if(localStorage.getItem("cvData")){
        document.getElementById("cv").innerHTML = localStorage.getItem("cvData");
        reattachEventListeners();
    }
    
    // Make badges deletable on double click
    document.querySelectorAll('.badge').forEach(badge => {
        badge.ondblclick = function() {
            if (confirm('Delete this skill?')) {
                this.remove();
                saveCV();
            }
        };
    });
}

