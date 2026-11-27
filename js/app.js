/**
 * DocuVeritas — Client-Side Document & Identity Screening
 * Created by Team CodeBusters (Poornima College of Engineering)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Theme Management with System Preference & 5-Click Easter Egg ---
  const themeToggleDesktop = document.getElementById('themeToggle');
  const themeToggleMobile = document.getElementById('themeToggleMobile');
  const themeIconDesktop = themeToggleDesktop ? themeToggleDesktop.querySelector('.theme-icon') : null;
  const themeIconMobile = themeToggleMobile ? themeToggleMobile.querySelector('.theme-icon') : null;

  const SUN_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const savedTheme = localStorage.getItem('theme');
  const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDarkMode ? 'dark' : 'light');

  function applyTheme(isDark) {
    if (isDark) {
      document.body.classList.add('dark-theme');
      if (themeIconDesktop) themeIconDesktop.innerHTML = SUN_SVG;
      if (themeIconMobile) themeIconMobile.innerHTML = SUN_SVG;
    } else {
      document.body.classList.remove('dark-theme');
      if (themeIconDesktop) themeIconDesktop.innerHTML = MOON_SVG;
      if (themeIconMobile) themeIconMobile.innerHTML = MOON_SVG;
    }
  }

  applyTheme(initialTheme === 'dark');

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches);
    }
  });

  // Easter egg counter: 5 clicks on theme toggle triggers 67 modal
  let themeToggleCount = 0;
  const EASTER_EGG_THRESHOLD = 5;

  function handleThemeToggle() {
    const isDark = document.body.classList.contains('dark-theme');
    applyTheme(!isDark);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');

    themeToggleCount++;
    if (themeToggleCount >= EASTER_EGG_THRESHOLD) {
      trigger67MemeEasterEgg();
      themeToggleCount = 0;
    }
  }

  if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', handleThemeToggle);
  if (themeToggleMobile) themeToggleMobile.addEventListener('click', handleThemeToggle);

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('mainNavbar') || document.querySelector('.navbar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (navbar) {
          navbar.classList.toggle('scrolled', window.scrollY > 40);
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // --- Mobile Hamburger Navigation ---
  const hamburger = document.getElementById('hamburgerBtn') || document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          if (hamburger) {
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
          }
        }
      }
    });
  });

  // --- Contact Popup Modal ---
  const contactBtn = document.getElementById('contactBtn');
  const contactPopup = document.getElementById('contactPopup');
  const popupClose = document.getElementById('popupClose');
  const contactEmail = document.getElementById('contactEmail');

  if (contactBtn && contactPopup && popupClose) {
    if (contactEmail && window.CONFIG && window.CONFIG.contactEmail) {
      contactEmail.textContent = window.CONFIG.contactEmail;
    }

    const openPopup = () => {
      contactPopup.style.display = 'block';
      contactPopup.setAttribute('aria-hidden', 'false');
    };

    const closePopup = () => {
      contactPopup.style.display = 'none';
      contactPopup.setAttribute('aria-hidden', 'true');
    };

    contactBtn.addEventListener('click', openPopup);
    popupClose.addEventListener('click', closePopup);

    window.addEventListener('click', (e) => {
      if (e.target === contactPopup) closePopup();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && contactPopup.style.display === 'block') {
        closePopup();
      }
    });
  }

  // --- Initialize Modules ---
  initHeroInspector();
  initDemoTabs();
  initDocumentScreening();
  initIdentityVerification();
  initFaceMatchDemo();
  initBatchProcessing();
});


/* ==========================================================================
   Hero Forensic Specimen Inspector
   ========================================================================== */
const HERO_SPECIMENS = {
  passport_genuine: {
    docId: 'SPECIMEN // IN-PASSPORT-Z4829104',
    subtitle: 'ICAO 9303 TD3 — Aarav Sharma',
    mrz: [
      'P<INDSHARMA<<AARAV<<<<<<<<<<<<<<<<<<<<<<<<<<',
      'Z48291042IND9405187M3104128<<<<<<<<<<<<<<06'
    ],
    verdict: 'Document Authentic',
    note: '8 of 8 forensic checks passed',
    scoreText: '96 / 100',
    scoreClass: 'pass',
    checks: [
      { label: 'MRZ Checksum', status: 'Valid', cls: 'pass' },
      { label: 'OCR-B Font & Emblem', status: 'Consistent', cls: 'pass' },
      { label: 'Ghost Portrait & Laminate', status: 'Verified', cls: 'pass' },
      { label: 'UV & Microprint Zone', status: 'Present', cls: 'pass' }
    ]
  },
  drivers_license_suspicious: {
    docId: 'SPECIMEN // IN-DL-RJ14-20210048912',
    subtitle: 'Sarathi Form 7 — Rohan Verma',
    mrz: [
      'RJ14 20210048912  ISS:2010-03-15  COV:MCWG/LMV',
      'QR_DOB:1995-11-08  FRONT_DOB:1994-11-08  RTO:JAIPUR'
    ],
    verdict: 'Suspicious Document',
    note: 'Age-at-issue discrepancy & photo DPI mismatch flagged',
    scoreText: '42 / 100',
    scoreClass: 'warn',
    checks: [
      { label: 'Issue Date vs. Age 18', status: 'Issued at age 15', cls: 'fail' },
      { label: 'Sarathi QR Cross-Check', status: '1-year DOB mismatch', cls: 'warn' },
      { label: 'Photo vs. Card DPI', status: '150 vs. 300 DPI', cls: 'warn' },
      { label: 'RTO Hologram Strip', status: 'Present', cls: 'pass' }
    ]
  },
  passport_fake: {
    docId: 'SPECIMEN // IN-PAN-ABCDE1234F',
    subtitle: 'NSDL / UTIITSL e-PAN — Vikram R. Patel',
    mrz: [
      'PAN:ABCDE1234F  TYPE_CHAR:E (INVALID FOR INDIVIDUAL)',
      'QR_SIG:UNVERIFIED  FONT:ARIAL_MT  STOCK:80GSM_INKJET'
    ],
    verdict: 'Fraudulent Document',
    note: '7 of 8 checks failed — invalid entity code & spliced photo',
    scoreText: '18 / 100',
    scoreClass: 'fail',
    checks: [
      { label: 'PAN 4th Character Rule', status: 'Expected P, got E', cls: 'fail' },
      { label: 'ITD Signed QR Check', status: 'Signature invalid', cls: 'fail' },
      { label: 'Photo Edge Integration', status: 'Border splice', cls: 'fail' },
      { label: 'PVC Stock & Hologram', status: '80gsm paper / none', cls: 'fail' }
    ]
  }
};

function initHeroInspector() {
  const tabs = document.querySelectorAll('.specimen-tab[data-specimen]');
  if (!tabs.length) return;

  const docIdEl = document.getElementById('specimenDocId');
  const subtitleEl = document.getElementById('specimenSubtitle');
  const mrzEl = document.getElementById('specimenMrz');
  const verdictEl = document.getElementById('specimenVerdict');
  const noteEl = document.getElementById('specimenNote');
  const scoreEl = document.getElementById('specimenScore');
  const checksEl = document.getElementById('specimenChecks');

  function renderSpecimen(key) {
    const data = HERO_SPECIMENS[key];
    if (!data) return;

    if (docIdEl) docIdEl.textContent = data.docId;
    if (subtitleEl) subtitleEl.textContent = data.subtitle;
    if (mrzEl) {
      mrzEl.innerHTML = data.mrz.map((line) => `<code>${escapeHtml(line)}</code>`).join('');
    }
    if (verdictEl) verdictEl.textContent = data.verdict;
    if (noteEl) noteEl.textContent = data.note;
    if (scoreEl) {
      scoreEl.textContent = data.scoreText;
      scoreEl.className = 'specimen-score-num ' + (data.scoreClass === 'pass' ? '' : data.scoreClass);
    }
    if (checksEl) {
      checksEl.innerHTML = data.checks.map((chk) => `
        <div class="specimen-check-row">
          <span>${escapeHtml(chk.label)}</span>
          <span class="specimen-status ${chk.cls}">${escapeHtml(chk.status)}</span>
        </div>
      `).join('');
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSpecimen(tab.dataset.specimen);
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


/* ==========================================================================
   Demo Tab Switching
   ========================================================================== */
function initDemoTabs() {
  const tabs = document.querySelectorAll('.demo-tab');
  const panels = document.querySelectorAll('.demo-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetPanelId = tab.dataset.panel;
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panel = document.getElementById(targetPanelId);
      if (panel) panel.classList.add('active');
    });
  });
}


