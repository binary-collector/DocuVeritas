# DocuVeritas

**Client-Side Indian Document & Identity Screening Prototype**  
*Created by Team CodeBusters (Poornima College of Engineering) for NSP (Non-Syllabus Projects)*

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=github)](https://binary-collector.github.io/DocuVeritas/)
[![Status](https://img.shields.io/badge/Status-Active-blue?style=for-the-badge)](https://binary-collector.github.io/DocuVeritas/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

A client-side document screening and Indian KYC validation prototype that inspects uploaded ID images locally using HTML5 Canvas pixel heuristics (ISO 7810 aspect ratio, sharpness, illumination, contrast, 12-bit color complexity, and QR/MRZ zone edge density) alongside Verhoeff Aadhaar checksums, PAN syntax rules, and interactive reference specimens.

---

## 🚀 Live Demo

Experience the live application deployed on GitHub Pages:  
👉 **[https://binary-collector.github.io/DocuVeritas/](https://binary-collector.github.io/DocuVeritas/)**

---

## Key Capabilities

- **Indian Document Canvas Screening** — Downscales uploaded images to max 600px and evaluates ISO/IEC 7810 aspect ratio, capture resolution, QR/MRZ zone edge density, sharpness, illumination, contrast, and 4,096-bin 12-bit color complexity locally.
- **Indian Specimen Walkthroughs** — Interactive inspection demos for Indian Passport (ICAO 9303 TD3), Aadhaar Card (PVC), PAN Card (NSDL/UTIITSL), and Driving Licence (Sarathi RJ14).
- **Indian KYC & Identifier Validation** — Runs the 12-digit Aadhaar Verhoeff checksum, 10-character PAN `AAAAA9999A` & 4th-character entity-type checks, `+91` 10-digit mobile checks, 6-digit PIN code parsing, and disposable email detection.
- **Face Match & Batch Queue Demos** — Interactive scenario walkthroughs for facial comparison verdicts and sequential 8-document queue aggregation.
- **Zero-Upload Client-Side Execution** — All image processing and validation runs directly inside the browser with no external server uploads.

---

## Repository Structure

```
DocuVeritas/
├── .github/
│   └── workflows/
│       └── deploy.yml    # Automated GitHub Pages CI/CD pipeline
├── css/
│   └── style.css         # 4-point grid design system & light/dark theme tokens
├── js/
│   └── app.js            # Canvas pixel heuristics, Verhoeff/PAN validators & demos
├── .gitattributes        # Git repository attributes
├── .gitignore            # Clean environment & artifact rules
├── .nojekyll             # GitHub Pages Jekyll bypass flag
├── index.html            # Landing page & interactive screening workbench
└── README.md             # Project documentation
```

---

## How It Works

1. **Upload & Geometry Check** — Ingests local images (JPG, PNG, WebP, PDF) up to 10 MB, checks ISO/IEC 7810 aspect ratio and resolution, and downscales to max 600px on an offscreen HTML5 Canvas.
2. **Pixel & Zone Pass** — Measures mean luminance, contrast (standard deviation), neighbor pixel sharpness, edge density, lower/right QR & MRZ zone edge activity, and 12-bit (4,096-bin) color complexity.
3. **Indian Identifier Screening** — Validates 12-digit Aadhaar numbers with the Verhoeff checksum, 10-character PAN `AAAAA9999A` syntax and entity codes, `+91` mobile numbers, and 6-digit PIN codes.
4. **Confidence Verdict & Session Log** — Outputs a confidence score with pass/warn/fail checks and appends runs to the live session activity table.

---

## Technology Stack

- **Core**: Vanilla HTML5, CSS3 (Custom Properties & Responsive Grid), ES6+ JavaScript
- **Vision & Image Engine**: HTML5 Canvas 2D API, spatial pixel heuristics, zero-allocation color binning
- **Hosting & CI/CD**: GitHub Pages, GitHub Actions (`deploy.yml`)

---

## Built by Team CodeBusters

Poornima College of Engineering (Batch: 2026–30) — NSP (Non-Syllabus Projects) College Prototype

| Member | Role | Responsibility |
| :--- | :--- | :--- |
| **Deepak Rathore** | Team Leader | Project Management & Full-Stack Development |
| **Yatin Thenua** | Tech Lead | AI/ML Architecture & Computer Vision |
| **Nagesh Yadav** | Tech Backup | Backend Development & Database Management |
| **Vishal Makhija** | Frontend Developer | UI/UX Design & Responsive Implementation |
| **Nandhini Saini** | QA & Testing | Quality Assurance, Validation & Testing |
| **Mahi Agarwal** | Documentation & Research | Technical Documentation & NSP Coordination |

---

## License

This project is licensed under the [MIT License](LICENSE).
