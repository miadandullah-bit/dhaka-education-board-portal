# Website Audit & Problem Specification
**Target System:** Board of Intermediate and Secondary Education, Dhaka (`dhakaeducationboard.gov.bd` and `efile.dhakaeducationboard.gov.bd`)

## 1. Cluttered Homepage Layout & Competing Visual Noise
The existing portal presents a dense multi-column layout with long vertical sidebars, ungrouped institutional links, scrolling announcement bars, and overlapping sections (SSC Corner, HSC Corner, JSC Corner, Institution Corner, Online Application, Sonali Seba). Students and guardians cannot easily separate public citizen services from internal institution-only workflows.

## 2. Fragmented Workflows Across Disconnected Portals & PDFs
Completing a single service (such as Name/Age Correction or Duplicate Certificate issuance) requires moving between static PDF circulars, `efile.dhakaeducationboard.gov.bd`, external Sonali Seba payment slip generation, Sonali Seba Verify, and an isolated application status page. Lack of unified fee previews and document checklists leads to repeated form errors and reliance on intermediaries.

## 3. Weak Mobile Usability & Slow-Network Friction
Notice boards, result tables, and application portals use desktop-oriented tables and unindexed PDF links (`দেখুন`) without inline summaries or file metadata. On budget mobile viewports (`360px` to `412px`) and slower cellular connections, horizontal scrolling, small tap targets, and repeated PDF downloads create substantial friction.

## 4. Limited Real-Time Transparency & Tracking
Current status lookup provides minimal text feedback and requires remembering both an application ID and a separate password. Applicants lack a clear milestone timeline showing institutional verification, payment confirmation, committee review, and Citizen Charter SLA deadlines.

## 5. Inconsistent Visual Hierarchy, Bilingual Balance & Accessibility Gaps
Menus and sub-portals alternate unpredictably between Bengali and English. The interface lacks user-adjustable font scaling (`A- / A / A+`), suffers from inconsistent link contrast in sidebars, and lacks consistent keyboard focus rings and semantic landmarks (`main`, `nav`, `header`, `footer`).

## Engineering Remedies Applied in This Portal
1. **Task-First Civic Hierarchy:** High-priority citizen actions (Exam Results, Correction & Document Requests, Application Tracker, Institution EIIN Access) lead the portal.
2. **Unified Multi-Step Workflows:** Eligibility, document checklists, transparent Sonali Seba fee calculation, and submission live in one validated flow.
3. **Milestone-Based Tracking:** Clear stage-by-stage progress timelines with Citizen Charter SLA benchmarks.
4. **Accessible Bilingual Core:** Persistent `বাংলা / English` toggle, `A- / A / A+` font controls, WCAG AA contrast, and `360px+` responsive grids.