/* ==========================================================================
   Document Screening Module
   ========================================================================== */
const SAMPLE_DOCUMENTS = {
  passport_genuine: {
    name: 'Indian Passport (Genuine)',
    type: 'passport',
    sourceLabel: 'Reference specimen',
    verdict: 'authentic',
    score: 96,
    details: {
      holderName: 'AARAV SHARMA',
      documentNumber: 'Z4829104',
      dateOfBirth: '1994-05-18',
      expiryDate: '2031-04-12',
      issuingCountry: 'Republic of India (MEA)',
      mrzValid: true,
    },
    checks: [
      { name: 'MRZ Code Validation', status: 'pass', detail: 'ICAO 9303 TD3 check digits verified for IND bio-page' },
      { name: 'Font Consistency', status: 'pass', detail: 'OCR-B and Ashoka emblem alignment match MEA specimen' },
      { name: 'Ghost Portrait & Bonding', status: 'pass', detail: 'Secondary ghost image and laminate edge intact' },
      { name: 'Microprint Analysis', status: 'pass', detail: 'Microprinting detected along passport number band' },
      { name: 'UV Pattern Detection', status: 'pass', detail: 'UV-reactive Ashoka pillar & security threads consistent' },
      { name: 'Hologram Verification', status: 'pass', detail: 'Optically variable laminate overlay present' },
      { name: 'Paper Substrate', status: 'pass', detail: 'Security paper fibers consistent with ISP Nashik stock' },
      { name: 'Chip / Barcode Data', status: 'pass', detail: 'Encoded fields match printed bio-page data' },
    ],
    findings: [],
    metadata: {
      'Document Standard': 'ICAO 9303 (India)',
      'Security Level': 'Level 3 (High)',
      'MRZ Type': 'TD3 (Two-line, 44 chars)',
      'Issuing Authority': 'Ministry of External Affairs',
    }
  },
  passport_fake: {
    name: 'PAN Card (Forged)',
    type: 'pan',
    sourceLabel: 'Reference specimen',
    verdict: 'fraudulent',
    score: 18,
    details: {
      holderName: 'VIKRAM R. PATEL',
      documentNumber: 'ABCDE1234F',
      dateOfBirth: '1990-07-14',
      expiryDate: 'Permanent',
      issuingCountry: 'Income Tax Dept (Unverified)',
      mrzValid: false,
    },
    checks: [
      { name: 'PAN 4th-Character Rule', status: 'fail', detail: '4th letter is E instead of P for an individual holder' },
      { name: 'Font Consistency', status: 'fail', detail: 'Mixed typefaces — generic Arial used in header' },
      { name: 'Photo Integration', status: 'fail', detail: 'Portrait border shows digital splicing artifacts' },
      { name: 'Signed QR Validation', status: 'fail', detail: 'ITD encrypted QR signature missing or unreadable' },
      { name: 'Hologram Verification', status: 'fail', detail: 'NSDL/UTIITSL security hologram absent' },
      { name: 'Microprint Analysis', status: 'fail', detail: 'No microprint border around emblem — inkjet dots visible' },
      { name: 'Card Stock (ISO 7810)', status: 'fail', detail: 'Printed on laminated paper rather than PVC card stock' },
      { name: 'Aspect Ratio Check', status: 'warn', detail: 'Card crop deviates from standard 1.59:1 ID-1 ratio' },
    ],
    findings: [
      { severity: 'critical', text: 'PAN 4th character ("E") does not match individual category ("P")' },
      { severity: 'critical', text: 'Portrait shows rectangular edge splice artifacts' },
      { severity: 'critical', text: 'Printed on standard paper stock — missing PVC hologram and guilloche microprint' },
      { severity: 'warning', text: 'Encrypted Income Tax Department QR payload failed verification' },
    ],
    metadata: {
      'Document Standard': 'ITD PAN (Non-compliant)',
      'Security Level': 'Level 0 (None detected)',
      'Identifier': 'ABCDE1234F',
      'Issuing Authority': 'Income Tax Department (Claimed)',
    }
  },
  drivers_license_suspicious: {
    name: 'Driving Licence RJ14 (Suspicious)',
    type: 'license',
    sourceLabel: 'Reference specimen',
    verdict: 'suspicious',
    score: 42,
    details: {
      holderName: 'ROHAN VERMA',
      documentNumber: 'RJ14 20210048912',
      dateOfBirth: '1994-11-08',
      expiryDate: '2035-05-20',
      issuingCountry: 'Rajasthan RTO (Sarathi)',
      mrzValid: false,
    },
    checks: [
      { name: 'Sarathi QR / Chip Data', status: 'warn', detail: 'QR DOB differs from printed front DOB by 1 year' },
      { name: 'Font Consistency', status: 'pass', detail: 'Typefaces match MoRTH Form 7 template' },
      { name: 'Photo Integration', status: 'warn', detail: 'Photo resolution (150 DPI) differs from card (300 DPI)' },
      { name: 'Microprint Analysis', status: 'pass', detail: 'Microprint line detected beneath state header' },
      { name: 'UV Emblem Check', status: 'warn', detail: 'UV emblem partially faded — possible surface alteration' },
      { name: 'Hologram Verification', status: 'pass', detail: 'State transport hologram overlay present' },
      { name: 'Card Ratio (ISO 7810)', status: 'pass', detail: 'Matches 85.6 × 54 mm (1.59:1) ID-1 dimensions' },
      { name: 'Age / Issue Date Logic', status: 'fail', detail: 'Issue date (2010-03-15) precedes holder turning 18' },
    ],
    findings: [
      { severity: 'critical', text: 'Issue date (2010-03-15) indicates holder was 15 — below legal Indian LMV minimum age (18)' },
      { severity: 'warning', text: 'Sarathi QR encodes DOB 1995-11-08 while front card reads 1994-11-08' },
      { severity: 'warning', text: 'Photo DPI (150) lower than card background DPI (300), suggesting photo replacement' },
      { severity: 'info', text: 'UV seal partially degraded — inspect physical card under 365nm light' },
    ],
    metadata: {
      'Document Type': 'MoRTH Form 7 (Sarathi)',
      'Security Level': 'Level 2 (Medium)',
      'RTO Code': 'RJ14 (Jaipur)',
      'Card Standard': 'ISO/IEC 7810 ID-1',
    }
  },
  id_card_genuine: {
    name: 'Aadhaar Card PVC (Genuine)',
    type: 'id_card',
    sourceLabel: 'Reference specimen',
    verdict: 'authentic',
    score: 94,
    details: {
      holderName: 'PRIYA S. NAIR',
      documentNumber: 'XXXX XXXX 4821',
      dateOfBirth: '1991-06-19',
      expiryDate: 'No Expiry',
      issuingCountry: 'UIDAI — Government of India',
      mrzValid: true,
    },
    checks: [
      { name: 'Verhoeff Checksum', status: 'pass', detail: '12-digit UIDAI Verhoeff check digit verified' },
      { name: 'UIDAI Secure QR', status: 'pass', detail: 'High-density QR zone present with valid structure' },
      { name: 'Ghost Image & Microtext', status: 'pass', detail: 'Ghost portrait and UIDAI microtext verified' },
      { name: 'Guilloche & Embossed Logo', status: 'pass', detail: 'Guilloche security pattern and Aadhaar hologram intact' },
      { name: 'PVC Card Geometry', status: 'pass', detail: 'Aspect ratio matches ISO/IEC 7810 ID-1 (1.59:1)' },
      { name: 'Font Consistency', status: 'pass', detail: 'Bilingual (English / Devanagari) layout matches UIDAI spec' },
      { name: 'Photo Integration', status: 'pass', detail: 'No edge splicing or DPI mismatch around portrait' },
      { name: 'Issue Date & Print Stamp', status: 'pass', detail: 'PVC print & issue date metadata consistent' },
    ],
    findings: [],
    metadata: {
      'Document Standard': 'UIDAI PVC Card',
      'Security Level': 'Level 3 (High)',
      'Card Ratio': 'ISO 7810 ID-1 (1.59:1)',
      'Verification': 'Verhoeff + Secure QR Zone',
    }
  },
};

