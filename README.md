# CV Project — MD. Sakhawat Hossain

A modern, editable single-page CV built with HTML, CSS, and vanilla JavaScript. It combines a professional two-column design with selectable themes, live editing, browser saving, and one-click PDF and Word export.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0f766e?style=flat-square&logo=github&logoColor=white)](https://nijam26.github.io/CV_Project/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Overview

This project presents the CV of **MD. Sakhawat Hossain**, a Warehouse & Logistics Coordinator. The page is designed to be easy to update in the browser, clean and professional on desktop and mobile, and simple to publish for free with GitHub Pages.

There is no framework, package manager, or build step. The full site is three source files: HTML, CSS, and JavaScript.

## Features

- Responsive two-column layout with six selectable CV themes, led by **Executive Slate**
- Five page backgrounds plus custom accent and custom background colour controls
- Inline editing — click any text field to change it
- Profile photo upload with browser-side persistence
- Add buttons for new experience, education, project/volunteering, certification, skill, and language entries
- Add Section creates a new editable section with a bullet list
- Save and reset the CV using `localStorage`
- PDF export with A4 portrait page setup, 12.7 mm margins, and page-break safeguards
- Word (`.docx`) export with A4 portrait page setup, 0.5-inch margins, and a table-based layout that recreates the two-column theme
- Print-ready A4 styles and reduced-motion support
- Free hosting through GitHub Pages

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 — custom properties, Flexbox, container queries, media queries |
| Behaviour | Vanilla JavaScript |
| PDF export | [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) — A4 page setup |
| Word export | [html-docx-js](https://github.com/evidenceprime/html-docx-js), [FileSaver.js](https://github.com/eligrey/FileSaver.js), and [JSZip](https://github.com/Stuk/jszip) — table layout and A4 page sizing |
| Typography | Google Fonts — Inter and Manrope |
| Hosting | GitHub Pages |

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Nijam26/CV_Project.git
cd CV_Project
```

Serve the project locally (recommended):

```bash
python -m http.server 5500
```

Open **http://localhost:5500/** in your browser.

Any static file server works. For example, with Node.js:

```bash
npx serve .
```

No installation or build step is required. A local server is recommended so browser storage and photo exports behave consistently.

## Usage

### Edit the CV

Click any editable text on the page and type your changes. The name, title, contact details, summary, experience, education, skills, certifications, projects, languages, and footer are all editable.

### Use the toolbar

| Button | Action |
| --- | --- |
| **PDF** | Download the CV as a PDF |
| **Word** | Download the CV as a Word document |
| **Save** | Store your current CV and photo in this browser |
| **Reset** | Clear the saved CV and photo; appearance settings stay |
| **Add Section** | Insert a new editable section with a bullet list before the footer |
| **Appearance** | Change the CV theme, page background, accent colour, and custom colours |

### Add entries

Each content section has its own **+ Add** button:

- **+ Add Experience** — enter a job title, company/location, and dates; adds a timeline entry with an editable bullet list
- **+ Add Education** — enter a degree/program and institution/result
- **+ Add Project / Volunteering** — adds a new bullet item
- **+ Add Certification** — adds a sidebar item
- **+ Add Skill** — adds a skill badge
- **+ Add Language** — adds a language and proficiency level

Double-click a skill badge or language entry to delete it.

### Appearance

Click **Appearance** in the toolbar to open the customization panel:

- **Theme** — choose from six palettes: Executive Slate, Midnight Sapphire, Forest Atelier, Burgundy Editorial, Graphite & Gold, and Plum Noir. The selected theme applies to the preview and to PDF and Word exports.
- **Page background** — choose a canvas behind the CV (Soft Aurora, Cool Mist, Warm Sand, Ivory Paper, or Night Graphite) or pick a custom background colour. The page background affects the editor canvas and is not part of the exported CV.
- **Accent colour** — pick a custom accent for highlights, headings, pills, and buttons; use **Use theme colour** to return to the selected theme's accent.
- **Reset appearance** — restore the default theme, accent, and page background.

Appearance choices are saved immediately in `localStorage` and restored on the next visit.

### Save behaviour

The **Save** button stores the current CV in the browser's `localStorage`. This is local to the browser and device you are using; it does not modify the files in this repository. To make a change permanent for everyone, edit [index.html](index.html) and commit it.

The current storage keys are:

- `cvData-v2` — saved CV content
- `cvPhoto-v2` — saved profile photo
- `cvAppearance-v1` — saved theme, page background, and custom colour preferences

Versioned keys keep an older saved layout from replacing a newer theme. The **Reset** toolbar button clears the CV and photo but keeps appearance settings; use **Appearance → Reset appearance** for the visual settings.

### Export behaviour

PDF and Word exports use the current on-screen state of the CV, including your edits, added entries, and uploaded photo. The export libraries load from a CDN, so allow the page to finish loading before clicking **PDF** or **Word**.

| Export | Page size | Margins |
| --- | --- | --- |
| PDF | A4 portrait | 12.7 mm |
| Word | A4 portrait | 0.5 in (12.7 mm) |
| Browser print | A4 portrait | 12.7 mm |

The Word export builds a separate Word-compatible version of the page using tables, solid theme colours, lists, and inline styling. This preserves the two-column layout accurately because Microsoft Word does not support the browser's CSS grid and flexbox. Web-only effects such as gradients, shadows, rounded corners, and icon details are simplified. Added entries, skills, languages, and sections are included automatically. The selected theme and accent colour are mapped into the Word palette; the canvas background is preview-only. The generated DOCX is set to A4 after creation because `html-docx-js` defaults to US Letter. Both export formats include page-break rules to keep headers, sections, and entries together when they fit on a page; longer documents paginate automatically.

## Project Structure

```text
CV_Project/
├── Asset/
│   ├── Script/
│   │   └── script.js
│   ├── css/
│   │   └── Style.css
│   └── photo/
│       └── images.jpg
├── index.html
└── README.md
```

- [index.html](index.html) — page markup and CV content
- [Asset/css/Style.css](Asset/css/Style.css) — theme, layout, responsive and print styles
- [Asset/Script/script.js](Asset/Script/script.js) — editing, saving, photo upload, and exports
- [Asset/photo/images.jpg](Asset/photo/images.jpg) — profile photo

## Customization

### Change the content

Edit the text inside [index.html](index.html). Most CV text is wrapped in elements with `contenteditable="true"`.

### Change the colours

Use the **Appearance** panel for day-to-day theme changes. To add or adjust a built-in theme, edit the palette definitions in `THEME_SOURCES` inside [Asset/Script/script.js](Asset/Script/script.js). The default fallback values and background presets live at the top of [Asset/css/Style.css](Asset/css/Style.css):

```css
:root {
    --deep: #0a2034;
    --accent: #0f766e;
    --accent-soft: #e7f4f2;
    --accent-bright: #7dd3c8;
    --badge-text: #23495a;
    --gold: #e0b568;
    --sidebar-bg: #f5f8fb;
    --header-start: #071c2f;
    --header-mid: #0d2f49;
    --header-end: #0c5757;
}
```

The rest of the theme — borders, badges, pills, headers, and summary accents — is built from these values and the surrounding colour tokens. At runtime the selected theme is applied as CSS custom properties on the page root, so the PDF capture follows the active palette. The Word exporter maps the same palette into its Word-compatible layout.

### Change the photo

Replace [Asset/photo/images.jpg](Asset/photo/images.jpg), or click the photo area and choose a new image from your computer. The uploaded image is stored in your browser for future visits.

### Change the behaviour

Update [Asset/Script/script.js](Asset/Script/script.js) for editing, saving, exporting, and section-management logic.

## Deployment

This repository publishes with **GitHub Pages**. Deployment workflows are included under `.github/workflows/`.

**GitHub Actions deployment:**

1. Push your changes to `main`.
2. In the GitHub repository, open **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Every push to `main` then runs the Pages workflow and publishes the site.

**Branch deployment alternative:**

1. Push your changes to `main`.
2. Set **Source** to **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Click **Save**.

The published site is available at:

**https://nijam26.github.io/CV_Project/**

GitHub Pages requires the homepage to remain named `index.html` in lowercase. Every push to `main` updates the published site after the Pages build or workflow completes.

## Notes

- The CV contains personal contact information. The repository and GitHub Pages site are public, so remove or replace personal details before sharing it widely.
- The PDF and Word libraries, JSZip, and Google Fonts load from external CDNs. An internet connection is required for those files on first load.
- Browser storage is local. Clearing site data, using private browsing, or switching devices will not carry saved edits with it.
- Saved edits are not versioned in Git. Commit changes to [index.html](index.html) when you want them to become part of the published site.
- The `.docx` export uses Word's embedded-HTML import, so use Microsoft Word for the intended layout; some alternative viewers may render it differently.
- The page/canvas background is separate from the CV theme. PDF and Word exports use the selected CV theme and accent, while the canvas background remains part of the browser preview.

## Contributing

If you find a bug or have a suggested improvement, open an issue or submit a pull request on the `main` branch.

## Author

**MD. Sakhawat Hossain**  
Warehouse & Logistics Coordinator  
[GitHub: @Nijam26](https://github.com/Nijam26)

## Credits

Thanks to the maintainers of [html2pdf.js](https://github.com/eKoopmans/html2pdf.js), [html-docx-js](https://github.com/evidenceprime/html-docx-js), [FileSaver.js](https://github.com/eligrey/FileSaver.js), and [JSZip](https://github.com/Stuk/jszip), and to Google Fonts for Inter and Manrope.
