# Board of Intermediate and Secondary Education, Dhaka (Demo Portal)
**মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকা (পুনর্গঠিত ডিজিটাল পোর্টাল ডেমো)**

An institutional GovTech modernization prototype for the Board of Intermediate and Secondary Education, Dhaka (`dhakaeducationboard.gov.bd`), engineered for ministry acceptance review.

## Architecture & Design Principles

- **Institutional Civic Modernism:** Crisp white and off-white surfaces (`#FFFFFF`, `#F8FAFC`), deep slate typography (`#0F172A`), authoritative civic emerald (`#064E3B`, `#047857`), restrained crimson/amber status indicators, and `1px` structural borders.
- **Bilingual Core (বাংলা / English):** Full runtime language switching across navigation, service directories, forms, tracking pipelines, notices, and the Citizen Charter, paired with `Noto Sans Bengali` and `IBM Plex Sans`.
- **Accessible & Low-Bandwidth Ready:** Zero-build modular ES Modules (`src/`), `A-` / `A` / `A+` typography scaling, WCAG AA contrast ratios, full keyboard navigation, `360px+` responsive layout, and print-ready stylesheets for marksheets and application receipts.

## Repository Structure

```text
dhaka-education-board-portal/
├── docs/
│   └── AUDIT.md               # Step 0: Portal Audit & Problem Specification
├── index.html                 # Semantic HTML5 shell and module entrypoint
├── src/
│   ├── main.js                # Application router, layout mount, and events
│   ├── state.js               # Reactive state (language, font scale, saved apps)
│   ├── styles/                # tokens.css, base.css, layout.css, components.css, print.css
│   ├── i18n/                  # translations.js (bn / en dictionary)
│   ├── data/                  # Structured datasets (services, fees, applications, results, notices, charter)
│   ├── components/            # header.js, commandSearch.js, modal.js, footer.js
│   └── pages/                 # home.js, services.js, apply.js, tracker.js, results.js, notices.js, charter.js
└── tests/
    └── verify_portal.py       # Automated integrity, anti-slop, and HTTP smoke verification
```

## Running Locally

No build tools or external dependencies are required. Serve the repository root over any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Demo Sample Credentials

- **Application Tracker IDs:** `DHK-2026-4092` (Committee Review), `DHK-2026-3815` (Approved / Ready), `DHK-2026-4108` (Fee Pending)
- **Result Lookup Samples:**
  - SSC 2026: Roll `142890`, Reg `2110548291`
  - HSC 2026: Roll `309412`, Reg `1910884320`
- **Institution EIIN Lookup Samples:** `108214` (Dhaka College), `108155` (Viqarunnisa Noon School & College)