function initDocumentScreening() {
  const sampleDocs = document.querySelectorAll('.sample-doc[data-doc]');
  sampleDocs.forEach((doc) => {
    const handleSelect = () => {
      const docId = doc.dataset.doc;
      if (SAMPLE_DOCUMENTS[docId]) {
        sampleDocs.forEach((d) => d.classList.remove('selected'));
        doc.classList.add('selected');
        runDocumentAnalysis(SAMPLE_DOCUMENTS[docId]);
      }
    };
    doc.addEventListener('click', handleSelect);
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });
  });

  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('documentUpload');
  const chooseFileBtn = document.getElementById('chooseFileBtn');
  const uploadedPreview = document.getElementById('uploadedPreview');
  const uploadedImage = document.getElementById('uploadedImage');
  const clearUploadBtn = document.getElementById('clearUpload');
  const analyzeUploadBtn = document.getElementById('analyzeUpload');

  if (!uploadArea || !fileInput) return;

  let uploadedFileName = 'Uploaded Document';

  if (chooseFileBtn) {
    chooseFileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }

  ['dragenter', 'dragover'].forEach((eventName) => {
    uploadArea.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      uploadArea.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach((eventName) => {
    uploadArea.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      uploadArea.classList.remove('dragover');
    });
  });

  uploadArea.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length > 0) {
      uploadedFileName = dt.files[0].name;
      handleFileUpload(dt.files[0]);
    }
  });

  uploadArea.addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      uploadedFileName = e.target.files[0].name;
      handleFileUpload(e.target.files[0]);
    }
  });

  if (clearUploadBtn) {
    clearUploadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.value = '';
      uploadedFileName = 'Uploaded Document';
      if (uploadedPreview) uploadedPreview.style.display = 'none';
      if (uploadArea) uploadArea.style.display = 'flex';
      if (uploadedImage) uploadedImage.src = '';
    });
  }

  let isAnalyzing = false;
  if (analyzeUploadBtn) {
    analyzeUploadBtn.addEventListener('click', () => {
      if (isAnalyzing || !uploadedImage || !uploadedImage.src) return;
      isAnalyzing = true;
      analyzeUploadBtn.disabled = true;

      analyzeUploadedDocument(uploadedImage, uploadedFileName, () => {
        isAnalyzing = false;
        analyzeUploadBtn.disabled = false;
      });
    });
  }
}

function handleFileUpload(file) {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
  if (!validTypes.includes(file.type)) {
    alert('Please upload a valid image file (JPG, PNG, GIF, WEBP) or PDF.');
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    alert('File size exceeds 10MB limit.');
    return;
  }

  const uploadArea = document.getElementById('uploadArea');
  const uploadedPreview = document.getElementById('uploadedPreview');
  const uploadedImage = document.getElementById('uploadedImage');

  if (file.type === 'application/pdf') {
    uploadedImage.src = 'data:image/svg+xml,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
        <rect width="400" height="500" fill="#f3f4f6"/>
        <rect x="130" y="130" width="140" height="170" rx="6" fill="#ffffff" stroke="#d1d5db" stroke-width="3"/>
        <text x="200" y="225" text-anchor="middle" font-size="26" font-weight="700" fill="#1d4ed8" font-family="monospace">PDF</text>
        <text x="200" y="340" text-anchor="middle" font-size="16" fill="#111827" font-family="sans-serif">PDF Document</text>
        <text x="200" y="366" text-anchor="middle" font-size="13" fill="#6b7280" font-family="monospace">${escapeHtml(file.name)}</text>
      </svg>
    `);
    if (uploadArea) uploadArea.style.display = 'none';
    if (uploadedPreview) {
      uploadedPreview.style.display = 'block';
      uploadedPreview.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedImage.src = e.target.result;
    if (uploadArea) uploadArea.style.display = 'none';
    if (uploadedPreview) {
      uploadedPreview.style.display = 'block';
      uploadedPreview.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };
  reader.readAsDataURL(file);
}

const INDIAN_DOC_PROFILES = {
  auto: { label: 'Auto-detect (Indian ID / Passport)', minRatio: 0.64, maxRatio: 1.9, expectedDesc: 'ISO 7810 ID-1 (~1.59:1) or Passport / e-Aadhaar' },
  aadhaar: { label: 'Aadhaar Card (PVC / e-Aadhaar)', minRatio: 0.65, maxRatio: 1.85, expectedDesc: 'PVC (~1.59:1) or A4 e-Aadhaar (~0.71:1)' },
  pan: { label: 'PAN Card (NSDL / UTIITSL)', minRatio: 1.35, maxRatio: 1.82, expectedDesc: 'ISO 7810 ID-1 landscape (~1.59:1)' },
  passport: { label: 'Indian Passport (ICAO TD3)', minRatio: 1.25, maxRatio: 1.65, expectedDesc: 'ICAO bio-page (~1.42:1)' },
  dl: { label: 'Driving Licence (Sarathi)', minRatio: 1.35, maxRatio: 1.82, expectedDesc: 'ISO 7810 ID-1 (~1.59:1)' },
  voter: { label: 'Voter ID (EPIC)', minRatio: 0.56, maxRatio: 1.82, expectedDesc: 'ID-1 portrait (~0.63:1) or landscape (~1.59:1)' },
};

/**
 * Downscales images to max 600px dimension and computes single-pass
 * luminance, contrast, sharpness, edge density, QR/MRZ zone density,
 * ISO 7810 aspect ratio, and 12-bit color complexity for Indian documents.
 */
function analyzeUploadedDocument(imgElement, fileName, onComplete) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = imgElement.src;

  const profileSelect = document.getElementById('docProfileSelect');
  const docProfileKey = (profileSelect && profileSelect.value) || 'auto';

  img.onload = () => {
    const MAX_DIM = 600;
    const origWidth = img.naturalWidth || img.width;
    const origHeight = img.naturalHeight || img.height;
    let width = origWidth;
    let height = origHeight;

    if (width > MAX_DIM || height > MAX_DIM) {
      if (width > height) {
        height = Math.round((height * MAX_DIM) / width);
        width = MAX_DIM;
      } else {
        width = Math.round((width * MAX_DIM) / height);
        height = MAX_DIM;
      }
    }

    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);

    const result = performOptimizedImageAnalysis(canvas, ctx, fileName, {
      origWidth,
      origHeight,
      docProfileKey,
    });
    runDocumentAnalysis(result, onComplete);
  };

  img.onerror = () => {
    const fallback = generateFallbackAnalysis(fileName);
    runDocumentAnalysis(fallback, onComplete);
  };
}

function performOptimizedImageAnalysis(canvas, ctx, fileName, context = {}) {
  try {
    const width = canvas.width;
    const height = canvas.height;
    const origWidth = context.origWidth || width;
    const origHeight = context.origHeight || height;
    const docProfileKey = context.docProfileKey || 'auto';
    const profileSpec = INDIAN_DOC_PROFILES[docProfileKey] || INDIAN_DOC_PROFILES.auto;
    const aspectRatio = origHeight > 0 ? origWidth / origHeight : 1;

    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    const len = pixels.length;
    const pixelCount = len / 4;

    if (pixelCount === 0) return generateFallbackAnalysis(fileName);

    let brightnessSum = 0;
    let sharpnessSum = 0;
    let sharpnessCount = 0;

    // 12-bit color bucket (4-bit R, 4-bit G, 4-bit B = 4096 bins)
    const colorBuckets = new Uint8Array(4096);
    let uniqueColorCount = 0;

    for (let i = 0; i < len; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const lum = (r + g + b) / 3;
      brightnessSum += lum;

      if (i % 32 === 0) {
        const bin = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
        if (colorBuckets[bin] === 0) {
          colorBuckets[bin] = 1;
          uniqueColorCount++;
        }
      }
    }

    const brightness = brightnessSum / pixelCount;

    let varianceSum = 0;
    for (let i = 0; i < len; i += 4) {
      const lum = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
      const diff = lum - brightness;
      varianceSum += diff * diff;
    }
    const contrast = Math.sqrt(varianceSum / pixelCount);

    const step = 2;
    for (let y = 1; y < height - 1; y += step) {
      const rowOffset = y * width * 4;
      const nextRowOffset = (y + step) * width * 4;
      for (let x = 1; x < width - 1; x += step) {
        const i = rowOffset + x * 4;
        const current = pixels[i];
        const right = pixels[i + step * 4];
        const down = pixels[nextRowOffset + x * 4];

        sharpnessSum += Math.abs(current - right) + Math.abs(current - down);
        sharpnessCount++;
      }
    }
    const sharpness = sharpnessCount > 0 ? (sharpnessSum / sharpnessCount / 255) : 0;

    let edges = 0;
    let edgeTests = 0;
    let qrZoneEdges = 0;
    let qrZoneTests = 0;
    const threshold = 30;
    for (let y = 1; y < height - 1; y += 4) {
      const rowOffset = y * width * 4;
      const downOffset = (y + 2) * width * 4;
      for (let x = 1; x < width - 1; x += 4) {
        const i = rowOffset + x * 4;
        const current = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        const right = (pixels[i + 8] + pixels[i + 9] + pixels[i + 10]) / 3;
        const down = (pixels[downOffset + x * 4] + pixels[downOffset + x * 4 + 1] + pixels[downOffset + x * 4 + 2]) / 3;

        const isEdge = Math.abs(current - right) > threshold || Math.abs(current - down) > threshold;
        if (isEdge) edges++;
        edgeTests++;

        // Lower band / right quadrant (where Indian ID QR codes & Passport MRZ sit)
        if (x > width * 0.55 || y > height * 0.65) {
          if (isEdge) qrZoneEdges++;
          qrZoneTests++;
        }
      }
    }
    const edgeDetection = edgeTests > 0 ? (edges / edgeTests) : 0;
    const qrZoneDensity = qrZoneTests > 0 ? (qrZoneEdges / qrZoneTests) : 0;
    const geometryMatch = aspectRatio >= profileSpec.minRatio && aspectRatio <= profileSpec.maxRatio;
    const resolutionOk = origWidth >= 500 && origHeight >= 300;

    let baseScore = 48;
    if (sharpness > 0.28) baseScore += 14;
    else if (sharpness < 0.1) baseScore -= 10;

    if (brightness > 80 && brightness < 185) baseScore += 9;
    else baseScore -= 6;

    if (contrast > 38) baseScore += 9;
    else if (contrast < 20) baseScore -= 8;

    if (uniqueColorCount > 1600) baseScore += 11;
    else if (uniqueColorCount < 400) baseScore -= 8;

    if (edgeDetection > 0.14 && edgeDetection < 0.48) baseScore += 8;
    if (qrZoneDensity > 0.16) baseScore += 5;

    if (geometryMatch) baseScore += 6;
    else baseScore -= 10;

    if (resolutionOk) baseScore += 4;
    else baseScore -= 8;

    baseScore = Math.max(12, Math.min(97, Math.floor(baseScore)));

    let verdict = 'authentic';
    if (baseScore < 40) verdict = 'fraudulent';
    else if (baseScore < 70) verdict = 'suspicious';

    return generateDetailedAnalysis(baseScore, verdict, {
      sharpness,
      brightness,
      contrast,
      colorComplexity: uniqueColorCount * 3,
      edgeDetection,
      qrZoneDensity,
      aspectRatio,
      geometryMatch,
      resolutionOk,
      origWidth,
      origHeight,
      profileLabel: profileSpec.label,
      expectedDesc: profileSpec.expectedDesc,
    }, fileName);
  } catch (err) {
    console.error('Image analysis error:', err);
    return generateFallbackAnalysis(fileName);
  }
}

function generateDetailedAnalysis(score, verdict, metrics, fileName) {
  const checks = [];
  const findings = [];

  if (metrics.geometryMatch) {
    checks.push({
      name: 'Indian ID Aspect Ratio',
      status: 'pass',
      detail: `${metrics.aspectRatio.toFixed(2)}:1 matches ${metrics.expectedDesc}`
    });
  } else {
    checks.push({
      name: 'Indian ID Aspect Ratio',
      status: 'warn',
      detail: `${metrics.aspectRatio.toFixed(2)}:1 outside expected ${metrics.expectedDesc}`
    });
    findings.push({
      severity: 'warning',
      text: `Image ratio (${metrics.aspectRatio.toFixed(2)}:1) does not match ${metrics.expectedDesc} — crop tightly to card edges`
    });
  }

  if (metrics.resolutionOk) {
    checks.push({
      name: 'Capture Resolution',
      status: 'pass',
      detail: `${metrics.origWidth} × ${metrics.origHeight} px sufficient for QR & text inspection`
    });
  } else {
    checks.push({
      name: 'Capture Resolution',
      status: 'warn',
      detail: `${metrics.origWidth} × ${metrics.origHeight} px too low for reliable QR/microtext reading`
    });
    findings.push({
      severity: 'info',
      text: 'Resolution under 500×300 px — rescan at higher resolution for UIDAI/ITD QR clarity'
    });
  }

  if (metrics.qrZoneDensity > 0.16) {
    checks.push({
      name: 'QR / MRZ Zone Edge Density',
      status: 'pass',
      detail: `${(metrics.qrZoneDensity * 100).toFixed(1)}% edge activity in lower/right security zone`
    });
  } else {
    checks.push({
      name: 'QR / MRZ Zone Edge Density',
      status: 'warn',
      detail: 'Sparse detail in expected Aadhaar/PAN QR or Passport MRZ band'
    });
    findings.push({
      severity: 'warning',
      text: 'Low edge density in QR/MRZ zone — check for crop cutoff, blur, or missing barcode'
    });
  }

  if (metrics.sharpness > 0.25) {
    checks.push({ name: 'Sharpness Gradient', status: 'pass', detail: 'Crisp pixel gradients suitable for inspection' });
  } else {
    checks.push({ name: 'Sharpness Gradient', status: 'warn', detail: 'Soft pixel gradients — capture may be out of focus' });
    findings.push({ severity: 'info', text: 'Low image sharpness — rescanning at 300+ DPI recommended' });
  }

  if (metrics.brightness > 80 && metrics.brightness < 185) {
    checks.push({ name: 'Illumination Range', status: 'pass', detail: 'Balanced luminance between 80 and 185' });
  } else {
    checks.push({ name: 'Illumination Range', status: 'warn', detail: 'Illumination outside ideal 80–185 window' });
    findings.push({
      severity: 'info',
      text: metrics.brightness < 80 ? 'Image underexposed — dark areas may hide hologram/microtext' : 'Image overexposed — glare may wash out security print'
    });
  }

  if (metrics.colorComplexity > 3500 && metrics.contrast > 30) {
    checks.push({ name: 'Color & Contrast Depth', status: 'pass', detail: 'Broad 12-bit color range and sufficient contrast' });
  } else if (verdict === 'fraudulent') {
    checks.push({ name: 'Color & Contrast Depth', status: 'fail', detail: 'Low color depth or flat contrast detected' });
    findings.push({ severity: 'critical', text: 'Flat contrast and sparse color distribution suggest a low-fidelity reprint or screenshot' });
  } else {
    checks.push({ name: 'Color & Contrast Depth', status: 'warn', detail: 'Color complexity or contrast lower than optimal' });
  }

  return {
    name: fileName || 'Uploaded Indian Document',
    type: 'upload',
    sourceLabel: 'Local upload',
    verdict: verdict,
    score: score,
    details: {
      holderName: fileName ? fileName.toUpperCase() : 'UPLOADED INDIAN DOCUMENT',
      documentNumber: 'Session ID: ' + Date.now().toString(36).toUpperCase(),
      issuingCountry: metrics.profileLabel,
      mrzValid: metrics.qrZoneDensity > 0.16,
    },
    checks: checks,
    findings: findings,
    metadata: {
      'Document Profile': metrics.profileLabel,
      'Resolution': `${metrics.origWidth} × ${metrics.origHeight} px`,
      'Aspect Ratio': `${metrics.aspectRatio.toFixed(2)}:1`,
      'QR/MRZ Edge Density': `${(metrics.qrZoneDensity * 100).toFixed(1)}%`,
      'Mean Luminance': `${Math.floor(metrics.brightness)} / 255`,
      'Confidence': `${score}%`,
    }
  };
}

function generateFallbackAnalysis(fileName) {
  const score = 60;
  const verdict = 'suspicious';

  return {
    name: fileName || 'Uploaded Document',
    type: 'upload',
    sourceLabel: 'Local upload',
    verdict: verdict,
    score: score,
    details: {
      holderName: fileName ? fileName.toUpperCase() : 'UPLOADED DOCUMENT',
      documentNumber: 'Session ID: ' + Date.now().toString(36).toUpperCase(),
      issuingCountry: 'Baseline Fallback',
      mrzValid: false,
    },
    checks: [
      { name: 'File Ingestion', status: 'pass', detail: 'File read locally inside browser' },
      { name: 'Pixel Extraction', status: 'warn', detail: 'Could not extract full bitmap metrics from stream' },
      { name: 'Heuristic Baseline', status: 'warn', detail: 'Applied baseline review score (60%)' },
    ],
    findings: [
      { severity: 'warning', text: 'Bitmap pixel metrics unavailable — manual review or image re-upload recommended' },
    ],
    metadata: {
      'Analysis Mode': 'Baseline Fallback',
      'Confidence': '60%',
      'Status': 'Review Recommended',
    }
  };
}

let activeAnalysisTimer = null;

function runDocumentAnalysis(doc, onComplete) {
  const resultsPanel = document.getElementById('docResults');
  const progressContainer = document.getElementById('docProgress');
  if (!resultsPanel || !progressContainer) return;

  if (activeAnalysisTimer) {
    clearTimeout(activeAnalysisTimer);
    activeAnalysisTimer = null;
  }

  resultsPanel.classList.remove('active');
  progressContainer.classList.add('active');

  const progressFill = progressContainer.querySelector('.progress-fill');
  const progressSteps = progressContainer.querySelectorAll('.progress-step');

  if (progressFill) progressFill.style.width = '0%';
  if (progressSteps) {
    progressSteps.forEach((ps) => {
      ps.classList.remove('active', 'done');
    });
  }

  // Jump immediately to the live scanning progress bar
  progressContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const steps = [
    { progress: 15, step: 0 },
    { progress: 35, step: 1 },
    { progress: 55, step: 2 },
    { progress: 75, step: 3 },
    { progress: 90, step: 4 },
    { progress: 100, step: 5 },
  ];

  let stepIdx = 0;

  function advance() {
    if (stepIdx >= steps.length) {
      activeAnalysisTimer = setTimeout(() => {
        progressContainer.classList.remove('active');
        displayDocResults(doc, resultsPanel);
        appendSessionActivity(doc);
        resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (typeof onComplete === 'function') onComplete();
      }, 280);
      return;
    }

    const cur = steps[stepIdx];
    if (progressFill) progressFill.style.width = cur.progress + '%';

    if (progressSteps) {
      progressSteps.forEach((ps, i) => {
        ps.classList.remove('active');
        if (i < cur.step) ps.classList.add('done');
        if (i === cur.step) ps.classList.add('active');
      });
    }

    stepIdx++;
    activeAnalysisTimer = setTimeout(advance, 240 + Math.random() * 140);
  }

  advance();
}

function appendSessionActivity(doc) {
  const tbody = document.getElementById('activityTableBody');
  if (!tbody) return;

  const textClass = doc.verdict === 'authentic' ? 'text-success' :
                    doc.verdict === 'suspicious' ? 'text-warning' : 'text-danger';
  const badgeClass = doc.verdict === 'authentic' ? 'badge-success' :
                     doc.verdict === 'suspicious' ? 'badge-warning' : 'badge-danger';
  const verdictLabel = doc.verdict === 'authentic' ? 'Authentic' :
                       doc.verdict === 'suspicious' ? 'Suspicious' : 'Fraudulent';

  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${escapeHtml(doc.name)}</td>
    <td>${escapeHtml(doc.sourceLabel || 'Session run')}</td>
    <td><strong class="${textClass}">${doc.score}%</strong></td>
    <td><span class="badge ${badgeClass}">${verdictLabel}</span></td>
  `;
  tbody.prepend(row);
  while (tbody.children.length > 8) {
    tbody.removeChild(tbody.lastElementChild);
  }
}

function displayDocResults(doc, container) {
  container.classList.add('active');

  const statusIcon = container.querySelector('.status-indicator');
  const statusTitle = container.querySelector('.status-title');
  const statusDesc = container.querySelector('.status-desc');
  const resultBadge = container.querySelector('.result-badge');

  if (statusIcon) {
    statusIcon.className = 'status-indicator ' + doc.verdict;
    statusIcon.textContent = doc.verdict === 'authentic' ? '✓' : doc.verdict === 'suspicious' ? '!' : '✕';
  }

  if (statusTitle) {
    statusTitle.textContent = doc.verdict === 'authentic' ? 'Document Authentic' :
                              doc.verdict === 'suspicious' ? 'Suspicious Document' : 'Fraudulent Document';
  }

  if (statusDesc) {
    statusDesc.textContent = `Confidence Score: ${doc.score}%`;
  }

  if (resultBadge) {
    resultBadge.className = 'badge result-badge ' + (
      doc.verdict === 'authentic' ? 'badge-success' :
      doc.verdict === 'suspicious' ? 'badge-warning' : 'badge-danger'
    );
    resultBadge.textContent = doc.verdict === 'authentic' ? 'Verified' :
                              doc.verdict === 'suspicious' ? 'Flagged' : 'Rejected';
  }

  const gaugeValue = container.querySelector('.gauge-value');
  const gaugeCircle = container.querySelector('.gauge-track');
  const gaugeDetails = container.querySelector('.gauge-details');

  const strokeColor = doc.verdict === 'authentic' ? 'var(--success)' :
                      doc.verdict === 'suspicious' ? 'var(--warning)' : 'var(--danger)';

  if (gaugeValue) {
    gaugeValue.textContent = doc.score + '%';
    gaugeValue.style.color = strokeColor;
  }

  if (gaugeCircle) {
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (doc.score / 100) * circumference;
    gaugeCircle.style.strokeDasharray = circumference;
    gaugeCircle.style.strokeDashoffset = offset;
    gaugeCircle.style.stroke = strokeColor;
  }

  if (gaugeDetails) {
    const nameEl = gaugeDetails.querySelector('h4');
    const subEl = gaugeDetails.querySelector('p');
    if (nameEl) nameEl.textContent = doc.details.holderName;
    if (subEl) subEl.textContent = `${doc.details.issuingCountry} — ${doc.details.documentNumber}`;
  }

  const checksGrid = container.querySelector('.checks-grid');
  if (checksGrid) {
    checksGrid.innerHTML = doc.checks.map((c) => `
      <div class="check-item">
        <div class="check-icon ${c.status}">
          ${c.status === 'pass' ? '✓' : c.status === 'fail' ? '✕' : '!'}
        </div>
        <div>
          <strong>${escapeHtml(c.name)}</strong>
          <div class="check-item-detail">${escapeHtml(c.detail)}</div>
        </div>
      </div>
    `).join('');
  }

  const findingsSection = container.querySelector('.findings-section');
  if (findingsSection) {
    if (doc.findings && doc.findings.length > 0) {
      findingsSection.style.display = 'block';
      const findingsList = findingsSection.querySelector('.findings-list');
      if (findingsList) {
        findingsList.innerHTML = doc.findings.map((f) => {
          const tag = f.severity === 'critical' ? 'Critical' : f.severity === 'warning' ? 'Warning' : 'Note';
          return `
            <div class="finding-item ${f.severity === 'warning' ? 'warning' : f.severity === 'info' ? 'info' : ''}">
              <strong>${tag}:</strong>
              <span>${escapeHtml(f.text)}</span>
            </div>
          `;
        }).join('');
      }
    } else {
      findingsSection.style.display = 'none';
    }
  }

  const metadataGrid = container.querySelector('.metadata-grid');
  if (metadataGrid) {
    metadataGrid.innerHTML = Object.entries(doc.metadata).map(([key, val]) => `
      <div class="metadata-item">
        <div class="meta-label">${escapeHtml(key)}</div>
        <div class="meta-value">${escapeHtml(val)}</div>
      </div>
    `).join('');
  }
}


/* ==========================================================================
   Identity Verification Module
   ========================================================================== */
const IDENTITY_DATABASE = {
  'ananya.iyer@example.in': {
    name: 'Ananya Iyer',
    email: 'ananya.iyer@example.in',
    phone: '+91 98201 44510',
    pan: 'ABCPY4821K',
    aadhaar: '482910375620',
    address: '42 MG Road, Jaipur, Rajasthan 302001',
    dob: '1993-04-12',
    risk: 'low',
    score: 94,
    flags: [],
    history: [
      { date: '2026-09-20', event: 'PAN AAAAA9999A syntax & Individual (P) code valid', status: 'pass' },
      { date: '2026-09-20', event: 'Aadhaar 12-digit Verhoeff checksum verified', status: 'pass' },
      { date: '2026-09-20', event: 'Rajasthan PIN 302001 & +91 mobile format valid', status: 'pass' },
    ]
  },
  'karan.m@mail.in': {
    name: 'Karan Malhotra',
    email: 'karan.m@mail.in',
    phone: '+91 98111 00234',
    pan: 'BKMPM7712Q',
    aadhaar: '482910375620',
    address: '18 Sector 14, Gurugram, Haryana 122001',
    dob: '1990-08-22',
    risk: 'medium',
    score: 64,
    flags: [
      'Email domain registered less than 30 days ago',
      'Mobile number flagged as virtual / VoIP routing line',
      'Multiple KYC attempts logged within 1 hour',
    ],
    history: [
      { date: '2026-09-18', event: 'PAN syntax valid — manual domain review flagged', status: 'warn' },
      { date: '2026-09-17', event: '3 verification retries in 1 hour', status: 'warn' },
      { date: '2026-09-16', event: 'Profile submitted', status: 'pass' },
    ]
  },
  'rajesh.test@tempmail.xyz': {
    name: 'Rajesh Verma',
    email: 'rajesh.test@tempmail.xyz',
    phone: '+91 55555 00000',
    pan: '12345ABCDE',
    aadhaar: '000012345678',
    address: '99 Unknown Lane, City 000000',
    dob: '2010-01-01',
    risk: 'high',
    score: 12,
    flags: [
      'Disposable/temporary email domain detected',
      'PAN fails AAAAA9999A format rule',
      'Aadhaar fails UIDAI Verhoeff checksum & starts with 0',
      'Invalid +91 mobile prefix (Indian mobiles start with 6–9)',
      'Invalid 6-digit PIN code (000000)',
    ],
    history: [
      { date: '2026-09-22', event: 'Indian KYC rejected — invalid PAN, Aadhaar & PIN', status: 'fail' },
      { date: '2026-09-22', event: 'Disposable email provider blocked', status: 'fail' },
    ]
  }
};

function validateVerhoeff(numStr) {
  if (!/^\d{12}$/.test(numStr)) return false;
  if (numStr[0] === '0' || numStr[0] === '1') return false;

  const d = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
    [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
    [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
    [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
    [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
    [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
    [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
    [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
  ];
  const p = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
    [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
    [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
    [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
    [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
    [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
    [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
  ];

  let c = 0;
  const digits = numStr.split('').reverse().map(Number);
  for (let i = 0; i < digits.length; i++) {
    c = d[c][p[i % 8][digits[i]]];
  }
  return c === 0;
}

function initIdentityVerification() {
  const form = document.getElementById('identityForm');
  if (!form) return;

  const prefillButtons = document.querySelectorAll('.prefill-btn');
  prefillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.dataset.email;
      const profile = IDENTITY_DATABASE[email];
      if (profile) {
        const idName = document.getElementById('idName');
        const idEmail = document.getElementById('idEmail');
        const idPhone = document.getElementById('idPhone');
        const idPAN = document.getElementById('idPAN');
        const idAadhaar = document.getElementById('idAadhaar');
        const idDOB = document.getElementById('idDOB');
        const idAddress = document.getElementById('idAddress');

        if (idName) idName.value = profile.name;
        if (idEmail) idEmail.value = profile.email;
        if (idPhone) idPhone.value = profile.phone;
        if (idPAN) idPAN.value = profile.pan;
        if (idAadhaar) idAadhaar.value = profile.aadhaar;
        if (idDOB) idDOB.value = profile.dob;
        if (idAddress) idAddress.value = profile.address;
      }
    });
  });

  let isChecking = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isChecking) return;
    isChecking = true;

    const emailInput = document.getElementById('idEmail');
    const email = emailInput ? emailInput.value.trim() : '';
    const profile = IDENTITY_DATABASE[email] || evaluateDynamicProfile(email);

    const submitBtn = document.getElementById('runIdentityBtn');
    if (submitBtn) submitBtn.disabled = true;

    runIdentityCheck(profile, () => {
      isChecking = false;
      if (submitBtn) submitBtn.disabled = false;
    });
  });
}

function evaluateDynamicProfile(email) {
  const nameInput = document.getElementById('idName');
  const phoneInput = document.getElementById('idPhone');
  const panInput = document.getElementById('idPAN');
  const aadhaarInput = document.getElementById('idAadhaar');
  const addressInput = document.getElementById('idAddress');

  const name = (nameInput && nameInput.value.trim()) || 'Unknown Applicant';
  const rawPhone = (phoneInput && phoneInput.value.trim()) || '';
  const pan = (panInput && panInput.value.trim().toUpperCase()) || '';
  const rawAadhaar = (aadhaarInput && aadhaarInput.value.replace(/\s+/g, '')) || '';
  const address = (addressInput && addressInput.value.trim()) || '';

  const flags = [];
  const history = [];
  let score = 95;

  const disposableDomains = ['tempmail', 'throwaway', '10minutemail', 'guerrillamail', 'fakeinbox', 'yopmail', 'mailinator', 'xyz'];
  const emailLower = (email || '').toLowerCase();
  const domainPart = emailLower.includes('@') ? emailLower.split('@')[1] : '';

  if (!email || !email.includes('@') || !email.includes('.')) {
    score -= 30;
    flags.push('Invalid or malformed email address format');
    history.push({ date: new Date().toISOString().split('T')[0], event: 'Email format check failed', status: 'fail' });
  } else if (disposableDomains.some((d) => domainPart.includes(d))) {
    score -= 45;
    flags.push('Disposable or temporary email provider detected');
    history.push({ date: new Date().toISOString().split('T')[0], event: 'Disposable email domain flagged', status: 'fail' });
  } else {
    history.push({ date: new Date().toISOString().split('T')[0], event: 'Email syntax & domain check passed', status: 'pass' });
  }

  // Indian mobile (+91 / 10-digit starting 6-9)
  const digitsPhone = rawPhone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  if (!digitsPhone || !/^[6-9]\d{9}$/.test(digitsPhone) || /^(\d)\1{9}$/.test(digitsPhone)) {
    score -= 15;
    flags.push('Invalid or synthetic Indian mobile number (must be 10 digits starting with 6–9)');
    history.push({ date: new Date().toISOString().split('T')[0], event: 'Indian +91 mobile rule failed', status: 'warn' });
  } else {
    history.push({ date: new Date().toISOString().split('T')[0], event: 'Indian mobile format valid', status: 'pass' });
  }

  // PAN validation (AAAAA9999A + valid 4th holder letter)
  if (pan) {
    const validEntityChars = new Set(['P', 'C', 'H', 'A', 'B', 'G', 'J', 'L', 'F', 'T']);
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
      score -= 30;
      flags.push('PAN fails AAAAA9999A format rule');
      history.push({ date: new Date().toISOString().split('T')[0], event: 'PAN syntax check failed', status: 'fail' });
    } else if (!validEntityChars.has(pan[3])) {
      score -= 20;
      flags.push(`PAN 4th character "${pan[3]}" is not a valid ITD holder category`);
      history.push({ date: new Date().toISOString().split('T')[0], event: 'PAN entity code warning', status: 'warn' });
    } else {
      history.push({ date: new Date().toISOString().split('T')[0], event: `PAN ${pan} syntax valid (category ${pan[3]})`, status: 'pass' });
    }
  }

  // Aadhaar Verhoeff validation
  if (rawAadhaar) {
    if (/^(\d)\1{11}$/.test(rawAadhaar) || !validateVerhoeff(rawAadhaar)) {
      score -= 35;
      flags.push('Aadhaar fails 12-digit UIDAI Verhoeff checksum or starts with 0/1');
      history.push({ date: new Date().toISOString().split('T')[0], event: 'Aadhaar Verhoeff checksum failed', status: 'fail' });
    } else {
      history.push({ date: new Date().toISOString().split('T')[0], event: 'Aadhaar Verhoeff checksum verified', status: 'pass' });
    }
  }

  // Indian 6-digit PIN code in address
  if (address) {
    const pinMatch = address.match(/\b[1-9]\d{5}\b/);
    if (!pinMatch) {
      score -= 10;
      flags.push('No valid 6-digit Indian PIN code (100001–855117) detected in address');
      history.push({ date: new Date().toISOString().split('T')[0], event: 'Indian PIN code missing or invalid', status: 'warn' });
    } else {
      history.push({ date: new Date().toISOString().split('T')[0], event: `Indian PIN code ${pinMatch[0]} format valid`, status: 'pass' });
    }
  }

  if (flags.length === 0) {
    flags.push('All provided Indian KYC identifiers passed local syntax and Verhoeff checks');
  }

  score = Math.max(10, Math.min(96, score));
  const risk = score > 75 ? 'low' : score > 45 ? 'medium' : 'high';

  return {
    name: name,
    email: email || 'applicant@example.in',
    phone: rawPhone,
    risk: risk,
    score: score,
    flags: flags,
    history: history,
  };
}

function runIdentityCheck(profile, onComplete) {
  const progress = document.getElementById('idProgress');
  const results = document.getElementById('idResults');
  if (!progress || !results) return;

  results.classList.remove('active');
  progress.classList.add('active');

  const fill = progress.querySelector('.progress-fill');
  const steps = [20, 45, 70, 90, 100];
  let i = 0;

  const interval = setInterval(() => {
    if (fill) fill.style.width = steps[i] + '%';
    i++;
    if (i >= steps.length) {
      clearInterval(interval);
      setTimeout(() => {
        progress.classList.remove('active');
        displayIdentityResults(profile, results);
        if (typeof onComplete === 'function') onComplete();
      }, 240);
    }
  }, 220);
}

function displayIdentityResults(profile, container) {
  container.classList.add('active');

  const riskBadge = container.querySelector('.risk-badge');
  if (riskBadge) {
    riskBadge.className = 'badge risk-badge ' + (
      profile.risk === 'low' ? 'badge-success' :
      profile.risk === 'medium' ? 'badge-warning' : 'badge-danger'
    );
    const label = profile.risk === 'low' ? 'Low Risk' : profile.risk === 'medium' ? 'Medium Risk' : 'High Risk';
    riskBadge.textContent = label;
  }

  const scoreEl = container.querySelector('.id-score');
  if (scoreEl) {
    scoreEl.textContent = profile.score + '%';
    scoreEl.style.color = profile.risk === 'low' ? 'var(--success)' :
                          profile.risk === 'medium' ? 'var(--warning)' : 'var(--danger)';
  }

  const nameEl = container.querySelector('.id-name');
  const emailEl = container.querySelector('.id-email');
  if (nameEl) nameEl.textContent = profile.name;
  if (emailEl) emailEl.textContent = profile.email;

  const flagsList = container.querySelector('.id-flags');
  if (flagsList) {
    if (profile.flags && profile.flags.length > 0) {
      flagsList.innerHTML = profile.flags.map((f) => `
        <div class="finding-item warning">
          <strong>Flag:</strong>
          <span>${escapeHtml(f)}</span>
        </div>
      `).join('');
      flagsList.parentElement.style.display = 'block';
    } else {
      flagsList.parentElement.style.display = 'none';
    }
  }

  const historyList = container.querySelector('.id-history');
  if (historyList && profile.history) {
    historyList.innerHTML = profile.history.map((h) => `
      <div class="check-item">
        <div class="check-icon ${h.status === 'pass' ? 'pass' : h.status === 'fail' ? 'fail' : 'warn'}">
          ${h.status === 'pass' ? '✓' : h.status === 'fail' ? '✕' : '!'}
        </div>
        <div>
          <strong>${escapeHtml(h.event)}</strong>
          <div class="check-item-detail">${escapeHtml(h.date)}</div>
        </div>
      </div>
    `).join('');
  }
}


/* ==========================================================================
   Face Match Demo Module
   ========================================================================== */
function initFaceMatchDemo() {
  const runBtn = document.getElementById('runFaceMatch');
  if (!runBtn) return;

  const scenarios = document.querySelectorAll('.face-scenario');
  scenarios.forEach((card) => {
    const selectCard = () => {
      scenarios.forEach((b) => b.classList.remove('selected'));
      card.classList.add('selected');
    };
    card.addEventListener('click', selectCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCard();
      }
    });
  });

  if (scenarios.length > 0 && !document.querySelector('.face-scenario.selected')) {
    scenarios[0].classList.add('selected');
  }

  let isComparing = false;
  runBtn.addEventListener('click', () => {
    if (isComparing) return;
    const selected = document.querySelector('.face-scenario.selected');
    if (!selected) return;

    isComparing = true;
    runBtn.disabled = true;

    const scenario = selected.dataset.scenario;
    const resultsEl = document.getElementById('faceResults');
    const progressEl = document.getElementById('faceProgress');

    if (resultsEl) resultsEl.classList.remove('active');
    if (progressEl) progressEl.classList.add('active');

    const fill = progressEl ? progressEl.querySelector('.progress-fill') : null;
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 25) + 15;
      if (progress > 100) progress = 100;
      if (fill) fill.style.width = progress + '%';

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (progressEl) progressEl.classList.remove('active');
          if (resultsEl) displayFaceResults(scenario, resultsEl);
          isComparing = false;
          runBtn.disabled = false;
        }, 240);
      }
    }, 180);
  });
}

function displayFaceResults(scenario, container) {
  container.classList.add('active');

  const scenarioData = {
    match: {
      score: 98.7,
      verdict: 'Match',
      color: 'var(--success)',
      badgeClass: 'badge-success',
      details: [
        { label: 'Facial Geometry', value: '99.1% match', pass: true },
        { label: 'Skin Texture Analysis', value: 'Consistent', pass: true },
        { label: 'Liveness Detection', value: 'Live person confirmed', pass: true },
        { label: 'Lighting Compensation', value: 'Applied (minor variance)', pass: true },
        { label: 'Age Progression', value: 'Within expected range', pass: true },
      ]
    },
    mismatch: {
      score: 12.3,
      verdict: 'No Match',
      color: 'var(--danger)',
      badgeClass: 'badge-danger',
      details: [
        { label: 'Facial Geometry', value: '11.2% match', pass: false },
        { label: 'Skin Texture Analysis', value: 'Different individual', pass: false },
        { label: 'Bone Structure', value: 'Significant differences', pass: false },
        { label: 'Eye Spacing Ratio', value: 'Outside tolerance', pass: false },
        { label: 'Overall Conclusion', value: 'Different individuals', pass: false },
      ]
    },
    deepfake: {
      score: 4.1,
      verdict: 'Deepfake Detected',
      color: 'var(--danger)',
      badgeClass: 'badge-danger',
      details: [
        { label: 'GAN Artifact Detection', value: 'Artifacts found', pass: false },
        { label: 'Facial Boundary Analysis', value: 'Unnatural blending detected', pass: false },
        { label: 'Micro-expression Test', value: 'Inconsistent patterns', pass: false },
        { label: 'Frequency Domain Analysis', value: 'GAN spectral signature present', pass: false },
        { label: 'Liveness Detection', value: 'Failed — synthetic image', pass: false },
      ]
    }
  };

  const data = scenarioData[scenario] || scenarioData.match;

  const verdictEl = container.querySelector('.face-verdict');
  const scoreValEl = container.querySelector('.face-score-val');
  const badgeEl = container.querySelector('.face-badge');
  const detailsEl = container.querySelector('.face-details');

  if (verdictEl) {
    verdictEl.textContent = data.verdict;
    verdictEl.style.color = data.color;
  }

  if (scoreValEl) {
    scoreValEl.textContent = data.score + '%';
    scoreValEl.style.color = data.color;
  }

  if (badgeEl) {
    badgeEl.className = 'badge face-badge ' + data.badgeClass;
    badgeEl.textContent = data.verdict;
  }

  if (detailsEl) {
    detailsEl.innerHTML = data.details.map((d) => `
      <div class="check-item">
        <div class="check-icon ${d.pass ? 'pass' : 'fail'}">${d.pass ? '✓' : '✕'}</div>
        <div>
          <strong>${escapeHtml(d.label)}</strong>
          <div class="check-item-detail">${escapeHtml(d.value)}</div>
        </div>
      </div>
    `).join('');
  }
}


/* ==========================================================================
   Batch Processing Module
   ========================================================================== */
function initBatchProcessing() {
  const runBatchBtn = document.getElementById('runBatch');
  if (!runBatchBtn) return;

  const batchDocs = [
    { id: 'IND-001', name: 'Indian Passport — Ananya Iyer', type: 'Passport', status: 'authentic', score: 97 },
    { id: 'IND-002', name: 'Aadhaar PVC — Siddharth Rao', type: 'Aadhaar', status: 'authentic', score: 94 },
    { id: 'IND-003', name: 'PAN Card — Meera Joshi', type: 'PAN', status: 'authentic', score: 92 },
    { id: 'IND-004', name: 'Driving Licence (MH12) — Kabir Mehta', type: 'DL (Sarathi)', status: 'suspicious', score: 38 },
    { id: 'IND-005', name: 'Indian Passport — Farhan Khan', type: 'Passport', status: 'authentic', score: 96 },
    { id: 'IND-006', name: 'PAN Card — Tampered Specimen', type: 'PAN', status: 'fraudulent', score: 11 },
    { id: 'IND-007', name: 'Voter ID (EPIC) — Sneha Kulkarni', type: 'Voter ID', status: 'authentic', score: 93 },
    { id: 'IND-008', name: 'Driving Licence (DL04) — Rohit Bansal', type: 'DL (Sarathi)', status: 'suspicious', score: 45 },
  ];

  let isBatchRunning = false;

  runBatchBtn.addEventListener('click', () => {
    if (isBatchRunning) return;
    isBatchRunning = true;
    runBatchBtn.disabled = true;

    const tableBody = document.getElementById('batchTableBody');
    const batchResults = document.getElementById('batchResults');
    const progressEl = document.getElementById('batchProgress');

    if (tableBody) tableBody.innerHTML = '';
    if (batchResults) batchResults.classList.remove('active');
    if (progressEl) progressEl.classList.add('active');

    let processed = 0;
    const fill = progressEl ? progressEl.querySelector('.progress-fill') : null;

    const interval = setInterval(() => {
      if (processed >= batchDocs.length) {
        clearInterval(interval);
        if (fill) fill.style.width = '100%';
        setTimeout(() => {
          if (progressEl) progressEl.classList.remove('active');
          if (batchResults) batchResults.classList.add('active');
          updateBatchStats(batchDocs);
          isBatchRunning = false;
          runBatchBtn.disabled = false;
        }, 240);
        return;
      }

      const doc = batchDocs[processed];
      if (tableBody) {
        const row = document.createElement('tr');
        const color = doc.status === 'authentic' ? 'var(--success)' :
                      doc.status === 'suspicious' ? 'var(--warning)' : 'var(--danger)';
        const badgeClass = doc.status === 'authentic' ? 'badge-success' :
                           doc.status === 'suspicious' ? 'badge-warning' : 'badge-danger';
        const statusLabel = doc.status === 'authentic' ? 'Authentic' :
                            doc.status === 'suspicious' ? 'Suspicious' : 'Fraudulent';

        row.innerHTML = `
          <td><code>${escapeHtml(doc.id)}</code></td>
          <td>${escapeHtml(doc.name)}</td>
          <td>${escapeHtml(doc.type)}</td>
          <td><strong style="color:${color}">${doc.score}%</strong></td>
          <td><span class="badge ${badgeClass}">${statusLabel}</span></td>
        `;
        tableBody.appendChild(row);
      }

      processed++;
      if (fill) fill.style.width = ((processed / batchDocs.length) * 100) + '%';
    }, 300);
  });
}

function updateBatchStats(docs) {
  const statsEl = document.getElementById('batchStats');
  if (!statsEl) return;

  const total = docs.length;
  const authentic = docs.filter((d) => d.status === 'authentic').length;
  const suspicious = docs.filter((d) => d.status === 'suspicious').length;
  const fraudulent = docs.filter((d) => d.status === 'fraudulent').length;

  statsEl.innerHTML = `
    <div class="batch-stats-grid">
      <div class="batch-stat-box">
        <div class="batch-stat-num">${total}</div>
        <div class="batch-stat-lbl">Total Processed</div>
      </div>
      <div class="batch-stat-box stat-authentic">
        <div class="batch-stat-num text-success">${authentic}</div>
        <div class="batch-stat-lbl">Authentic</div>
      </div>
      <div class="batch-stat-box stat-suspicious">
        <div class="batch-stat-num text-warning">${suspicious}</div>
        <div class="batch-stat-lbl">Suspicious</div>
      </div>
      <div class="batch-stat-box stat-fraudulent">
        <div class="batch-stat-num text-danger">${fraudulent}</div>
        <div class="batch-stat-lbl">Fraudulent</div>
      </div>
    </div>
  `;
}


/* ==========================================================================
   Easter Egg: 67 Meme Trigger
   ========================================================================== */
function trigger67MemeEasterEgg() {
  const existing = document.getElementById('easterEgg67');
  if (existing) existing.remove();

  const easterEgg = document.createElement('div');
  easterEgg.id = 'easterEgg67';
  easterEgg.className = 'easter-egg-modal';
  easterEgg.setAttribute('role', 'alert');

  easterEgg.innerHTML = `
    <div class="easter-egg-number">67</div>
    <div class="easter-egg-title">The Number of Truth</div>
    <div class="easter-egg-desc">
      In the depths of document verification,<br>
      the number 67 reveals the hidden patterns<br>
      that separate truth from deception.<br>
      <br>
      <span class="easter-egg-sub">Tap five times to unlock the truth...</span>
    </div>
  `;

  document.body.appendChild(easterEgg);

  setTimeout(() => {
    if (easterEgg && easterEgg.parentNode) {
      easterEgg.classList.add('fading');
      setTimeout(() => easterEgg.remove(), 300);
    }
  }, 3200);
}
